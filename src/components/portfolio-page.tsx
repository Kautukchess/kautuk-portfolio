"use client";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Approach } from "@/components/sections/approach";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { useCaseStack } from "@/hooks/use-case-stack";
import { useSectionReveal } from "@/hooks/use-section-reveal";

/** The whole portfolio on one page, at `/`; the header links jump to each section's anchor. */
export function PortfolioPage() {
  useSectionReveal();
  useCaseStack();

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Experience />
        <Skills />
        <Approach />
        <Work />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
