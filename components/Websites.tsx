import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/site";
import { ArrowRight, ArrowUpRight } from "./ui/Icons";
import { MagneticButton } from "./ui/MagneticButton";
import { BrowserBar, SectionHeading, StatusBadge, hostOf } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";

const rise = (s: number) => ({ "--rise": `${s}s` }) as CSSProperties;

/**
 * One website: a framed browser screenshot on one side, the name and a single
 * line on the other (sides alternate). Full details live on the case study page.
 */
function WebsiteRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const href = `/work/${project.slug}`;
  const url = hostOf(project.liveUrl) || `${project.slug}.com`;

  return (
    <article className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
      {/* Screenshot in a browser frame, on a tilted indigo backplate */}
      <Reveal y={48} className={cn("group relative md:col-span-7", flip && "md:order-2")}>
        <span
          aria-hidden="true"
          className={cn(
            "absolute -inset-3 rounded-[26px] bg-linear-to-br from-accent/15 via-accent/5 to-transparent transition-transform duration-700 ease-out-expo sm:-inset-5",
            flip ? "rotate-2 group-hover:rotate-3" : "-rotate-2 group-hover:-rotate-3",
          )}
        />
        <Link
          href={href}
          className="relative block overflow-hidden rounded-2xl border border-line-2 bg-surface shadow-(--shadow-card) transition-[translate,box-shadow] duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:shadow-(--shadow-card-hover)"
        >
          <BrowserBar url={url} />
          <div className="relative aspect-[16/8] overflow-hidden bg-sunken">
            <div className="card-zoom absolute inset-0">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="(max-width: 768px) 92vw, 720px"
                className="object-cover object-left-top transition-[scale] duration-1000 ease-out-expo group-hover:scale-[1.04]"
              />
            </div>
            <span aria-hidden="true" className="card-curtain absolute inset-0 z-[2] bg-accent-soft" />
          </div>
          <span className="sr-only">Read the {project.name} case study</span>
        </Link>
      </Reveal>

      {/* Name + one line — everything else is on the case study page */}
      <Reveal className={cn("flex flex-col gap-5 md:col-span-5", flip && "md:order-1")} delay={0.1}>
        <div className="card-rise flex flex-wrap items-center gap-3" style={rise(0.2)}>
          <span className="font-mono text-xs text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-line-4" aria-hidden="true" />
          <span className="font-mono text-xs text-subtle">{project.kind}</span>
          <StatusBadge status={project.status} />
        </div>
        <h3
          className="card-rise text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]"
          style={rise(0.28)}
        >
          <Link href={href} className="transition-colors hover:text-accent-ink">
            {project.name}
          </Link>
        </h3>
        <p className="card-rise max-w-md text-[17px] leading-relaxed text-muted" style={rise(0.36)}>
          {project.tagline}
        </p>
        <div className="card-rise mt-1 flex flex-wrap gap-3" style={rise(0.44)}>
          <MagneticButton href={href} className="min-h-11 px-5 text-sm">
            View project <ArrowRight size={16} />
          </MagneticButton>
          {project.liveUrl && (
            <MagneticButton href={project.liveUrl} external variant="ghost" className="min-h-11 px-5 text-sm">
              Visit live site <ArrowUpRight size={16} />
            </MagneticButton>
          )}
        </div>
      </Reveal>
    </article>
  );
}

/** Homepage section: every website project, each in its own row. */
export function Websites() {
  const sites = projects.filter((p) => p.galleryStyle === "browser");
  if (!sites.length) return null;

  return (
    <section id="websites" aria-labelledby="websites-h" className="relative border-t border-line bg-ink-2">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-24 sm:px-8 md:gap-24 md:py-[120px]">
        <Reveal>
          <SectionHeading
            index="01"
            label="Websites"
            id="websites-h"
            lead="Websites I've built,"
            emphasis="live and in use."
            aside={
              <Link
                href="/work"
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg-2 hover:text-accent-ink"
              >
                All projects
                <ArrowRight size={16} className="transition-[translate] duration-300 group-hover:translate-x-1" />
              </Link>
            }
          />
        </Reveal>
        {sites.map((p, i) => (
          <WebsiteRow key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
