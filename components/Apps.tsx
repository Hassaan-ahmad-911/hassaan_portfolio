import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/site";
import { ArrowRight, ArrowUpRight, Layers, ScanFace, Smartphone } from "./ui/Icons";
import { MagneticButton } from "./ui/MagneticButton";
import { PulseDot, SectionHeading } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";

const rise = (s: number) => ({ "--rise": `${s}s` }) as CSSProperties;

/** Three phone frames fanned out, gently floating. */
function PhoneFan({ project }: { project: Project }) {
  const shots = (project.gallery.length ? project.gallery : [project.cover]).slice(0, 3);
  const pose = [
    "z-[1] -rotate-[9deg] translate-y-6 -mr-10 sm:-mr-14",
    "z-[2] -translate-y-2",
    "z-[1] rotate-[9deg] translate-y-6 -ml-10 sm:-ml-14",
  ];
  return (
    <div className="relative flex items-center justify-center py-6">
      {/* Glow under the phones */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[420px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.45),transparent)] blur-2xl"
      />
      {shots.map((shot, i) => {
        const middle = shots.length === 3 && i === 1;
        return (
          <div key={shot.src + i} className={cn("relative", shots.length === 3 && pose[i])}>
            <div
              className={cn(
                "relative animate-float overflow-hidden rounded-[30px] border-[5px] border-white/15 bg-black p-[3px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]",
                middle ? "h-[300px] w-[152px] sm:h-[400px] sm:w-[202px]" : "h-[260px] w-[132px] sm:h-[340px] sm:w-[172px]",
              )}
              style={{ animationDelay: `${-i * 1.6}s` }}
            >
              <div className="relative size-full overflow-hidden rounded-[24px]">
                <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 640px) 160px, 210px" className="object-cover object-top" />
              </div>
            </div>
          </div>
        );
      })}
      {/* Floating feature chips (AI apps only) */}
      {project.categories.includes("ai") && (
        <>
          <span className="absolute left-0 top-10 z-[3] hidden animate-float items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-2 text-xs font-medium text-fg backdrop-blur-md sm:inline-flex">
            <Layers size={14} className="text-accent" /> RAG chatbot
          </span>
          <span
            className="absolute bottom-10 right-0 z-[3] hidden animate-float items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-2 text-xs font-medium text-fg backdrop-blur-md sm:inline-flex"
            style={{ animationDelay: "-3s" }}
          >
            <ScanFace size={14} className="text-accent" /> Emotion detection
          </span>
        </>
      )}
    </div>
  );
}

/** A ready-made promo graphic (16:9) in a glowing frame — used when the app has one. */
function Promo({ project }: { project: Project }) {
  const promo = project.promo!;
  return (
    <Link href={`/work/${project.slug}`} className="group relative block">
      <span
        aria-hidden="true"
        className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(closest-side,rgba(99,102,241,0.4),transparent)] opacity-70 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
      />
      <span className="relative block overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.8)] transition-[translate] duration-700 ease-out-expo group-hover:-translate-y-1.5">
        <span className="relative block aspect-video">
          <Image
            src={promo.src}
            alt={promo.alt}
            fill
            sizes="(max-width: 768px) 92vw, 720px"
            className="object-cover transition-[scale] duration-1000 ease-out-expo group-hover:scale-[1.03]"
          />
        </span>
      </span>
      <span className="sr-only">Read the {project.name} case study</span>
    </Link>
  );
}

/**
 * Homepage section for mobile apps: a deep indigo band (dark in both themes).
 * Each app shows its picture, name and one line; details live on its case study page.
 */
export function Apps() {
  const apps = projects.filter((p) => p.galleryStyle === "phone");
  if (!apps.length) return null;

  return (
    <section
      id="apps"
      aria-labelledby="apps-h"
      data-tone="dark"
      className="relative isolate overflow-hidden bg-night text-fg"
    >
      {/* Background: indigo + violet glows and a faint dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(79,70,229,0.35),transparent)]" />
        <div className="absolute -bottom-48 -right-24 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.22),transparent)]" />
        <div className="bg-dots absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-24 sm:px-8 md:gap-24 md:py-[120px]">
        <Reveal>
          <SectionHeading
            index="02"
            label="Mobile apps"
            id="apps-h"
            lead="Apps that live in your pocket,"
            emphasis="from games to AI."
          />
        </Reveal>

        {apps.map((app, index) => {
          const flip = index % 2 === 1;
          const href = `/work/${app.slug}`;
          return (
            <article key={app.slug} className="grid items-center gap-14 md:grid-cols-12">
              <Reveal className={cn("flex flex-col gap-5 md:col-span-5", flip && "md:order-2")}>
                <div className="card-rise flex flex-wrap items-center gap-3" style={rise(0.2)}>
                  {app.platform && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-accent-ink">
                      <Smartphone size={13} /> {app.platform}
                    </span>
                  )}
                  <span className="font-mono text-xs text-subtle">{app.kind}</span>
                  {app.status === "live" && (
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-fg">
                      <PulseDot className="size-1.5" /> Live
                    </span>
                  )}
                </div>
                <h3
                  className="card-rise text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em]"
                  style={rise(0.28)}
                >
                  <Link href={href} className="transition-colors hover:text-accent-ink">
                    {app.name}
                  </Link>
                </h3>
                <p className="card-rise max-w-md text-[17px] leading-relaxed text-muted" style={rise(0.36)}>
                  {app.tagline}
                </p>
                <div className="card-rise mt-1 flex flex-wrap gap-3" style={rise(0.44)}>
                  <MagneticButton href={href} className="min-h-11 px-5 text-sm">
                    View app <ArrowRight size={16} />
                  </MagneticButton>
                  {app.liveUrl && (
                    <MagneticButton href={app.liveUrl} external variant="ghost" className="min-h-11 px-5 text-sm">
                      {app.liveLabel ?? "Visit live"} <ArrowUpRight size={16} />
                    </MagneticButton>
                  )}
                </div>
              </Reveal>

              <Reveal y={60} delay={0.15} className={cn("md:col-span-7", flip && "md:order-1")}>
                {app.promo ? <Promo project={app} /> : <PhoneFan project={app} />}
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}
