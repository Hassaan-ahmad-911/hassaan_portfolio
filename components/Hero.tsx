import { profile } from "@/data/portfolio";
import { HeroLeft, HeroRight } from "./HeroIntro";
import { HeroPhoto } from "./HeroPhoto";
import { GiantTitle } from "./ui/GiantTitle";
import { PageLabels, editionLabel } from "./ui/Primitives";

/**
 * The cover page. Small labels in the top corners, a giant "PORTFOLIO" across the
 * screen, the black & white cut-out standing in front of it, and short text in the
 * bottom corners. On phones the photo still overlaps the title and the text stacks below.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate overflow-hidden bg-poster [--hfs:clamp(64px,11vw,170px)] [--pw:min(88vw,480px)] [--vy:62%] xl:[--pw:min(46vw,calc((100svh-4.25rem)*0.8),820px)]"
    >
      <div className="relative mx-auto flex max-w-[1600px] flex-col px-4 pt-5 sm:px-8 sm:pt-7 xl:min-h-[calc(100svh-4.25rem)] xl:pb-12">
        <PageLabels
          className="intro-fade relative z-20"
          left={profile.role}
          right={
            <>
              {editionLabel()} <span aria-hidden="true">·</span> {profile.name}
            </>
          }
        />

        <GiantTitle
          as="h1"
          trigger="load"
          text="Portfolio"
          srPrefix={`${profile.name}, ${profile.role} — `}
          size="hero"
          delay={0.1}
          className="relative mt-8 text-center text-white sm:mt-10 xl:absolute xl:inset-x-0 xl:bottom-[calc(var(--pw)*0.948_-_var(--hfs)*0.34)] xl:mt-0"
        />

        {/* Photo: in the flow on phones, anchored to the bottom on desktop. Either way the
            title is placed so the top of the head covers the lower ~40% of its letters
            (the head starts ~4% down the picture; --hfs matches the display-hero size). */}
        <HeroPhoto
          sizes="(max-width: 1280px) 88vw, 46vw"
          className="pointer-events-none relative z-10 mx-auto mt-[calc(-1*(var(--hfs)*0.34_+_var(--pw)*0.04))] w-(--pw) xl:absolute xl:bottom-0 xl:left-1/2 xl:mt-0 xl:-translate-x-1/2"
        />

        {/* Corner text — kept clear of the photo on desktop */}
        <div className="relative z-20 mt-6 grid gap-10 pb-16 sm:grid-cols-2 xl:mt-auto xl:grid-cols-[minmax(0,1fr)_var(--pw)_minmax(0,1fr)] xl:gap-6 xl:pb-0">
          <HeroLeft />
          <HeroRight />
        </div>
      </div>
    </section>
  );
}
