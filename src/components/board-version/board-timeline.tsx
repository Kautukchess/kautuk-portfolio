"use client";

import { useEffect, useRef } from "react";

import { readingLine, timelineIndexAt } from "@/lib/reading-line";
import type { TimelineEntry } from "@/content/portfolio";

/** Career timeline for the board option: one numbered move per role; the knight walks the stops. */
export function BoardTimeline({ entries }: { entries: TimelineEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
    let queued = false;
    const update = () => {
      queued = false;
      const current = timelineIndexAt(list, readingLine());
      items.forEach((li, i) => {
        li.toggleAttribute("data-reached", i <= current);
        li.toggleAttribute("data-current", i === current);
      });
      list.toggleAttribute("data-started", current >= 0);
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    list.classList.add("is-live");
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      list.classList.remove("is-live");
    };
  }, []);

  return (
    <ol className="timeline" ref={ref}>
      {entries.map((e, i) => (
        <li key={e.org + e.when}>
          <p className="timeline-when">
            <span className="timeline-move">{i + 1}.</span> {e.when}
          </p>
          <span className="timeline-stop" aria-hidden="true" />
          <div className="timeline-body">
            <h3>
              {e.role} <span className="timeline-org">· {e.org}</span>
            </h3>
            <p>{e.detail}</p>
            <p className="timeline-tech">{e.tech}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
