import type { ReactNode } from "react";
import type { ProjectStatus } from "@/data/portfolio";
import { cn } from "@/lib/site";

/** White dot with a soft expanding ring — used for "available" and "live". */
export function PulseDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        // Positioned so the ring can sit on top; callers may pass their own `absolute` placement.
        !className?.includes("absolute") && "relative",
        "inline-block size-2 shrink-0 rounded-full bg-white after:absolute after:inset-0 after:animate-pulse-ring after:rounded-full after:bg-white",
        className,
      )}
    />
  );
}

/** Small outlined pill tag (tech names, skills). */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border border-white/35 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-fg-2 transition-colors duration-300 hover:border-white hover:text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}

const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  client: "Client work",
  mobile: "Mobile · AI",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
      {status === "live" && <PulseDot className="size-1.5" />}
      {statusLabel[status]}
    </span>
  );
}

/**
 * The thin label row at the top of every "page": a label on the left
 * (e.g. "Projects — 01") and one on the right, like a printed portfolio.
 */
export function PageLabels({ left, right, className }: { left: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1", className)}>
      <p className="label">{left}</p>
      {right && <p className="label text-right">{right}</p>}
    </div>
  );
}

/** Minimal browser chrome around a website screenshot. */
export function BrowserBar({ url }: { url: string }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/15 bg-black/60 px-3.5 py-2.5">
      <span className="size-2.5 rounded-full border border-white/40" />
      <span className="size-2.5 rounded-full border border-white/40" />
      <span className="size-2.5 rounded-full border border-white/40" />
      {url && <span className="ml-3 truncate text-[11px] font-medium tracking-wide text-subtle">{url}</span>}
    </div>
  );
}

export function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

/** "December / 2026" — the month the site was built, for the corner labels. */
export function editionLabel() {
  const now = new Date();
  return `${now.toLocaleString("en-US", { month: "long" })} / ${now.getFullYear()}`;
}
