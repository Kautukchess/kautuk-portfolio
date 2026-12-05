import type { CSSProperties } from "react";

type Token = [text: string, kind?: "c" | "k" | "s"];

/** The profile written as code, one array of tokens per line. */
const LINES: Token[][] = [
  [["// the short version", "c"]],
  [["const", "k"], [" kautuk = {"]],
  [["  role: "], ['"SDE-2 · Web"', "s"], [","]],
  [["  company: "], ['"SaaS Labs"', "s"], [","]],
  [["  location: "], ['"Bengaluru, India"', "s"], [","]],
  [
    ["  stack: ["],
    ['"Next.js"', "s"],
    [", "],
    ['"React"', "s"],
    [", "],
    ['"WordPress"', "s"],
    [","],
  ],
  [["          "], ['"Shopify"', "s"], [", "], ['"BigCommerce"', "s"], ["],"]],
  [["  focus: ["], ['"page speed"', "s"], [", "], ['"SEO"', "s"], [", "], ['"a11y"', "s"], ["],"]],
  [["  openTo: "], ['"roles and projects"', "s"], [","]],
  [["};"]],
];

/**
 * An editor-style card in the hero. On load the window zooms out of a point at the bottom, the
 * way a Mac window opens from the Dock (site.css, "Code card opens"). The card tilts toward the
 * pointer (hero-pointer.ts); the opening runs on a wrapper, so the two transforms never fight.
 */
export function CodeCard() {
  return (
    <div className="code-open">
      <figure className="code-card" aria-label="Profile summary written as code">
        <div className="code-card-bar" aria-hidden="true">
          <i className="tl-close" />
          <i className="tl-min" />
          <i className="tl-max" />
          <span>kautuk.ts</span>
        </div>
        {/* Focusable so keyboard users can scroll it sideways on narrow screens. */}
        <pre tabIndex={0}>
          <code>
            {LINES.map((line, n) => (
              <span key={n} className="code-line" style={{ "--n": n } as CSSProperties}>
                {line.map(([text, kind], i) =>
                  kind ? (
                    <span key={i} className={kind}>
                      {text}
                    </span>
                  ) : (
                    text
                  ),
                )}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
      </figure>
    </div>
  );
}
