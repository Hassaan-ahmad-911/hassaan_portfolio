"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import type { Project } from "@/data/portfolio";
import { cn, easeOutExpo } from "@/lib/site";
import { ArrowRight, ArrowUpRight, Smartphone } from "./ui/Icons";
import { MagneticButton } from "./ui/MagneticButton";
import { BrowserBar, Chip, StatusBadge, hostOf } from "./ui/Primitives";

/** Screenshots zoom in smoothly inside their frame while the card is hovered. */
const zoom = "transition-[scale] duration-700 ease-out-expo group-hover/card:scale-[1.06] group-focus-within/card:scale-[1.06]";

/** Website screenshot in a thin browser frame — full colour. */
function BrowserShot({ project }: { project: Project }) {
  return (
    <span className="block overflow-hidden border border-white/20 bg-sunken">
      <BrowserBar url={hostOf(project.liveUrl) || `${project.slug}.com`} />
      <span className="relative block aspect-[16/9] overflow-hidden">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="(max-width: 768px) 92vw, 58vw"
          className={cn("object-cover object-left-top", zoom)}
        />
      </span>
    </span>
  );
}

/** Ready-made 16:9 promo graphic for an app. */
function PromoShot({ project }: { project: Project }) {
  const promo = project.promo!;
  return (
    <span className="relative block aspect-video overflow-hidden border border-white/20">
      <Image src={promo.src} alt={promo.alt} fill sizes="(max-width: 768px) 92vw, 58vw" className={cn("object-cover", zoom)} />
    </span>
  );
}

/** Three phone frames fanned out, for apps without a promo graphic. */
function PhoneFan({ project }: { project: Project }) {
  const shots = (project.gallery.length ? project.gallery : [project.cover]).slice(0, 3);
  const pose = ["z-[1] -rotate-[8deg] translate-y-6 -mr-8 sm:-mr-12", "z-[2] -translate-y-2", "z-[1] rotate-[8deg] translate-y-6 -ml-8 sm:-ml-12"];
  return (
    <span className="flex items-center justify-center overflow-hidden border border-white/15 py-12">
      <span className={cn("flex items-center justify-center", zoom)}>
        {shots.map((shot, i) => {
          const middle = shots.length === 3 && i === 1;
          return (
            <span key={shot.src + i} className={cn("relative block", shots.length === 3 && pose[i])}>
              <span
                className={cn(
                  "relative block animate-float overflow-hidden rounded-[28px] border-[3px] border-white/70 bg-black p-[3px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]",
                  middle ? "h-[280px] w-[142px] sm:h-[380px] sm:w-[192px]" : "h-[240px] w-[122px] sm:h-[320px] sm:w-[162px]",
                )}
                style={{ animationDelay: `${-i * 1.6}s` }}
              >
                <span className="relative block size-full overflow-hidden rounded-[22px]">
                  <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 640px) 150px, 200px" className="object-cover object-top" />
                </span>
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** The card fades and slides up into view; its two halves follow one after the other. */
const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo, staggerChildren: 0.12 } },
};
const partVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
};

/** Largest tilt toward the mouse, in degrees. */
const TILT = 5;

/**
 * One project card, magazine style: the picture on one side (sides alternate), and the
 * name, one line, tech pills and outlined buttons on the other. Full details live on
 * the case study page.
 *
 * Hover: the card lifts with a soft white glow, a thin border fades in, the screenshot
 * zooms inside its frame, "Visit live" fills white, and the card tilts gently toward
 * the mouse (mouse only — never on touch or with reduced motion).
 */
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const href = `/work/${project.slug}`;
  const isApp = project.galleryStyle === "phone";

  const reduce = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 160, damping: 20 });

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * TILT);
    tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * TILT);
  }
  function onPointerLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <m.article
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      className={cn(
        "group/card relative isolate grid items-center gap-8 p-4 sm:p-6 md:grid-cols-12 md:gap-12 md:p-8",
        // Lift (the `translate` property, so it never fights Framer's transform)
        "transition-[translate] duration-500 ease-out-expo hover:-translate-y-2 focus-within:-translate-y-2",
        // Soft white glow + thin border, faded in with opacity only
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:opacity-0 before:shadow-[0_20px_50px_rgba(255,255,255,0.08)] before:transition-opacity before:duration-500",
        "after:pointer-events-none after:absolute after:inset-0 after:border after:border-white/45 after:opacity-0 after:transition-opacity after:duration-500",
        "hover:before:opacity-100 hover:after:opacity-100 focus-within:before:opacity-100 focus-within:after:opacity-100",
      )}
    >
      <m.div variants={partVariants} className={cn("md:col-span-7", flip && "md:order-2")}>
        <Link href={href} className="block">
          {isApp ? project.promo ? <PromoShot project={project} /> : <PhoneFan project={project} /> : <BrowserShot project={project} />}
          <span className="sr-only">Read the {project.name} case study</span>
        </Link>
      </m.div>

      <m.div variants={partVariants} className={cn("flex flex-col gap-5 md:col-span-5", flip && "md:order-1")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="label text-white">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px w-8 bg-white/40" />
          <span className="label">{project.kind}</span>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="display-card text-white">
          <Link href={href}>{project.name}</Link>
        </h3>
        {isApp && project.platform && (
          <p className="label inline-flex items-center gap-2 text-fg">
            <Smartphone size={14} /> {project.platform}
          </p>
        )}
        <p className="max-w-md text-[15px] leading-relaxed text-muted sm:text-base">{project.tagline}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Tech used">
          {project.tags.slice(0, 4).map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex flex-wrap gap-3">
          <MagneticButton href={href} variant="ghost">
            {isApp ? "View app" : "View project"} <ArrowRight size={16} />
          </MagneticButton>
          {project.liveUrl && (
            <MagneticButton
              href={project.liveUrl}
              external
              // Fills white whenever the card is hovered, not just the button itself.
              className="group-hover/card:border-white group-hover/card:text-ink group-hover/card:before:translate-y-0"
            >
              {project.liveLabel ?? "Visit live"}
              <ArrowUpRight size={16} className="transition-transform duration-500 ease-out-expo group-hover/card:translate-x-1.5" />
            </MagneticButton>
          )}
        </div>
      </m.div>
    </m.article>
  );
}
