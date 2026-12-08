import { pages, services } from "@/data/portfolio";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

/** Four services in a 2×2 grid of thin white rules. */
function ServiceGrid() {
  return (
    <ul className="grid border-t border-white/25 md:grid-cols-2">
      {services.map((s, i) => (
        <Reveal
          as="li"
          key={s.title}
          delay={(i % 2) * 0.08}
          className="group flex flex-col gap-5 border-b border-white/25 py-9 md:px-8 md:odd:border-r md:odd:pl-0 md:even:pr-0"
        >
          <span className="label text-white">0{i + 1}</span>
          <h3 className="display-card text-white transition-[translate] duration-500 ease-out-expo group-hover:translate-x-2">
            {s.title}
          </h3>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">{s.body}</p>
          <ul className="flex flex-wrap gap-2">
            {s.meta.map((m) => (
              <li key={m} className="rounded-full border border-white/35 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-fg-2">
                {m}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </ul>
  );
}

/** `standalone`: rendered on its own page under a PageHeader, so the giant title is dropped. */
export function Services({ standalone = false }: { standalone?: boolean }) {
  if (standalone) {
    return (
      <section aria-label="Services" className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 md:py-24">
        <ServiceGrid />
      </section>
    );
  }
  return (
    <Section id="services" title="Services" label="What I can build for you" labelRight={`${services.length} ways to work together`} intro={pages.services.intro} light={["30%", "35%"]}>
      <ServiceGrid />
    </Section>
  );
}
