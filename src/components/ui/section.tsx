import type { ReactNode } from "react";

import type { SectionId } from "@/content/portfolio";

/** A page section: an anchor id, a heading with an optional intro, then its content. */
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
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {intro ? <p>{intro}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
