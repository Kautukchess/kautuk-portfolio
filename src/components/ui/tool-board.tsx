"use client";

import { useRef } from "react";

import { TOOL_LOGOS, type ToolLogo } from "@/components/ui/tool-logos";
import type { Tool } from "@/content/portfolio";
import { usePointerLight } from "@/hooks/use-pointer-light";

/** Line icons for practices that have no logo, on the same 24 × 24 grid. */
const LINE_ICONS: Record<string, React.ReactNode> = {
  speed: (
    <>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="M12 17l4.5-5.5" />
    </>
  ),
  seo: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5 5" />
    </>
  ),
  a11y: (
    <>
      <circle cx="12" cy="4.6" r="1.6" />
      <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5l-3.5 6M12 14.5l3.5 6" />
    </>
  ),
  ai: (
    <>
      <path d="M11 3.5l1.8 5.2L18 10.5l-5.2 1.8L11 17.5l-1.8-5.2L4 10.5l5.2-1.8z" />
      <path d="M18.5 15.5v5M16 18h5" />
    </>
  ),
};

function ToolIcon({ icon }: { icon: string }) {
  if (icon in TOOL_LOGOS) {
    return (
      <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={TOOL_LOGOS[icon as ToolLogo]} fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      className="tool-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {LINE_ICONS[icon]}
    </svg>
  );
}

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
          </ul>
        </section>
      ))}
    </div>
  );
}
