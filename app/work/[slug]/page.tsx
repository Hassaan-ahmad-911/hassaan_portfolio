import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { NextLink } from "@/components/NextPage";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/Icons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BrowserBar, Chip, PageLabels, StatusBadge, hostOf } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { profile, projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

/** Inline animation delay for the CSS intro classes. */
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${profile.name}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

/** Project name: words rise in on load, wrapping onto as many lines as it needs. */
function ProjectTitle({ name }: { name: string }) {
  const words = name.split(" ");
  return (
    <h1 id="p-title" className="display-hero text-white">
      <span className="sr-only">{name}</span>
      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.18em]">
        {words.map((word, i) => (
          <span key={i} className="block overflow-hidden pt-[0.06em] -mt-[0.06em]">
            <span className="intro-rise" style={delay(0.1 + i * 0.09)}>
              {word}
            </span>
          </span>
        ))}
      </span>
    </h1>
  );
}

/** Cover picture — grayscale, colour on hover (touch screens just see colour). */
function Cover({ project }: { project: Project }) {
  if (project.promo) {
    return (
      <div className="group intro-fade-up overflow-hidden border border-white/25" style={delay(0.4)}>
        <div className="relative aspect-video overflow-hidden">
          <Image src={project.promo.src} alt={project.promo.alt} fill preload sizes="(max-width: 1600px) 92vw, 1500px" className="transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04] object-cover" />
        </div>
      </div>
    );
  }
  if (project.galleryStyle === "phone") {
    const shots = project.gallery.length ? project.gallery : [project.cover];
    return (
      <div
        role="region"
        aria-label="App screenshots"
        tabIndex={0}
        className="flex snap-x snap-mandatory items-end gap-5 overflow-x-auto border border-white/15 px-4 pb-10 pt-12 md:justify-center md:gap-10 md:overflow-visible"
      >
        {shots.map((shot, i) => (
          <div key={shot.src + i} className={cn("group intro-fade-up shrink-0 snap-center", i === 1 && "md:-translate-y-6")} style={delay(0.3 + i * 0.1)}>
            <div
              className={cn(
                "relative overflow-hidden rounded-[34px] border-[3px] border-white/70 bg-black p-1 transition-[translate] duration-700 ease-out-expo hover:-translate-y-2",
                i === 1 ? "h-[480px] w-[240px]" : "h-[440px] w-[220px]",
              )}
            >
              <div className="relative size-full overflow-hidden rounded-[28px]">
                <Image src={shot.src} alt={shot.alt} fill preload={i === 1} sizes="240px" className="transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04] object-cover object-top" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="group intro-fade-up overflow-hidden border border-white/25" style={delay(0.4)}>
      <BrowserBar url={hostOf(project.liveUrl)} />
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          preload
          sizes="(max-width: 1600px) 92vw, 1500px"
          className="transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04] object-cover object-left-top"
        />
      </div>
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const extraLinks = project.links.filter((l) => l.href);
  const details = [
    { label: "Role", value: project.role },
    { label: "Type", value: project.kind },
    { label: "Stack", value: project.tags.join(" · ") },
    ...(project.platform ? [{ label: "Platform", value: project.platform }] : []),
  ];

  return (
    <div id="top">
      {/* Title page */}
      <section aria-labelledby="p-title" className="relative isolate overflow-hidden bg-poster [--vy:25%]">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-4 pb-14 pt-5 sm:px-8 sm:pt-7 md:pb-20">
          <nav aria-label="Breadcrumb" className="intro-fade flex flex-wrap items-center justify-between gap-4">
            <Link href="/work" className="label group inline-flex min-h-11 items-center gap-2 text-fg hover:text-white">
              <ArrowLeft size={14} className="transition-[translate] duration-500 ease-out-expo group-hover:-translate-x-1" />
              All work
            </Link>
            <ol className="label flex gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/work" className="hover:text-white">
                  Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg">
                {project.name}
              </li>
            </ol>
          </nav>

          <div className="intro-fade flex flex-wrap items-center gap-3">
            <span className="label text-white">Case study {String(index + 1).padStart(2, "0")}</span>
            <StatusBadge status={project.status} />
            <span className="label">{project.kind}</span>
          </div>

          <ProjectTitle name={project.name} />

          <div className="intro-fade-up flex flex-wrap items-end justify-between gap-x-12 gap-y-8" style={delay(0.3)}>
            <dl className="grid flex-[1_1_480px] grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
              {details.map((d) => (
                <div key={d.label} className="border-t border-white/25 pt-3">
                  <dt className="label">{d.label}</dt>
                  <dd className="mt-1.5 text-sm font-semibold text-white">{d.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex max-w-md flex-[0_1_420px] flex-col gap-5 sm:items-end">
              <p className="text-base leading-relaxed text-muted sm:text-right">{project.tagline}</p>
              {(project.liveUrl || extraLinks.length > 0) && (
                <div className="flex flex-wrap gap-3 sm:justify-end">
                  {project.liveUrl && (
                    <MagneticButton href={project.liveUrl} external>
                      {project.liveLabel ?? "Visit live"} <ArrowUpRight size={14} />
                    </MagneticButton>
                  )}
                  {extraLinks.map((l) => (
                    <MagneticButton key={l.label} href={l.href} external variant="ghost">
                      {l.label} <ArrowUpRight size={14} />
                    </MagneticButton>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
        <Cover project={project} />
      </div>

      {/* Problem */}
      <section aria-labelledby="p-problem" className="mx-auto grid max-w-[1600px] gap-8 px-4 pt-24 sm:px-8 md:grid-cols-12 md:pt-32">
        <Reveal as="p" className="label text-white md:col-span-4">
          01 — The problem
        </Reveal>
        <div className="flex flex-col gap-6 md:col-span-8">
          <Reveal as="h2" id="p-problem" className="text-[clamp(1.6rem,3vw,2.75rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-white">
            {project.problem.heading}
          </Reveal>
          <Reveal as="p" delay={0.1} className="max-w-2xl text-base leading-[1.75] text-muted">
            {project.problem.body}
          </Reveal>
        </div>
      </section>

      {/* Features by layer */}
      <section aria-labelledby="p-built" className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-8 md:pt-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <p className="label text-white">02 — What I built</p>
          <h2 id="p-built" className="display-section text-white">
            Layer by layer
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {project.layers.map((layer, i) => (
            <Reveal
              as="article"
              key={layer.label}
              delay={i * 0.1}
              className="flex flex-col gap-5 border border-white/25 p-6 transition-colors duration-500 hover:border-white sm:p-8"
            >
              <h3 className="flex items-baseline justify-between gap-4">
                <span className="display-card text-white">{layer.label}</span>
                <span className="label">L{i + 1}</span>
              </h3>
              <ul className="flex flex-col gap-3 text-[15px] leading-normal text-muted">
                {layer.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-white">
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section aria-labelledby="p-stack" className="mx-auto grid max-w-[1600px] gap-6 px-4 pt-24 sm:px-8 md:grid-cols-12 md:pt-32">
        <Reveal as="h2" id="p-stack" className="label text-white md:col-span-4">
          03 — Stack
        </Reveal>
        <Reveal className="flex flex-wrap gap-2.5 md:col-span-8">
          {project.stack.map((s) => (
            <Chip key={s} className="px-4 py-2 text-xs">
              {s}
            </Chip>
          ))}
        </Reveal>
      </section>

      {/* Next project */}
      <section aria-label="Next project" className="mx-auto max-w-[1600px] px-4 pb-24 pt-24 sm:px-8 md:pt-32">
        <Reveal>
          <NextLink href={`/work/${next.slug}`} eyebrow="Next case study" title={next.name} />
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
