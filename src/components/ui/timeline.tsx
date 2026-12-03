"use client";

import { useEffect, useRef } from "react";

import { readingLine } from "@/lib/reading-line";
import type { TimelineEntry } from "@/content/portfolio";

/** A flat pawn for the timeline token, drawn on a 24 × 24 grid. */
function Pawn() {
  return (
    <svg className="timeline-pawn" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5a3.2 3.2 0 0 1 2.1 5.6c1.3.6 2.1 1.6 2.1 2.9h-2.3c.5 2 1.5 3.8 3 5.3H7.1c1.5-1.5 2.5-3.3 3-5.3H7.8c0-1.3.8-2.3 2.1-2.9A3.2 3.2 0 0 1 12 3.5z" />
      <path d="M6 18.3h12v2.2H6z" />
    </svg>
  );
}

/**
 * Experience as a vertical line, oldest role first. A pawn travels down the line with the
 * scroll, following the middle of the screen continuously, and the line fills behind it.
 * Roles ahead of it wait, dimmed. Past the last role the line fades out: the game goes on.
 * Without JavaScript every role is shown in full and nothing moves.
 */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const pieceRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = ref.current;
    const piece = pieceRef.current;
    const fill = fillRef.current;
    const wrap = list?.parentElement;
    if (!list || !piece || !fill || !wrap) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
    const dots = items.map((li) => li.querySelector<HTMLElement>(".timeline-dot")!);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stops: number[] = []; // dot centres, px from the top of the wrap
    let shown = -1;
    let frame = 0;

    // Layout offsets (not getBoundingClientRect), so the reveal's translate doesn't skew them.
    const measure = () => {
      stops = dots.map((d) => {
        let y = d.offsetHeight / 2;
        for (let n: HTMLElement | null = d; n && n !== wrap; n = n.offsetParent as HTMLElement) {
          y += n.offsetTop;
        }
        return y;
      });
      fill.style.top = `${stops[0]}px`;
      fill.style.height = `${stops[stops.length - 1]! - stops[0]!}px`;
    };
    const target = () => {
      const y = readingLine() - wrap.getBoundingClientRect().top;
      return Math.min(stops[stops.length - 1]!, Math.max(stops[0]!, y));
    };
    const draw = (y: number) => {
      const first = stops[0]!;
      const last = stops[stops.length - 1]!;
      piece.style.transform = `translateY(${y}px)`;
      fill.style.transform = `scaleY(${(y - first) / (last - first || 1)})`;
      let current = -1;
      stops.forEach((s, i) => {
        if (s <= y + 1) current = i;
      });
      items.forEach((li, i) => {
        li.toggleAttribute("data-reached", i <= current);
        li.toggleAttribute("data-current", i === current);
      });
    };
    // Each frame closes a share of the gap, so the piece glides after a fast scroll.
    const tick = () => {
      const goal = target();
      shown += (goal - shown) * 0.14;
      if (Math.abs(goal - shown) < 0.4) shown = goal;
      draw(shown);
      frame = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (reduce) {
        shown = target();
        draw(shown);
      } else if (!frame) frame = requestAnimationFrame(tick);
    };
    const relayout = () => {
      measure();
      shown = target();
      draw(shown);
    };

    list.classList.add("is-live");
    relayout();
    const ro = new ResizeObserver(relayout);
    ro.observe(list);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
      list.classList.remove("is-live");
    };
  }, []);

  return (
    <div className="timeline-wrap">
      <span className="timeline-fill" ref={fillRef} aria-hidden="true" />
      <span className="timeline-piece" ref={pieceRef} aria-hidden="true">
        <Pawn />
      </span>
      <ol className="timeline" ref={ref}>
        {entries.map((e) => (
          <li key={e.org + e.when}>
            <span className="timeline-dot" aria-hidden="true" />
            <p className="timeline-when">{e.when}</p>
            <div className="timeline-body">
              <h3>
                {e.role}{" "}
                <span className="timeline-org">
                  · {e.org}, {e.place}
                </span>
              </h3>
              <p>{e.detail}</p>
              <ul className="timeline-highlights">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="timeline-tech">
                {e.tech.split(" · ").map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
