import { projects } from "@/data/portfolio";
import { ProjectRow } from "./ProjectRow";
import { ArrowRight } from "./ui/Icons";
import { MagneticButton } from "./ui/MagneticButton";
import { Section } from "./ui/Section";

/** Homepage section: every website project, each in its own row. */
export function Websites() {
  const sites = projects.filter((p) => p.galleryStyle === "browser");
  if (!sites.length) return null;

  return (
    <Section
      id="websites"
      title="Websites"
      label="Projects — Part 01"
      labelRight={`${String(sites.length).padStart(2, "0")} sites`}
      intro="Websites I've built — live and in use."
      light={["70%", "18%"]}
    >
      <div className="flex flex-col gap-6 md:gap-10">
        {sites.map((p, i) => (
          <ProjectRow key={p.slug} project={p} index={i} />
        ))}
      </div>
      <div className="mt-16 flex justify-center border-t border-white/15 pt-10 md:mt-24">
        <MagneticButton href="/work" variant="ghost">
          All projects <ArrowRight size={16} />
        </MagneticButton>
      </div>
    </Section>
  );
}
