"use client";

import { m } from "framer-motion";
import { cn, easeOutExpo } from "@/lib/site";

type Props = {
  text: string;
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
  /** "hero" for a page's main title, "section" (default) for section titles. */
  size?: "hero" | "section";
  /** "scroll" (default): letters slide up when the title scrolls into view (Framer Motion).
   *  "load": letters slide up on first paint (CSS) — for titles at the top of a page. */
  trigger?: "scroll" | "load";
  /** Seconds before the first letter moves. */
  delay?: number;
  /** Extra words for screen readers only, read before the visible title. */
  srPrefix?: string;
};

const letter = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 0.95, ease: easeOutExpo } },
};

/**
 * A big condensed display title whose letters slide up into place. The size comes
 * from the shared `display-hero` / `display-section` classes, so every title matches.
 * The letters are decorative; the real text is kept for screen readers.
 */
export function GiantTitle({ text, as = "h2", id, className, size = "section", trigger = "scroll", delay = 0, srPrefix }: Props) {
  const letters = [...text.toUpperCase()];
  const sr = (
    <span className="sr-only">
      {srPrefix}
      {text}
    </span>
  );
  const glyph = (ch: string) => (ch === " " ? " " : ch);
  const classes = cn(size === "hero" ? "display-hero" : "display-section", "whitespace-nowrap", className);
  // The mask clips the letters while they rise; a little top padding keeps accents (É) whole.
  const mask = "block overflow-hidden pt-[0.06em] -mt-[0.06em]";

  if (trigger === "load") {
    const Tag = as;
    return (
      <Tag id={id} className={classes}>
        {sr}
        <span aria-hidden="true" className={mask}>
          {letters.map((ch, i) => (
            <span key={i} className="intro-rise" style={{ animationDelay: `${delay + i * 0.045}s` }}>
              {glyph(ch)}
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  const Tag = as === "h1" ? m.h1 : as === "p" ? m.p : m.h2;
  return (
    <Tag
      id={id}
      className={classes}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: delay } } }}
    >
      {sr}
      <span aria-hidden="true" className={mask}>
        {letters.map((ch, i) => (
          <m.span key={i} className="inline-block" variants={letter}>
            {glyph(ch)}
          </m.span>
        ))}
      </span>
    </Tag>
  );
}
