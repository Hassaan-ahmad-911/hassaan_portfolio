import { contact, profile } from "@/data/portfolio";
import { GiantTitle } from "./ui/GiantTitle";
import { ArrowUp } from "./ui/Icons";
import { buttonClasses } from "./ui/button-styles";

/** The back cover: a giant "THANK YOU", then the small print. */
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-poster [--vy:85%]">
      <div className="mx-auto max-w-[1600px] px-4 pt-16 sm:px-8 md:pt-24">
        <GiantTitle as="p" text="Thank you" className="text-white" />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 py-8">
          <div className="flex flex-col gap-1">
            <p className="label text-fg">
              © {new Date().getFullYear()} {profile.name}
            </p>
            <p className="text-xs font-medium text-subtle">
              {profile.role}
              {contact.email && (
                <>
                  {" · "}
                  <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:text-white hover:underline">
                    {contact.email}
                  </a>
                </>
              )}
            </p>
          </div>
          <a href="#top" className={buttonClasses("ghost", "min-h-11 px-5")}>
            Back to top
            <ArrowUp size={14} className="transition-[translate] duration-500 ease-out-expo group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
