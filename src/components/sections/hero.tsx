"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { Arrow } from "@/components/ui/arrow";
import { CodeCard } from "@/components/ui/code-card";
import { facts } from "@/content/portfolio";
import { useHeroPointer } from "@/hooks/use-hero-pointer";

/** Five ranks of eight squares, coloured like a chessboard (a1 is dark). */
const BOARD_CELLS = Array.from({ length: 40 }, (_, i) => (Math.floor(i / 8) + (i % 8)) % 2 === 1);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useHeroPointer(ref);
  const factsRef = useRef<HTMLUListElement>(null);

  // Each number counts up in CSS. One on screen at load counts straight away; one below the
  // fold waits, off screen, and counts once it is fully in view (a phone's second row can come
  // into view later than the first).
  useEffect(() => {
    const items = Array.from(factsRef.current?.children ?? []) as HTMLElement[];
    if (!items.length || !("IntersectionObserver" in window)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const li = e.target.closest("li");
          li?.removeAttribute("data-wait");
          li?.setAttribute("data-go", "");
          io.unobserve(e.target);
        }
      },
      { threshold: 1 },
    );
    for (const li of items) {
      const num = li.querySelector(".fact-count");
      if (!num || num.getBoundingClientRect().bottom <= innerHeight) continue; // already in view
      li.setAttribute("data-wait", "");
      io.observe(num);
    }
    return () => io.disconnect();
  }, []);

  return (
    <section id="top" className="hero" aria-labelledby="top-title" ref={ref}>
      <div className="hero-board" aria-hidden="true">
        {BOARD_CELLS.map((dark, i) => (
          <span key={i} className={dark ? "sq-dark" : undefined} />
        ))}
      </div>
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="badge">
            <span className="badge-dot" aria-hidden="true" />
            SDE-2 · Web @ SaaS Labs · Bengaluru
          </p>
          <h1 id="top-title">
            Hi, I’m <em>Kautuk.</em>
          </h1>
          <p className="hero-promise">I think a few moves ahead.</p>
          <p className="hero-lede">
            Web developer building fast, search-friendly websites and online stores.
          </p>
          {/* Two doors: one for recruiters, one for clients */}
          <div className="doors">
            <a className="door" href="#about">
              <small>Hiring an engineer</small>
              <span>
                See my experience <Arrow />
              </span>
            </a>
            <a className="door" href="#work">
              <small>Need a site or store</small>
              <span>
                See what I build <Arrow />
              </span>
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <CodeCard />
        </div>
      </div>
      <div className="container">
        <ul className="facts" ref={factsRef}>
          {facts.map((f) => {
            const m = f.value.match(/^(\d+)(.*)$/);
            return (
              <li key={f.label}>
                <strong>
                  {m ? (
                    <>
                      <span className="sr-only">{f.value}</span>
                      {/* The digits are a CSS counter (site.css, "Stats count up"); any
                          suffix such as "+" stays as text. */}
                      <span
                        className="fact-count"
                        aria-hidden="true"
                        style={{ "--to": Number(m[1]) } as CSSProperties}
                      >
                        {m[2]}
                      </span>
                    </>
                  ) : (
                    f.value
                  )}
                </strong>
                <span>{f.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
