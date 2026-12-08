"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { buttonClasses, type Variant } from "./button-styles";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  /** How strongly the button follows the pointer (0–1) */
  strength?: number;
} & (
  | { href: string; external?: boolean; type?: never; disabled?: never }
  | { href?: undefined; external?: never; type?: "button" | "submit"; disabled?: boolean }
);

/** A button or link that leans toward the mouse pointer. Static for touch and reduced motion. */
export function MagneticButton({ children, className, variant = "solid", strength = 0.3, ...rest }: MagneticProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength * 1.3);
  }
  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  const shared = {
    className: buttonClasses(variant, className),
    style: { x: sx, y: sy },
    onPointerMove,
    onPointerLeave,
  };

  if (rest.href !== undefined) {
    return (
      <m.a
        href={rest.href}
        {...(rest.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...shared}
      >
        {children}
        {rest.external && <span className="sr-only">(opens in a new tab)</span>}
      </m.a>
    );
  }

  return (
    <m.button type={rest.type ?? "button"} disabled={rest.disabled} {...shared}>
      {children}
    </m.button>
  );
}
