import { About } from "@/components/About";
import { Apps } from "@/components/Apps";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { Ticker } from "@/components/Ticker";
import { Websites } from "@/components/Websites";

// The homepage is kept short: websites and apps come first (each in its own section),
// details live on their own pages (/work, /skills, /services, /journey, /contact).
export default function HomePage() {
  return (
    <>
      <Hero />
      <Websites />
      <Apps />
      <Ticker />
      <About />
      <Skills />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
