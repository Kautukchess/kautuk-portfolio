"use client";

import { useRef } from "react";

import { useScrollProgress } from "@/hooks/use-scroll-progress";

type Metric = { label: string; before: string; after: string; share: number; note: string };

/** "6.1s" → { n: 6.1, unit: "s", places: 1 } */
function parse(v: string) {
  const m = v.match(/^(-?[\d.]+)(.*)$/);
  if (!m) return null;
  return { n: Number(m[1]), unit: m[2] ?? "", places: (m[1]!.split(".")[1] ?? "").length };
}

/** The bar's light share before the work: a sliver, so the move up reads clearly. */
const START_SHARE = 0.08;

/**
 * The engine bar for a case study. Scrolling the card up the screen plays the result: the
 * light share of the bar rises and the "after" figure counts down from the "before" one.
 * Without JavaScript, or with reduced motion, it simply shows the result.
 */
export function CaseEval({ metric, sample }: { metric: Metric; sample: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const valueRef = useRef<HTMLElement>(null);
  const from = parse(metric.before);
  const to = parse(metric.after);

  useScrollProgress(
    ref,
    (p) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleY(${START_SHARE + (metric.share - START_SHARE) * p})`;
      }
      if (valueRef.current && from && to) {
        valueRef.current.textContent = `${(from.n + (to.n - from.n) * p).toFixed(to.places)}${to.unit}`;
      }
    },
    { start: 0.95, end: 0.45 },
  );

  return (
    <div className={`case-eval${from && to ? "" : " case-eval-words"}`} ref={ref}>
      {/* The bar only where there are figures; a share drawn beside words would imply a
          number that isn't there. */}
      {from && to ? (
        <div
          className="eval-bar"
          role="img"
          aria-label={`${metric.label || "It"} went from ${metric.before} to ${metric.after}${sample ? " (sample figures)" : ""}`}
        >
          <span ref={barRef} style={{ transform: `scaleY(${metric.share})` }} />
        </div>
      ) : null}
      <dl>
        <div>
          <dt>{metric.label ? `${metric.label} before` : "Before"}</dt>
          <dd>{metric.before}</dd>
        </div>
        <div>
          <dt>{metric.label ? `${metric.label} after` : "After"}</dt>
          <dd className="case-metric-after" ref={valueRef}>
            {metric.after}
          </dd>
        </div>
        {sample ? <p className="case-note">{metric.note}</p> : null}
      </dl>
    </div>
  );
}
