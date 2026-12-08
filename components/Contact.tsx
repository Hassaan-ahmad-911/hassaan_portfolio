import type { ComponentType, SVGProps } from "react";
import { contact, pages, profile } from "@/data/portfolio";
import { whatsappLink } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Briefcase, Download, Github, Linkedin, Mail, Whatsapp } from "./ui/Icons";
import { buttonClasses } from "./ui/button-styles";
import { PulseDot } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

type Social = { label: string; href: string; icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>; download?: boolean };

function Details() {
  const socials: Social[] = (
    [
      { label: "Email", href: contact.email ? `mailto:${contact.email}` : "", icon: Mail },
      {
        label: "WhatsApp",
        href: contact.whatsapp ? whatsappLink(contact.whatsapp, contact.whatsappMessage) : "",
        icon: Whatsapp,
      },
      { label: "GitHub", href: contact.github, icon: Github },
      { label: "LinkedIn", href: contact.linkedin, icon: Linkedin },
      { label: "Upwork", href: contact.upwork, icon: Briefcase },
      { label: "Download CV", href: contact.cv, icon: Download, download: true },
    ] satisfies Social[]
  ).filter((s) => s.href);

  return (
    <Reveal className="flex min-w-0 flex-[1_1_380px] flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="label inline-flex items-center gap-2.5 text-fg">
          {profile.available && <PulseDot />}
          {profile.replyTime}
        </p>
        {contact.email && (
          <a
            href={`mailto:${contact.email}`}
            className="self-start text-[clamp(1.05rem,1.5vw,1.4rem)] [overflow-wrap:anywhere] font-extrabold tracking-[-0.01em] text-white underline decoration-white/30 decoration-2 underline-offset-[6px] transition-colors hover:decoration-white"
          >
            {contact.email}
          </a>
        )}
        {contact.whatsapp && (
          <a
            href={`tel:${contact.whatsapp.replace(/\s/g, "")}`}
            className="self-start text-sm font-semibold tracking-wide text-muted hover:text-white"
          >
            {contact.whatsapp}
          </a>
        )}
      </div>

      {socials.length > 0 && (
        <ul className="grid grid-cols-2 gap-3">
          {socials.map(({ label, href, icon: Icon, download }) => {
            const external = !download && !href.startsWith("mailto:");
            return (
              <li key={label}>
                <a
                  href={href}
                  {...(download ? { download: "" } : external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={buttonClasses("solid", "w-full justify-start px-5")}
                >
                  <Icon size={16} />
                  {label}
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </Reveal>
  );
}

function Body() {
  return (
    <div className="flex flex-wrap gap-12 md:gap-16">
      <Details />
      <ContactForm />
    </div>
  );
}

/** `standalone`: rendered on its own page under a PageHeader, so the giant title is dropped. */
export function Contact({ standalone = false }: { standalone?: boolean }) {
  if (standalone) {
    return (
      <section aria-label="Contact details and form" className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 md:py-24">
        <Body />
      </section>
    );
  }
  return (
    <Section id="contact" title="Contact" label="Have a product in mind?" labelRight="Let's build it" intro={pages.contact.intro} light={["50%", "25%"]}>
      <Body />
    </Section>
  );
}
