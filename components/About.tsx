import Image from "next/image";
import { profile } from "@/data/portfolio";
import { GiantTitle } from "./ui/GiantTitle";
import { PageLabels } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";

/**
 * Introduction: paragraphs at the top right, the black & white photo on the left,
 * and "INTRODUCTION" along the bottom, partly behind the photo's faded edge.
 */
export function About() {
  const facts = [
    { label: "Experience", value: profile.experience },
    { label: "Projects", value: profile.projectsCount },
    { label: "Education", value: profile.degree, sub: profile.university },
    { label: "Based in", value: profile.city, sub: profile.openTo },
  ].filter((f) => f.value);

  return (
    <section
      id="about"
      aria-labelledby="about-h"
      className="relative isolate overflow-hidden border-t border-white/10 bg-poster [--vx:28%] [--vy:62%]"
    >
      <div className="mx-auto max-w-[1600px] px-4 pb-20 pt-20 sm:px-8 md:pb-24 md:pt-24">
        <PageLabels left="About me" right={profile.role} />

        <div className="mt-10 grid items-start gap-x-12 gap-y-12 lg:grid-cols-12">
          {/* Photo on the left (below the text on phones) */}
          <Reveal
            y={60}
            className="photo-shadow pointer-events-none relative z-10 order-2 mx-auto w-[min(80vw,420px)] self-end lg:order-1 lg:col-span-5 lg:mx-0 lg:w-full lg:max-w-[500px]"
          >
            <Image
              src={profile.photo.cutout}
              alt=""
              width={1000}
              height={988}
              sizes="(max-width: 1024px) 80vw, 500px"
              className="photo-bw h-auto w-full select-none"
              draggable={false}
            />
          </Reveal>

          {/* Paragraphs top right */}
          <div className="order-1 flex flex-col gap-7 self-start lg:order-2 lg:col-span-7 lg:pb-28 xl:col-span-6 xl:col-start-7">
            <Reveal as="p" className="text-[clamp(1.6rem,2.6vw,2.5rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.01em] text-white">
              {profile.aboutHeading.lead} {profile.aboutHeading.emphasis}{" "}
              <span className="text-subtle">{profile.aboutHeading.tail}</span>
            </Reveal>
            <Reveal as="p" delay={0.1} className="max-w-xl text-[15px] leading-[1.75] text-muted sm:text-base">
              {profile.bio}
            </Reveal>
            <Reveal as="dl" delay={0.2} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="border-t border-white/25 pt-4">
                  <dt className="label">{f.label}</dt>
                  <dd className="mt-2 text-base font-semibold leading-snug text-white">
                    {f.value}
                    {f.sub && <span className="mt-1 block text-sm font-normal text-muted">{f.sub}</span>}
                  </dd>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        {/* The section title along the bottom, tucked under the photo's faded lower edge */}
        <GiantTitle text="Introduction" id="about-h" className="relative z-0 -mt-[0.5em] text-white" />
      </div>
    </section>
  );
}
