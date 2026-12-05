"use client";

import { useRef } from "react";

import { TOOL_LOGOS, type ToolLogo } from "@/components/ui/tool-logos";
import type { Tool } from "@/content/portfolio";
import { usePointerLight } from "@/hooks/use-pointer-light";

function ToolIcon({ icon }: { icon: string }) {
  if (!(icon in TOOL_LOGOS)) return null;
  return (
    <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={TOOL_LOGOS[icon as ToolLogo]} fill="currentColor" />
    </svg>
  );
}

/** Squares in a rank on wide screens: the six columns right of the label. */
const RANK = 6;

/**
 * The stack as a board: one rank per group, each tool on its own square, squares alternating
 * light and dark. On wide screens the squares sit exactly on the page's eight column lines.
 * When the section scrolls in, the squares are dealt onto the board in diagonals, the way a
 * position is set up; a soft light follows the mouse across them.
 */
export function ToolBoard({ groups }: { groups: { group: string; items: Tool[] }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  usePointerLight(ref);

  return (
    <div className="tool-board lit-area" ref={ref}>
      {groups.map((g, r) => (
        <section className="tool-rank" key={g.group} aria-label={g.group}>
          <h3 className="tool-group">{g.group}</h3>
          <ul className="tool-row">
            {g.items.map((t, c) => (
              <li
                key={t.name}
                className={(r + c) % 2 === 0 ? "tool-sq tool-sq-dark" : "tool-sq"}
                style={{ "--deal": r + c } as React.CSSProperties}
              >
                <ToolIcon icon={t.icon} />
                <strong>{t.name}</strong>
              </li>
            ))}
            {/* Empty squares finish the rank, so every row is a full stretch of board. */}
            {Array.from({ length: Math.max(0, RANK - g.items.length) }, (_, i) => {
              const c = g.items.length + i;
              return (
                <li
                  key={`empty-${c}`}
                  aria-hidden="true"
                  className={`tool-sq tool-sq-empty${(r + c) % 2 === 0 ? " tool-sq-dark" : ""}`}
                />
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
