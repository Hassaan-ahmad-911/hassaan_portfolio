import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/site";
import { GiantTitle } from "./GiantTitle";
import { PageLabels } from "./Primitives";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  /** The giant one-line title, e.g. "Skills". */
  title: string;
  /** Small labels above the title (left / right). */
  label: ReactNode;
  labelRight?: ReactNode;
  /** Short paragraph set in the corner under the title, magazine style. */
  intro?: ReactNode;
  /** Where the background spotlight sits (CSS percentages). */
  light?: [string, string];
  className?: string;
  children: ReactNode;
};

/**
 * One "page" of the printed portfolio: its own spotlight background, small labels,
 * a giant title that fills the width, a short corner paragraph, then the content.
 */
export function Section({ id, title, label, labelRight, intro, light = ["50%", "40%"], className, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className={cn("relative isolate overflow-hidden border-t border-white/10 bg-poster", className)}
      style={{ "--vx": light[0], "--vy": light[1] } as CSSProperties}
    >
      <div className="mx-auto max-w-[1600px] px-4 py-20 sm:px-8 md:py-24">
        <PageLabels left={label} right={labelRight} />
        {/* Title on the left, the short paragraph beside it (below it on phones) */}
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 sm:mt-6">
          <GiantTitle text={title} id={`${id}-h`} className="text-white" />
          {intro && (
            <Reveal as="p" className="max-w-md text-[15px] leading-relaxed text-muted md:text-right">
              {intro}
            </Reveal>
          )}
        </div>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
