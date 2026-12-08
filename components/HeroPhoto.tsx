"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/portfolio";

/**
 * The black & white cut-out, standing in front of the giant title.
 * Rises in after the title (CSS, so it starts on first paint), then drifts
 * down a little as the page scrolls — slower than the text around it.
 */
export function HeroPhoto({ className, sizes }: { className?: string; sizes: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 170]);

  return (
    <m.div style={{ y }} className={`photo-shadow ${className ?? ""}`}>
      <Image
        src={profile.photo.cutout}
        alt={profile.photo.alt}
        width={1000}
        height={988}
        preload
        sizes={sizes}
        className="photo-bw intro-photo h-auto w-full select-none"
        style={{ animationDelay: "0.55s" }}
        draggable={false}
      />
    </m.div>
  );
}
