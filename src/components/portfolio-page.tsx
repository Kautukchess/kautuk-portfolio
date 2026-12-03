"use client";

import { useEffect } from "react";

import { PageLine } from "@/components/layout/page-line";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Approach } from "@/components/sections/approach";
import { Blog } from "@/components/sections/blog";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import type { SectionId } from "@/content/portfolio";
import { useSectionReveal } from "@/hooks/use-section-reveal";

/**
 * The whole portfolio on one page. Each route (/about, /work, ...) renders this same page
 * with `focus` set, so every section has its own URL and metadata but one scroll.
 */
export function PortfolioPage({ focus }: { focus?: SectionId }) {
  useSectionReveal();

  useEffect(() => {
    if (!focus) return;
    document.getElementById(focus)?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [focus]);

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <PageLine />
        <Hero />
        <Experience />
        <Skills />
        <Approach />
        <Work />
        <Services />
        <Blog />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
