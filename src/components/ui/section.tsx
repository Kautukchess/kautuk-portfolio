import type { ReactNode } from "react";

import { sections, type SectionId } from "@/content/portfolio";

/**
 * A page section: an anchor id, a heading with an optional intro, then its content. Its label
 * (a chess move and a short name, see `sections`) runs up the page's left line beside the
 * heading. It is decoration, so screen readers hear the heading alone.
 */
export function Section({
  id,
  title,
  intro,
  className = "",
  children,
}: {
  id: SectionId;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const label = sections.find((s) => s.id === id)?.label;

  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <h2 id={`${id}-title`}>
            {label ? (
              <span className="section-label" aria-hidden="true">
                {label}
              </span>
            ) : null}
            {title}
          </h2>
          {intro ? <p>{intro}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
