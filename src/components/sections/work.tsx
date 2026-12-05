import type { CSSProperties } from "react";

import { CaseEval } from "@/components/ui/case-eval";
import { Section } from "@/components/ui/section";
import { caseStudies } from "@/content/portfolio";

/** Case studies told as games: Opening (problem), Middlegame (moves), Endgame (result). */
export function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Each project told like a game: the problem, the move I chose (!!), and the result."
    >
      {caseStudies.map((c, n) => (
        <article
          className="case"
          key={c.title}
          aria-labelledby={`case-${n}`}
          style={{ "--i": n } as CSSProperties}
        >
          <div className="case-head">
            {/* Drifts slower than the page as the card scrolls by (site.css, "Case parallax"). */}
            <span className="case-num" aria-hidden="true">
              {String(n + 1).padStart(2, "0")}
            </span>
            <p className="case-meta">
              {c.sample ? <span className="sample-tag">Sample</span> : null}
              {c.client} · {c.stack}
            </p>
            <h3 id={`case-${n}`}>{c.title}</h3>
          </div>
          <div className={`case-play${c.metric ? "" : " case-play-plain"}`}>
            <ol className="case-phases">
              <li>
                <h4>
                  <span>Opening</span> Problem
                </h4>
                <p>{c.problem}</p>
              </li>
              <li>
                <h4>
                  <span>Middlegame</span> What I did
                </h4>
                <p className="case-move">
                  <b aria-hidden="true">!!</b>
                  <span className="sr-only">Best move: </span>
                  <span>{c.chosen}</span>
                </p>
                {c.ruledOut ? (
                  <p className="case-move case-move-dubious">
                    <b aria-hidden="true">?!</b>
                    <span className="sr-only">Ruled out: </span>
                    <span>{c.ruledOut}</span>
                  </p>
                ) : null}
              </li>
              <li>
                <h4>
                  <span>Endgame</span> Result
                </h4>
                <p>{c.result}</p>
              </li>
            </ol>
            {c.metric ? <CaseEval metric={c.metric} sample={!!c.sample} /> : null}
          </div>
          {/* The live sites get the card's full width: for a client they are the proof. */}
          {c.links?.length ? (
            <div className="case-sites">
              <h4 id={`case-${n}-sites`}>Live sites</h4>
              <ul aria-labelledby={`case-${n}-sites`}>
                {c.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer">
                      {l.label} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {l.note ? <span>{l.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </article>
      ))}
    </Section>
  );
}
