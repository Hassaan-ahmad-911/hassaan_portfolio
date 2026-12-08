import Link from "next/link";
import { pages, projects, skills } from "@/data/portfolio";
import { cn } from "@/lib/site";
import { Chip } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

/** The five skill layers as a grid of thin-bordered panels with pill tags. */
function SkillGrid() {
  return (
    <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {skills.map((s, i) => {
        const used = s.usedIn
          .map((slug) => projects.find((p) => p.slug === slug))
          .filter((p): p is (typeof projects)[number] => Boolean(p));
        return (
          <Reveal
            as="li"
            key={s.group}
            delay={(i % 3) * 0.08}
            className={cn(
              "group flex flex-col gap-6 border border-white/25 p-6 transition-colors duration-500 hover:border-white sm:p-8",
              i === skills.length - 1 && "border-dashed",
            )}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="display-card text-white">{s.group}</h3>
              <span className="label">{s.layer}</span>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label={`${s.group} skills`}>
              {s.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-white/15 pt-4 text-xs font-medium text-subtle">
              <span className="label mr-2">Used in</span>
              {used.length === 0
                ? "Everything"
                : used.map((p, j) => (
                    <span key={p.slug}>
                      {j > 0 && " · "}
                      <Link href={`/work/${p.slug}`} className="text-fg-2 underline-offset-4 hover:text-white hover:underline">
                        {p.name}
                      </Link>
                    </span>
                  ))}
            </p>
          </Reveal>
        );
      })}
    </ol>
  );
}

/** `standalone`: rendered on its own page under a PageHeader, so the giant title is dropped. */
export function Skills({ standalone = false }: { standalone?: boolean }) {
  if (standalone) {
    return (
      <section aria-label="Skills by layer" className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 md:py-24">
        <SkillGrid />
      </section>
    );
  }
  return (
    <Section id="skills" title="Skillset" label="Skills — five layers" labelRight="Interface → data → AI" intro={pages.skills.intro} light={["75%", "30%"]}>
      <SkillGrid />
    </Section>
  );
}
