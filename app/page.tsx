import { About } from "@/components/About";
import { Apps } from "@/components/Apps";
import { Contact } from "@/components/Contact";
import { Explore } from "@/components/Explore";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { Ticker } from "@/components/Ticker";
import { Websites } from "@/components/Websites";

// Laid out like a printed portfolio: cover, table of contents, then one "page" per section.
// Websites and apps still come first; full details live on their own pages.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Explore />
      <Websites />
      <Apps />
      <About />
      <Skills />
      <Services />
      <Journey />
      <Contact />
      <Footer />
    </>
  );
}
