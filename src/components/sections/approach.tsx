"use client";

import { useEffect, useRef, useState } from "react";

import { DecisionPath } from "@/components/ui/decision-path";
import { Section } from "@/components/ui/section";
import { readingLine } from "@/lib/reading-line";

const STEPS = [
  {
    phase: "Opening",
    title: "Plan before building",
    text: "Start with what users need, what the system must support, and how success will be measured. Surface risks before they turn into expensive surprises.",
  },
  {
    phase: "Middlegame",
    title: "Make trade-offs explicit",
    text: "Compare the options that fit the problem. Say why one path wins, what it costs, and how the accepted downside will be handled.",
  },
  {
    phase: "Endgame",
    title: "Finish cleanly",
    text: "Check the failure paths that matter and leave a clear handoff. The result should be easy to understand as well as easy to use.",
  },
];

/**
 * The three working habits beside the decision map. As each habit scrolls up to the middle
 * of the screen it becomes the current one, and the map (held in view beside them) lights
 * the part of the path that habit covers.
 */
export function Approach() {
  const listRef = useRef<HTMLOListElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = readingLine();
      let reached = 0;
      items.forEach((li, i) => {
        if (li.getBoundingClientRect().top <= line) reached = i + 1;
      });
      // Once the last habit has scrolled past, the whole path stays lit.
      const pastEnd = list.getBoundingClientRect().bottom < line;
      setStage(pastEnd ? 0 : reached);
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

  return (
    <Section
      id="approach"
      title="How I work"
      intro="I play chess, and the habits carry over to code: read the position, weigh the options, then finish cleanly."
    >
      <div className="approach">
        <ol className="principles" ref={listRef}>
          {STEPS.map((s, i) => (
            <li key={s.phase} data-on={stage === i + 1 || undefined}>
              <span className="principle-num">
                0{i + 1} · {s.phase}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="approach-map">
          <DecisionPath compact stage={stage} />
        </div>
      </div>
    </Section>
  );
}
