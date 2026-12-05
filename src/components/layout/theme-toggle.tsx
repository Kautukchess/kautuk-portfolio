"use client";

import { useEffect, useState } from "react";

import { setDarkMode, THEME_EVENT } from "@/lib/theme";

/** The pawn outline (same shape as the timeline pawn), as one path: head, body, base. */
const PAWN =
  "M12 3.5a3.2 3.2 0 0 1 2.1 5.6c1.3.6 2.1 1.6 2.1 2.9h-2.3c.5 2 1.5 3.8 3 5.3H7.1c1.5-1.5 2.5-3.3 3-5.3H7.8c0-1.3.8-2.3 2.1-2.9A3.2 3.2 0 0 1 12 3.5zM6 18.3h12v2.2H6z";

/** Light or dark mode, picked as the white or black pawn. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains("dark"));
    sync();
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  const choose = (next: boolean) => setDarkMode(next);

  return (
    <div className="theme-toggle" role="group" aria-label="Colour mode">
      {/* The selected side. It follows the page's dark class, and slides inside the theme
          switch's view transition (site.css, "Theme switch"). */}
      <span className="theme-toggle-marker" aria-hidden="true" />
      <button type="button" aria-pressed={!dark} title="Light mode" onClick={() => choose(false)}>
        {/* white pawn: light mode */}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={PAWN}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span className="sr-only">Light mode</span>
      </button>
      <button type="button" aria-pressed={dark} title="Dark mode" onClick={() => choose(true)}>
        {/* black pawn: dark mode */}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={PAWN} fill="currentColor" />
        </svg>
        <span className="sr-only">Dark mode</span>
      </button>
    </div>
  );
}
