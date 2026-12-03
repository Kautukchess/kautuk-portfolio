"use client";

import { useEffect, useRef } from "react";

import { Knight } from "@/components/board-version/knight";
import { readingLine, timelineIndexAt } from "@/lib/reading-line";

type Pose = { x: number; y: number; s: number };

const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const VERTICAL_MS = 620;
const SIDEWAYS_MS = 340;
/** The knight is smaller on a timeline stop than on a board square. */
const STOP_SCALE = 0.5;

const fmt = (p: Pose) => `translate(${p.x}px, ${p.y}px) scale(${p.s})`;

/**
 * One knight that travels the page-board. It starts on the hero's g1 square at hero size,
 * then makes an L-shaped move (down the ranks, then across the files) to the square of
 * whichever section crosses the reading line. Inside the About timeline it walks down the
 * rail, one stop per role. Quiet ranks have no square: the knight waits where it is.
 * The static knights in each square stay in the markup as the no-JavaScript and phone fallback.
 */
export function KnightTraveler() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const board = el?.parentElement;
    if (!el || !board) return;
    if (!matchMedia("(min-width: 761px)").matches) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ranks = Array.from(board.querySelectorAll<HTMLElement>(".rank"));
    let current = "top";
    let anim: Animation | null = null;
    let first = true;
    let queued = false;

    board.classList.add("has-traveler");

    /** Target keys: "top", a rank id, or "<rank id>:<timeline index>". */
    const pick = (): string | null => {
      const y = readingLine();
      const rank = ranks.find((r) => {
        const b = r.getBoundingClientRect();
        return b.top <= y && b.bottom > y;
      });
      if (!rank) return null;
      const list = rank.querySelector(".timeline");
      if (list) {
        const i = timelineIndexAt(list, y);
        if (i >= 0) return `${rank.id}:${i}`;
      }
      if (rank.id === "top" || rank.querySelector(".board-square")) return rank.id;
      return null; // quiet rank
    };

    const poseFor = (key: string): Pose | null => {
      const b = board.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (key === "top") {
        const hero = board.querySelector<HTMLElement>(".hero-piece .piece-hero");
        if (!hero) return null;
        const r = hero.getBoundingClientRect();
        return {
          x: r.left - b.left + r.width / 2 - w / 2,
          y: r.bottom - b.top - h,
          s: r.width / w,
        };
      }
      const [id, stop] = key.split(":");
      if (stop !== undefined) {
        const marker = board.querySelectorAll<HTMLElement>(`#${id} .timeline-stop`)[Number(stop)];
        if (!marker) return null;
        const r = marker.getBoundingClientRect();
        // transform-origin is the bottom centre, so only the unscaled box needs placing
        return {
          x: r.left - b.left + r.width / 2 - w / 2,
          y: r.bottom - b.top - 4 - h,
          s: STOP_SCALE,
        };
      }
      const sq = board.querySelector<HTMLElement>(`#${id} .board-square`);
      if (!sq) return null;
      const r = sq.getBoundingClientRect();
      return {
        x: r.left - b.left + r.width / 2 - w / 2,
        y: r.bottom - b.top - r.height * 0.06 - h,
        s: 1,
      };
    };

    const readPose = (): Pose => {
      const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      return { x: m.e, y: m.f, s: m.a };
    };

    const markCurrent = (key: string) => {
      const id = key.split(":")[0];
      ranks.forEach((r) => r.toggleAttribute("data-current", r.id === id));
    };

    const place = (key: string) => {
      const p = poseFor(key);
      if (p) el.style.transform = fmt(p);
    };

    const move = (key: string, instant: boolean) => {
      if (key === current && !instant) return;
      const leavingHero = current === "top" && key !== "top";

      // The first time the knight leaves g1, the traveller takes over from the static hero piece
      // at the exact same pose, so the swap is invisible.
      if (leavingHero && !board.classList.contains("is-traveling")) {
        place("top");
        board.classList.add("is-traveling");
      }

      const from = readPose(); // mid-move this is wherever the knight is now
      anim?.cancel();
      anim = null;

      const to = poseFor(key);
      if (!to) return;
      current = key;
      markCurrent(key);
      el.style.transform = fmt(to);

      if (instant || reduce.matches || !board.classList.contains("is-traveling")) return;

      const corner: Pose = { x: from.x, y: to.y, s: to.s };
      const sideways = Math.abs(to.x - from.x) > 1;
      const duration = sideways ? VERTICAL_MS + SIDEWAYS_MS : VERTICAL_MS;
      const frames: Keyframe[] = sideways
        ? [
            { transform: fmt(from), easing: EASE_IN_OUT },
            { transform: fmt(corner), offset: VERTICAL_MS / duration, easing: EASE_OUT },
            { transform: fmt(to) },
          ]
        : [{ transform: fmt(from), easing: EASE_IN_OUT }, { transform: fmt(to) }];

      anim = el.animate(frames, { duration });
      anim.onfinish = () => {
        anim = null;
      };
    };

    const update = () => {
      queued = false;
      const key = pick();
      // The first placement is instant, so a deep link like /work lands without a flight.
      if (key) move(key, first);
      else if (first) place(current);
      first = false;
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    // A frame later, so a route's scroll-to-section has already happened.
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });

    const ro = new ResizeObserver(() => {
      anim?.cancel();
      anim = null;
      place(current);
    });
    ro.observe(board);

    return () => {
      window.removeEventListener("scroll", schedule);
      ro.disconnect();
      anim?.cancel();
      board.classList.remove("has-traveler", "is-traveling");
      ranks.forEach((r) => r.removeAttribute("data-current"));
    };
  }, []);

  return (
    <div ref={ref} className="knight-traveler" aria-hidden="true">
      <Knight size="hero" />
    </div>
  );
}
