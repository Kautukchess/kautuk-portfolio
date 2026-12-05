"use client";

import { useEffect, useRef, useState } from "react";

import { Section } from "@/components/ui/section";
import { readingLine } from "@/lib/reading-line";

const STEPS = [
  {
    phase: "Opening",
    title: "Understand the problem first",
    text: "Before writing code I pin down who it is for, what must keep working, and the one number that proves it worked. Risks get named early, while they are still cheap.",
  },
  {
    phase: "Middlegame",
    title: "Choose with reasons",
    text: "I compare the routes that fit the problem, pick one, and write down why it wins, what it costs and what I am turning down.",
  },
  {
    phase: "Endgame",
    title: "Ship it, then prove it",
    text: "Small, reversible releases. My PR-review agent checks the change before people do, and the number from the opening says whether it worked.",
  },
];

/**
 * Chess piece line icons on a 24 grid, from Lucide (lucide.dev), ISC licence:
 * Copyright (c) Lucide Icons and Contributors. Each piece is a list of stroked paths.
 */
const PIECES = {
  pawn: [
    "M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z",
    "m14.5 10 1.5 8",
    "M7 10h10",
    "m8 18 1.5-8",
    "M8 6a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  ],
  knight: [
    "M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z",
    "M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456",
    "m15 5 1.425-1.425",
    "m17 8 1.53-1.53",
    "M9.713 12.185 7 18",
  ],
  king: [
    "M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z",
    "m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1",
    "M10 4h4",
    "M12 2v6.818",
  ],
};
const STOPS = [
  { piece: PIECES.pawn, label: "Context" },
  { piece: PIECES.knight, label: "Choice" },
  { piece: PIECES.king, label: "Ship" },
];

/** Where a stop sits below the top of its habit: level with the habit's title. */
const STOP_OFFSET = 52;

type Layout = { w: number; h: number; ys: number[] };

/**
 * Large screens with room for the whole section and motion allowed: the section holds in view
 * while the route draws, and lets go once it reaches Ship.
 */
const PIN_QUERY = "(min-width: 961px) and (prefers-reduced-motion: no-preference)";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * The three working habits beside a route that runs the full height of the list: a pawn,
 * a knight and a king, one level with each habit. Each piece lights as the line reaches it, and
 * at the knight the dotted ruled-out route is marked and crossed off (it is never drawn in).
 *
 * Pinned (see PIN_QUERY): once the heading has scrolled away, the steps and the route stick under
 * the header and the scroll they hold draws the line from pawn to king; then the page moves on. Otherwise the line's tip follows the reading
 * line as the habits scroll past, and under reduced motion the whole route stands drawn.
 */
export function Approach() {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [live, setLive] = useState(false);
  const [reached, setReached] = useState(0);
  const [pastEnd, setPastEnd] = useState(false);

  // Measure where each habit sits, so each piece lines up with its habit.
  useEffect(() => {
    const list = listRef.current;
    const map = mapRef.current;
    if (!list || !map) return;
    const measure = () => {
      const top = map.getBoundingClientRect().top;
      const ys = Array.from(list.children).map(
        (li) => li.getBoundingClientRect().top - top + STOP_OFFSET,
      );
      setLayout({ w: map.clientWidth, h: map.clientHeight, ys });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    ro.observe(map);
    return () => ro.disconnect();
  }, []);

  // Pin only where the steps and the route fit under the header (the heading scrolls away).
  useEffect(() => {
    const box = rootRef.current;
    if (!box) return;
    const mq = window.matchMedia(PIN_QUERY);
    const check = () => {
      const header =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
      setLive(mq.matches && box.offsetHeight + header + 48 <= window.innerHeight);
    };
    check();
    mq.addEventListener("change", check);
    window.addEventListener("resize", check);
    return () => {
      mq.removeEventListener("change", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    const map = mapRef.current;
    const head = root?.previousElementSibling as HTMLElement | null;
    const section = root?.closest("section");
    if (!layout || !root || !list || !map || !head || !section) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const [first = 0, , last = 0] = layout.ys;
    let frame = 0;

    const draw = (t: number, n: number, past: boolean) => {
      lineRef.current?.style.setProperty("stroke-dashoffset", String(1 - t));
      setReached(n);
      setPastEnd(past);
    };

    const update = () => {
      frame = 0;
      if (still.matches) return draw(1, STOPS.length, true);

      if (live) {
        // Progress through the scroll held while the steps are pinned, with a short pause at
        // each end. `lead` is where the steps sit below the section's top before they stick.
        const cs = getComputedStyle(section);
        const padTop = parseFloat(cs.paddingTop);
        const headSpace = head.offsetHeight + parseFloat(getComputedStyle(head).marginBottom);
        const lead = padTop + headSpace;
        const inner = section.clientHeight - padTop - parseFloat(cs.paddingBottom);
        const hold = inner - headSpace - root.offsetHeight;
        const stick = parseFloat(getComputedStyle(root).top) || 0;
        const p = hold > 0 ? (stick - (section.getBoundingClientRect().top + lead)) / hold : 0;
        const t = clamp((p - 0.04) / 0.84);
        const tip = first + t * (last - first);
        const n = p <= 0 ? 0 : layout.ys.filter((y) => y <= tip + 1).length;
        return draw(t, n, false);
      }

      // Unpinned: the line's tip sits on the reading line.
      const line = readingLine();
      const top = map.getBoundingClientRect().top;
      const past = list.getBoundingClientRect().bottom < line;
      const n = layout.ys.filter((y) => top + y <= line).length;
      draw(clamp((line - top - first) / (last - first)), past ? STOPS.length : n, past);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    still.addEventListener("change", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      still.removeEventListener("change", wake);
      cancelAnimationFrame(frame);
    };
  }, [layout, live]);

  // The habit in hand; none before the first or once all three have been read.
  const current = pastEnd ? 0 : reached;

  return (
    <Section
      id="approach"
      title="How I work"
      intro="I play chess, and the habits carry over to code: read the position, choose with reasons, then finish cleanly."
    >
      <div
        className={`approach${live ? " is-live" : ""}`}
        ref={rootRef}
        data-current={current || undefined}
      >
        <ol className="principles" ref={listRef}>
          {STEPS.map((s, i) => (
            <li key={s.phase} data-on={current === i + 1 || undefined}>
              <span className="principle-num">
                0{i + 1} · {s.phase}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="route-map" ref={mapRef} data-reached={reached}>
          {layout && <Route layout={layout} lineRef={lineRef} />}
        </div>
      </div>
    </Section>
  );
}

function Route({
  layout: { w, h, ys },
  lineRef,
}: {
  layout: Layout;
  lineRef: React.RefObject<SVGPathElement | null>;
}) {
  const [y1 = 0, y2 = 0, y3 = 0] = ys;
  // Narrow (tablets and phones): a bare rail of pieces, no labels and no branch.
  const narrow = w < 160;
  const cx = narrow ? w / 2 : Math.round(w * 0.3);
  const bx = cx + Math.min(150, Math.round(w * 0.36));
  const altEnd = Math.round(y2 + (y3 - y2) * 0.62);
  const main = `M${cx} ${y1}V${y3}`;
  const alt = `M${cx} ${y2}C${cx} ${y2 + 48} ${bx} ${y2 + 30} ${bx} ${y2 + 86}V${altEnd}`;

  return (
    <svg
      className="route-drawing"
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden="true"
    >
      <path className="route-guide" d={main} />
      {!narrow && <path className="route-guide route-guide-alt" d={alt} />}

      <path className="route-line" ref={lineRef} pathLength="1" d={main} />
      {!narrow && (
        <>
          <text className="route-mark" x={cx - 18} y={(y2 + y3) / 2} textAnchor="end">
            !!
          </text>
          <text className="route-mark route-mark-alt" x={bx + 18} y={y2 + 70}>
            ?!
          </text>
          <path
            className="route-cross"
            d={`M${bx - 6} ${altEnd - 6}l12 12M${bx + 6} ${altEnd - 6}l-12 12`}
          />
          <text className="route-label route-label-alt" x={bx + 18} y={altEnd + 5}>
            Ruled out
          </text>
        </>
      )}

      {STOPS.map((s, i) => (
        <g
          key={s.label}
          className="route-stop"
          data-stop={i + 1}
          transform={`translate(${cx} ${ys[i] ?? 0})`}
        >
          {i === 2 && <circle className="route-halo" r="18" />}
          <circle className="route-badge" r="18" />
          <g className="route-piece" transform="translate(-10.5 -10.5) scale(0.875)">
            {s.piece.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          {!narrow && (
            <text className="route-label" x="32" y="5">
              {s.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
