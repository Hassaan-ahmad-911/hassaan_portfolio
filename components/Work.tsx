"use client";

import { useState } from "react";
import { projects, type ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/site";
import { ProjectRow } from "./ProjectRow";

type Filter = "all" | ProjectCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "AI" },
];

/** Every project on the /work page, with outlined filter pills. */
export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <section id="work" aria-label="Projects" className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 md:py-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="label text-fg">{String(visible.length).padStart(2, "0")} selected projects</p>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "min-h-11 rounded-full border-2 px-5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-300",
                filter === f.id ? "border-white bg-white text-ink" : "border-white/40 text-fg-2 hover:border-white hover:text-white",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <div className="mt-10 flex flex-col gap-6 md:gap-10">
        {visible.map((p, i) => (
          <ProjectRow key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
