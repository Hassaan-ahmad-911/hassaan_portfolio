import { cn } from "@/lib/site";

export type Variant = "solid" | "ghost";

/** Outlined pill: 2px white border, bold uppercase label; fills white (black text) on hover. */
const base =
  "group relative isolate inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full border-2 px-6 text-xs font-bold uppercase tracking-[0.06em] transition-colors duration-500 ease-out-expo before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-white before:transition-transform before:duration-500 before:ease-out-expo hover:text-ink focus-visible:text-ink hover:before:translate-y-0 focus-visible:before:translate-y-0 sm:text-[13px]";

const variants: Record<Variant, string> = {
  // Primary: the white outline at full strength.
  solid: "border-white text-white before:translate-y-[101%]",
  // Secondary: a softer outline until hovered.
  ghost: "border-white/45 text-fg before:translate-y-[101%] hover:border-white",
};

export function buttonClasses(variant: Variant = "solid", className?: string) {
  return cn(base, variants[variant], className);
}

