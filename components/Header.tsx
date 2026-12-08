"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/data/portfolio";
import { cn, easeOutExpo } from "@/lib/site";
import { MagneticButton } from "./ui/MagneticButton";

/** A nav item is active on its own page and on any page below it (e.g. /work/kammer). */
function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Nav pill: outlined on hover, filled white when it's the current page. */
const navPill =
  "inline-flex min-h-10 items-center rounded-full border-2 px-4 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-300";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  // The bottom rule only appears once the page has scrolled (React skips same-value updates).
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));
  useEffect(() => setScrolled(window.scrollY > 8), []);

  // Close the menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape, lock page scroll and move focus into the menu while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-ink/75 backdrop-blur-md transition-colors duration-300",
        scrolled || open ? "border-white/15" : "border-transparent",
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-4 py-3 sm:px-8">
        <Link href="/" className="group flex min-h-11 items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-full border-2 border-white font-display text-[17px] tracking-normal transition-colors duration-300 group-hover:bg-white group-hover:text-ink"
          >
            {profile.initials}
          </span>
          <span className="sr-only text-xs font-bold uppercase tracking-[0.08em] sm:not-sr-only">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1.5 lg:flex">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    navPill,
                    active
                      ? "border-white bg-white text-ink"
                      : "border-transparent text-fg-2 hover:border-white hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <MagneticButton href="/contact" className="hidden min-h-11 px-5 sm:inline-flex">
            Let&apos;s talk
          </MagneticButton>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex min-h-11 items-center rounded-full border-2 border-white px-5 text-[11px] font-bold uppercase tracking-[0.08em] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <m.span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-white"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
            className="bg-poster absolute inset-x-0 top-full flex h-[calc(100dvh-4.25rem)] flex-col justify-between overflow-y-auto border-b border-white/15 px-4 pb-10 pt-6 [--vx:30%] [--vy:40%] lg:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="overflow-hidden border-b border-white/15">
                    <m.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.04 + i * 0.05, duration: 0.6, ease: easeOutExpo }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex min-h-[4.5rem] items-center justify-between display-section",
                          active ? "text-white" : "text-fg-2",
                        )}
                      >
                        {item.label}
                        <span className="label">0{i + 1}</span>
                      </Link>
                    </m.div>
                  </li>
                );
              })}
            </ul>
            <MagneticButton href="/contact" className="mt-8 self-start">
              Let&apos;s talk
            </MagneticButton>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
