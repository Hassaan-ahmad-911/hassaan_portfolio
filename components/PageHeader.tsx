import type { ReactNode } from "react";
import { nav, pages, profile, type PageKey } from "@/data/portfolio";
import { GiantTitle } from "./ui/GiantTitle";
import { PageLabels, editionLabel } from "./ui/Primitives";

/** The giant word on each page's cover (short labels get a fuller word so they fill the width). */
const coverWord: Record<PageKey, string> = {
  work: "Selected work",
  skills: "Skillset",
  services: "Services",
  journey: "Journey",
  contact: "Contact",
};

/**
 * Cover for each navigation page: small corner labels, a giant title that fills the
 * width (letters rise in on load), the page's tagline and a short intro in the corner.
 */
export function PageHeader({ page, children }: { page: PageKey; children?: ReactNode }) {
  const p = pages[page];
  const index = String(nav.findIndex((n) => n.href === `/${page}`) + 1).padStart(2, "0");

  return (
    <section id="top" aria-labelledby="page-title" className="relative isolate overflow-hidden bg-poster [--vy:20%]">
      <div className="mx-auto max-w-[1600px] px-4 pb-14 pt-5 sm:px-8 sm:pt-7 md:pb-20">
        <PageLabels
          className="intro-fade"
          left={`${index} — ${p.label}`}
          right={
            <>
              {editionLabel()} <span aria-hidden="true">·</span> {profile.name}
            </>
          }
        />
        <GiantTitle as="h1" trigger="load" id="page-title" text={coverWord[page]} size="hero" delay={0.05} className="mt-4 text-white sm:mt-6" />
        <div className="intro-fade-up mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mt-10" style={{ animationDelay: "0.45s" }}>
          <p className="max-w-md text-[clamp(1.25rem,2vw,1.75rem)] font-extrabold uppercase leading-tight tracking-[-0.01em] text-white">
            {p.lead} {p.emphasis}
          </p>
          <div className="flex max-w-md flex-col gap-6 sm:items-end">
            <p className="text-[15px] leading-relaxed text-muted sm:text-right">{p.intro}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
