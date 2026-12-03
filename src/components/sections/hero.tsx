"use client";

import { useRef } from "react";

import { Arrow } from "@/components/ui/arrow";
import { CodeCard } from "@/components/ui/code-card";
import { facts } from "@/content/portfolio";
import { useHeroPointer } from "@/hooks/use-hero-pointer";

/** Five ranks of eight squares, coloured like a chessboard (a1 is dark). */
const BOARD_CELLS = Array.from({ length: 40 }, (_, i) => (Math.floor(i / 8) + (i % 8)) % 2 === 1);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useHeroPointer(ref);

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
            <a className="door" href="#services">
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
        <ul className="facts">
          {facts.map((f) => (
            <li key={f.label}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
