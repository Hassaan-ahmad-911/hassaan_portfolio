import Link from "next/link";
import { ArrowDown, ArrowRight } from "./ui/Icons";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

/** The homepage's table of contents: each pill smooth-scrolls to its section. */
const contents = [
  { label: "Websites", href: "#websites" },
  { label: "Mobile apps", href: "#apps" },
  { label: "Introduction", href: "#about" },
  { label: "Skillset", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const pill =
  "group relative isolate flex min-h-16 items-center justify-between gap-3 overflow-hidden rounded-full border-2 px-5 transition-colors duration-500 ease-out-expo before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:rounded-[inherit] before:bg-white before:transition-transform before:duration-500 before:ease-out-expo hover:text-ink hover:before:translate-y-0 focus-visible:text-ink focus-visible:before:translate-y-0 sm:px-6";

export function Explore() {
  return (
    <Section
      id="explore"
      title="Explore"
      label="Table of contents"
      labelRight={`${String(contents.length).padStart(2, "0")} sections`}
      intro="A quick map of this portfolio — jump straight to any part."
      light={["50%", "30%"]}
    >
      <nav aria-labelledby="explore-h">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {contents.map((item, i) => (
            <Reveal as="li" key={item.href} delay={i * 0.05} y={20}>
              <a href={item.href} className={`${pill} border-white text-white`}>
                <span className="flex min-w-0 items-baseline gap-2.5">
                  <span className="text-[10px] font-bold tracking-[0.08em] opacity-70">0{i + 1}</span>
                  <span className="truncate text-[11px] font-bold uppercase tracking-[0.06em] sm:text-sm">{item.label}</span>
                </span>
                <ArrowDown size={16} className="hidden shrink-0 transition-[translate] duration-500 ease-out-expo group-hover:translate-y-0.5 sm:block" />
              </a>
            </Reveal>
          ))}
          <Reveal as="li" delay={contents.length * 0.05} y={20}>
            <Link href="/work" className={`${pill} border-white/45 text-fg hover:border-white`}>
              <span className="truncate text-[11px] font-bold uppercase tracking-[0.06em] sm:text-sm">All work</span>
              <ArrowRight size={16} className="hidden shrink-0 transition-[translate] duration-500 ease-out-expo group-hover:translate-x-1 sm:block" />
            </Link>
          </Reveal>
        </ul>
      </nav>
    </Section>
  );
}
