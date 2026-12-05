"use client";

import { useEffect } from "react";

import { sections } from "@/content/portfolio";
import { readingLine } from "@/lib/reading-line";

/** Marks the nav link of the section being read as current. Renders nothing. */
export function SectionTracker() {
  useEffect(() => {
    let frame = 0;
    let current = "";

    const update = () => {
      frame = 0;
      const line = readingLine();
      let now = "";
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) now = s.id;
      });
      if (now !== current) {
        current = now;
        document.querySelectorAll<HTMLAnchorElement>(".site-nav a, .menu-panel a").forEach((a) => {
          if (a.getAttribute("href") === `#${now}`) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      }
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
