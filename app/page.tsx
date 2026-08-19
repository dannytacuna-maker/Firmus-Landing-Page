import { Capabilities } from "@/components/Capabilities";
import { Contact } from "@/components/Contact";
import { Corridor } from "@/components/Corridor";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Portfolio />
        <div
          id="firmus-accent-band"
          data-header-theme="dark"
          className="bg-[var(--portfolio-ink)]"
        >
          <Corridor />
          <Capabilities />
        </div>
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
