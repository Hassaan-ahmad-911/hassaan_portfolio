import { projects } from "@/data/portfolio";
import { ProjectRow } from "./ProjectRow";
import { Section } from "./ui/Section";

/** Homepage section for mobile apps — same layout as the websites, its own "page". */
export function Apps() {
  const apps = projects.filter((p) => p.galleryStyle === "phone");
  if (!apps.length) return null;

  return (
    <Section
      id="apps"
      title="Mobile apps"
      label="Projects — Part 02"
      labelRight={`${String(apps.length).padStart(2, "0")} apps`}
      intro="Apps that live in your pocket — from games to AI."
      light={["25%", "22%"]}
    >
      <div className="flex flex-col gap-6 md:gap-10">
        {apps.map((p, i) => (
          <ProjectRow key={p.slug} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
