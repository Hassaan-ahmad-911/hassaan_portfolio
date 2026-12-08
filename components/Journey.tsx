import { journey, pages } from "@/data/portfolio";
import { PulseDot } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

/** Education and experience as ruled rows: when / what, like a printed CV. */
function Timeline() {
  const items = journey.filter((j) => j.title);
  return (
    <ol className="border-t border-white/25">
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.title}
          delay={i * 0.05}
          className="grid gap-3 border-b border-white/25 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-10 md:py-9"
        >
          <p className="label flex items-center gap-2.5 text-fg">
            {item.current && <PulseDot />}
            {[item.when, item.tag].filter(Boolean).join(" · ") || "—"}
          </p>
          <div>
            <h3 className="text-[clamp(1.25rem,2vw,1.75rem)] font-extrabold uppercase leading-tight tracking-[-0.01em] text-white">
              {item.title}
            </h3>
            {item.body && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{item.body}</p>}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** `standalone`: rendered on its own page under a PageHeader, so the giant title is dropped. */
export function Journey({ standalone = false }: { standalone?: boolean }) {
  if (standalone) {
    return (
      <section aria-label="Timeline" className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 md:py-24">
        <Timeline />
      </section>
    );
  }
  return (
    <Section id="journey" title="Journey" label="Education & experience" labelRight="From first commit to client work" intro={pages.journey.intro} light={["65%", "40%"]}>
      <Timeline />
    </Section>
  );
}
