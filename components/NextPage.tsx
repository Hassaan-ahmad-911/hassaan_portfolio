import Link from "next/link";
import { nav } from "@/data/portfolio";
import { ArrowRight } from "./ui/Icons";
import { Reveal } from "./ui/Reveal";

/** Big "next page" link at the bottom of each navigation page — walks the nav in order. */
export function NextPage({ current }: { current: string }) {
  const i = nav.findIndex((n) => n.href === current);
  const next = nav[(i + 1) % nav.length];

  return (
    <section aria-label="Next page" className="mx-auto max-w-[1600px] px-4 pb-24 sm:px-8">
      <Reveal>
        <NextLink href={next.href} eyebrow="Next page" title={next.label} />
      </Reveal>
    </section>
  );
}

/** Full-width ruled link with a giant condensed title; fills white on hover. */
export function NextLink({ href, eyebrow, title }: { href: string; eyebrow: string; title: string }) {
  return (
    <Link
      href={href}
      className="group relative isolate flex items-center justify-between gap-6 overflow-hidden border-y-2 border-white px-2 py-8 transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-white before:transition-transform before:duration-700 before:ease-out-expo hover:text-ink hover:before:translate-y-0 focus-visible:text-ink focus-visible:before:translate-y-0 sm:px-6 sm:py-10"
    >
      <span className="flex min-w-0 flex-col gap-3">
        <span className="label transition-colors duration-500 group-hover:text-ink group-focus-visible:text-ink">{eyebrow}</span>
        <span className="display-section">{title}</span>
      </span>
      <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-current transition-transform duration-500 ease-out-expo group-hover:-rotate-45 sm:size-20">
        <ArrowRight size={26} />
      </span>
    </Link>
  );
}
