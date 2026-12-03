"use client";

import { useEffect, useRef, useState } from "react";

import { readingLine } from "@/lib/reading-line";

/*
 * A line of moves down the left margin of the page, outside the content so it never crosses
 * text. Each section gets a dot on the line (the chosen move) and, where the margin has room,
 * a short dashed branch curving away to a hollow dot (the move weighed and ruled out).
 * Scrolling draws the line down to the reading line. Decorative: hidden from assistive tech.
 */

/** The page's content edges, as in styles.css (.container and main::before). */
const PAGE_MAX = 1200;
const padFor = (vw: number) => Math.min(48, Math.max(20, vw * 0.04));
/** Below this margin there is no room for the ruled-out branches. */
const BRANCH_ROOM = 72;

type Stop = { y: number };
type Layout = { h: number; x: number; branch: boolean; stops: Stop[] };

function measure(main: HTMLElement): Layout {
  const vw = main.clientWidth;
  const margin = Math.max(padFor(vw), (vw - PAGE_MAX) / 2);
  const branch = margin >= BRANCH_ROOM;
  // Halfway into the margin, or 40px off the content when the margin is wide.
  const x = Math.round(branch ? margin - Math.min(40, margin / 2) : margin / 2);
  const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section"));
  // A dot level with each section's heading (the section's top padding is empty space).
  const stops = sections.slice(1).map((s) => ({ y: s.offsetTop + 24 }));
  return { h: main.offsetHeight, x, branch, stops };
}

export function PageLine() {
  const ref = useRef<HTMLDivElement>(null);
  const drawnRef = useRef<SVGPathElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);

  // Measure the sections, and again whenever the page reflows.
  useEffect(() => {
    const main = ref.current?.parentElement;
    if (!main) return;
    const ro = new ResizeObserver(() => setLayout(measure(main)));
    ro.observe(main);
    return () => ro.disconnect();
  }, []);

  // Draw down to the reading line as the page scrolls.
  useEffect(() => {
    const el = ref.current;
    const drawn = drawnRef.current;
    if (!el || !drawn || !layout) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from(el.querySelectorAll<SVGCircleElement>(".page-line-dot"));
    let frame = 0;
    let shown = -1; // drawn length now; eases toward the scroll target

    const target = () => {
      const top = el.getBoundingClientRect().top;
      return reduce ? layout.h : Math.min(layout.h, Math.max(0, readingLine() - top));
    };
    const draw = (y: number) => {
      drawn.setAttribute("d", `M${layout.x} 0V${y}`);
      dots.forEach((d, i) => d.toggleAttribute("data-on", layout.stops[i]!.y <= y + 0.5));
    };
    // Each frame closes a share of the gap, so a fast flick of the wheel glides rather than jumps.
    const tick = () => {
      const goal = target();
      shown += (goal - shown) * 0.12;
      if (Math.abs(goal - shown) < 0.5) shown = goal;
      draw(shown);
      frame = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    shown = target(); // no animation on first paint
    draw(shown);
    if (reduce) return;
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, [layout]);

  return (
    <div className="page-line" ref={ref} aria-hidden="true">
      {layout ? (
        <svg width="100%" height={layout.h}>
          <path className="page-line-base" d={`M${layout.x} 0V${layout.h}`} />
          <path className="page-line-chosen" ref={drawnRef} d={`M${layout.x} 0V0`} />
          {layout.stops.map(({ y }) => (
            <g key={y}>
              {layout.branch ? (
                <>
                  <path
                    className="page-line-ruled"
                    d={`M${layout.x} ${y}C${layout.x} ${y + 24} ${layout.x - 28} ${y + 20} ${layout.x - 28} ${y + 48}`}
                  />
                  <circle className="page-line-stop" cx={layout.x - 28} cy={y + 52} r="3" />
                </>
              ) : null}
              <circle className="page-line-dot" cx={layout.x} cy={y} r="4.5" />
            </g>
          ))}
        </svg>
      ) : null}
    </div>
  );
}
