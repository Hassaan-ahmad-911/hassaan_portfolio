"use client";

import { AnimatePresence, animate, m, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/portfolio";
import { cn, easeOutExpo } from "@/lib/site";
import { ArrowDown, ArrowRight } from "./ui/Icons";
import { MagneticButton } from "./ui/MagneticButton";

/** Lines start once the PORTFOLIO title and the photo have appeared. */
const START = 1.05;

/** Small spaced-out label ("— HELLO, I'M", "( WHAT I DO )"). #9a9a9a is 6:1 on the hero's dark corners. */
const kicker = "text-[11px] font-semibold uppercase tracking-[0.3em] text-[#9a9a9a]";

const leftBlock: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: START } },
};
const line: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
};
const nameLine: Variants = { hidden: {}, show: {} };
const letter: Variants = {
  hidden: { y: "112%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 0.85, ease: easeOutExpo, delay: i * 0.035 } }),
};

/** Words the greeting cycles through; the first is repeated at the end so the loop is seamless. */
const GREETINGS = ["Hello", "Hi there", "Assalam-o-Alaikum", "Hello"];

/** One word of the name; its letters rise from below. `outline` = hollow letters that fill on hover. */
function NameWord({ word, offset, outline }: { word: string; offset: number; outline?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block overflow-hidden pb-[0.04em] pt-[0.1em]",
        outline && "text-transparent transition-colors duration-500 ease-out-expo [-webkit-text-stroke:1.5px_#fff] group-hover/name:text-white",
      )}
    >
      {[...word].map((ch, i) => (
        <m.span key={i} custom={offset + i} variants={letter} className="inline-block">
          {ch}
        </m.span>
      ))}
    </span>
  );
}

/** "I build ___": the word slides up and swaps every 2.5 seconds. */
function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setI((v) => (v + 1) % words.length), 2500);
    return () => window.clearInterval(t);
  }, [words.length]);

  return (
    <span aria-hidden="true" className="relative inline-flex h-[1.3em] overflow-hidden align-bottom leading-[1.3em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
          className="block whitespace-nowrap pr-1 font-serif text-[1.45em] italic text-white"
        >
          {words[i]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

/** Left corner: greeting, the name (solid + outline), "I build ___", one line, availability. */
export function HeroLeft() {
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  const words = profile.buildWords;

  return (
    <m.div variants={leftBlock} initial="hidden" animate="show" className="flex max-w-sm flex-col gap-5 self-end">
      <m.p variants={line} className={cn(kicker, "flex items-center gap-3")}>
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-white" />
        <span className="sr-only">Hello, I&apos;m</span>
        <span aria-hidden="true" className="block h-[1.5em] overflow-hidden leading-[1.5em]">
          <span className="greet-cycle block">
            {GREETINGS.map((g, i) => (
              <span key={i} className="block h-[1.5em] whitespace-nowrap">
                {g}, I&apos;m
              </span>
            ))}
          </span>
        </span>
      </m.p>

      <m.p
        variants={nameLine}
        className="group/name -my-1 font-display text-[clamp(44px,5vw,76px)] uppercase leading-[0.9] tracking-[0.005em] text-white"
      >
        <span className="sr-only">{profile.name}</span>
        <NameWord word={first} offset={0} />
        {last && <NameWord word={last} offset={first.length} outline />}
      </m.p>

      <m.p variants={line} className="text-base font-medium text-muted">
        <span className="sr-only">I build {words.join(", ")}.</span>
        <span aria-hidden="true">I build </span>
        <RotatingWord words={words} />
      </m.p>

      <m.p variants={line} className="text-[15px] leading-relaxed text-muted">
        {profile.heroLine}
      </m.p>

      {profile.available && (
        <m.p
          variants={line}
          className="inline-flex items-center gap-3 self-start rounded-full border border-[#3a3a3a] bg-white/[0.04] px-4 py-2.5 backdrop-blur-md"
        >
          <span aria-hidden="true" className="relative flex size-2 shrink-0">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#dff7e8] opacity-70" />
            <span className="relative size-2 rounded-full bg-[#dff7e8]" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg sm:text-[11px]">
            {profile.availabilityLabel} · {profile.openTo}
          </span>
        </m.p>
      )}
    </m.div>
  );
}

/** Bio with the key phrases in bold white; a thin underline draws under each, left to right. */
function Highlighted({ text, phrases, delay }: { text: string; phrases: string[]; delay: number }) {
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`));
  let n = 0;
  const out: ReactNode[] = parts.map((part, i) => {
    if (!phrases.includes(part)) return part;
    const k = n++;
    return (
      <m.strong
        key={i}
        className="bg-[linear-gradient(#fff,#fff)] bg-no-repeat pb-px font-bold text-white [background-position:0_100%] [box-decoration-break:clone]"
        initial={{ backgroundSize: "0% 1px" }}
        animate={{ backgroundSize: "100% 1px" }}
        transition={{ duration: 0.9, ease: easeOutExpo, delay: delay + k * 0.2 }}
      >
        {part}
      </m.strong>
    );
  });
  return <>{out}</>;
}

/** A number that counts up from zero once (shows the final value straight away with reduced motion). */
function CountUp({ value, decimals, delay }: { value: number; decimals: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;
    node.textContent = (0).toFixed(decimals);
    const controls = animate(0, value, {
      duration: 1.6,
      delay,
      ease: easeOutExpo,
      onUpdate: (v) => {
        node.textContent = v.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [value, decimals, delay, reduce]);
  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

/** Right corner: "( WHAT I DO )", the bio with highlights, the stats, the buttons. Slides in from the right. */
export function HeroRight() {
  const delay = START + 0.3;
  return (
    <m.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: easeOutExpo, delay }}
      className="flex max-w-sm flex-col gap-5 self-end sm:justify-self-end xl:col-start-3"
    >
      <p className={kicker}>( What I do )</p>
      <p className="text-[15px] leading-[1.7] text-subtle">
        <Highlighted text={profile.bio} phrases={profile.bioHighlights} delay={delay + 0.6} />
      </p>

      <dl className="grid" style={{ gridTemplateColumns: `repeat(${profile.heroStats.length}, minmax(0, 1fr))` }}>
        {profile.heroStats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end gap-1.5 border-l border-white/20 px-3 first:border-l-0 first:pl-0 sm:px-4">
            <dt className="text-[10px] font-semibold uppercase leading-snug tracking-[0.1em] text-subtle">{s.label}</dt>
            <dd className="font-display text-[30px] leading-none text-white">
              <CountUp value={s.value} decimals={s.decimals} delay={delay + 0.4} />
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>

      {/* Right padding on desktop keeps the buttons clear of the floating WhatsApp button */}
      <div className="flex flex-wrap gap-3 xl:pr-16">
        <MagneticButton href="#websites">
          View work
          <ArrowDown size={16} className="transition-[translate] duration-500 ease-out-expo group-hover:translate-y-0.5" />
        </MagneticButton>
        <MagneticButton href="#contact" variant="ghost">
          Contact
          <ArrowRight size={16} className="transition-[translate] duration-500 ease-out-expo group-hover:translate-x-1" />
        </MagneticButton>
      </div>
    </m.div>
  );
}
