"use client";

import { useEffect, useState, type FormEvent } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { BoardTimeline } from "@/components/board-version/board-timeline";
import { Knight } from "@/components/board-version/knight";
import { KnightTraveler } from "@/components/board-version/knight-traveler";
import { Rank } from "@/components/board-version/rank";
import { DecisionPath } from "@/components/ui/decision-path";
import { blogPosts, caseStudies, profile, stack, timeline } from "@/content/portfolio";

/** Sections in board order. `square` is where the knight stands on that rank. */
const ranks = [
  { id: "top", rank: 1, square: "g1", move: "start · Ng1", nav: null },
  { id: "openings", rank: 2, square: "e2", move: "1. Ne2", nav: null },
  { id: "stack", rank: null, square: null, move: "", nav: null },
  { id: "approach", rank: 3, square: "c3", move: "2. Nc3", nav: "Approach" },
  { id: "chess", rank: 4, square: null, move: "quiet rank", nav: null },
  { id: "about", rank: 5, square: "d5", move: "3. Nd5", nav: "About" },
  { id: "work", rank: 6, square: "f6", move: "4. Nf6", nav: "Work" },
  { id: "blog", rank: 7, square: "h7", move: "5. Nh7", nav: "Blog" },
  { id: "contact", rank: 8, square: "f8", move: "6. Nf8", nav: "Contact" },
] as const;
type SectionId = (typeof ranks)[number]["id"];
const flatStack = stack.flatMap((g) => g.items.map((t) => t.name));

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const rankOf = (id: SectionId) => ranks.find((r) => r.id === id)!;

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M4 14 L14 4 M6 4 H14 V12" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function RankSection({
  id,
  className,
  children,
}: {
  id: SectionId;
  className?: string | undefined;
  children: React.ReactNode;
}) {
  const r = rankOf(id);
  return (
    <Rank
      id={r.id}
      rank={r.rank}
      move={r.move}
      square={r.square}
      labelledBy={`${r.id}-title`}
      className={className}
    >
      {children}
    </Rank>
  );
}

export function BoardPage({ focus }: { focus?: SectionId }) {
  useEffect(() => {
    if (!focus) return;
    document.getElementById(focus)?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [focus]);

  const links = [
    profile.resumeUrl && { href: profile.resumeUrl, label: "Download résumé" },
    profile.linkedinUrl && { href: profile.linkedinUrl, label: "LinkedIn" },
    profile.githubUrl && { href: profile.githubUrl, label: "GitHub" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href="#top">
            <strong>{profile.name}</strong>
            <small>{profile.role}</small>
          </a>
          <nav className="site-nav" aria-label="Main">
            {ranks
              .filter((r) => r.nav)
              .map((r) => (
                <a key={r.id} href={`#${r.id}`}>
                  {r.nav}
                </a>
              ))}
          </nav>
          <ThemeToggle />
          <a className="button button-solid header-cta" href="#contact">
            Let’s talk
          </a>
        </div>
      </header>

      <main id="main" className="board">
        <div className="board-files" aria-hidden="true">
          {FILES.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>
        <KnightTraveler />

        {/* Rank 1 — hero */}
        <RankSection id="top" className="rank-hero">
          <div className="hero-copy">
            <h1 id="top-title">
              Think ahead. <em>Ship clean.</em>
            </h1>
            <p className="hero-lede">
              I’m Kautuk, an SDE-2 web developer with 5+ years in{" "}
              <strong>Next.js, React, WordPress and Shopify</strong>. I plan the moves before the
              code, and I finish what I start.
            </p>
            <div className="doors">
              <a className="door" href="#about">
                <small>Hiring an engineer</small>
                <span>
                  See my experience <Arrow />
                </span>
              </a>
              <a className="door" href="#openings">
                <small>Need a site or store</small>
                <span>
                  See what I build <Arrow />
                </span>
              </a>
            </div>
          </div>
          <div className="hero-piece" aria-hidden="true">
            <div className="hero-square">
              <small>g1</small>
            </div>
            <Knight size="hero" />
          </div>
        </RankSection>

        {/* Rank 2 — two openings */}
        <RankSection id="openings" className="rank-openings">
          <header className="rank-head">
            <h2 id="openings-title">
              Two openings: <em>a team role or a client build.</em>
            </h2>
          </header>
          <div className="openings">
            <article className="opening">
              <h3>For engineering teams</h3>
              <p>An SDE-2 who owns a feature from the first question to the handoff.</p>
              <ul>
                <li>Next.js and React product work</li>
                <li>Page speed and Core Web Vitals</li>
                <li>Clear pull requests, reviews and handoffs</li>
              </ul>
              <a className="text-link" href="#about">
                See my experience <Arrow />
              </a>
            </article>
            <article className="opening">
              <h3>For businesses</h3>
              <p>A fast site or store that your team can run without calling me.</p>
              <ul>
                <li>Shopify and WooCommerce stores</li>
                <li>WordPress sites and custom themes</li>
                <li>Headless Next.js storefronts</li>
              </ul>
              <a className="text-link" href="#contact">
                Start a project <Arrow />
              </a>
            </article>
          </div>
        </RankSection>

        {/* Unnumbered strip — stack */}
        <RankSection id="stack" className="rank-stack">
          <h2 id="stack-title" className="stack-title">
            The pieces I play with
          </h2>
          <ul className="stack-list">
            {flatStack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </RankSection>

        {/* Rank 3 — approach */}
        <RankSection id="approach" className="rank-approach">
          <header className="rank-head rank-head-right">
            <h2 id="approach-title">
              How I play <em>a project.</em>
            </h2>
            <p>
              Understand the position, make the trade-off explicit, then finish so the next person
              can build on it.
            </p>
          </header>
          <ol className="principles">
            <li>
              <h3>Strong openings</h3>
              <p>
                Start with what users need, what the system must support, and how success will be
                recognised. Surface risks before they turn into expensive surprises.
              </p>
            </li>
            <li>
              <h3>Calculated trade-offs</h3>
              <p>
                Compare the options that fit the problem. Say why one path wins, what it costs, and
                how the accepted downside will be handled.
              </p>
            </li>
            <li>
              <h3>Clean endgames</h3>
              <p>
                Check the failure paths that matter and leave a clear handoff. The result should be
                understandable as well as usable.
              </p>
            </li>
          </ol>
          <div className="approach-map">
            <DecisionPath compact />
          </div>
        </RankSection>

        {/* Rank 4 — off the board (quiet rank) */}
        <RankSection id="chess" className="rank-chess">
          <h2 id="chess-title" className="chess-title">
            Off the board, <em>I still play chess.</em>
          </h2>
          <div className="chess-copy">
            <p>
              Chess taught me to read the position before moving, to count what a choice costs, and
              to keep playing carefully when the game gets long. The same habits run my engineering
              work.
            </p>
            <blockquote>
              “I like knowing why a decision was made, not just that it works.”
            </blockquote>
          </div>
        </RankSection>

        {/* Rank 5 — about, with the career timeline the knight walks down */}
        <RankSection id="about" className="rank-about">
          <header className="rank-head rank-head-right">
            <h2 id="about-title">
              About Kautuk, <em>in game notation.</em>
            </h2>
            <p>
              Four roles, four moves: from designing client websites to engineering fast,
              search-ready sites. Scroll, and the knight plays them in order.
            </p>
          </header>
          <BoardTimeline entries={timeline} />
          {profile.resumeUrl ? (
            <a className="button button-solid record-cta" href={profile.resumeUrl}>
              Download résumé
            </a>
          ) : null}
        </RankSection>

        {/* Rank 6 — work */}
        <RankSection id="work" className="rank-work">
          <header className="rank-head">
            <h2 id="work-title">
              Work, played <em>move by move.</em>
            </h2>
            <p>
              Each project reads like an annotated game: the position I walked into, the move I
              chose and the one I turned down, and how it ended.
            </p>
          </header>
          {caseStudies.map((c, i) => (
            <article className="game" key={c.title} aria-labelledby={`game-${i}`}>
              <dl className="game-meta">
                <div>
                  <dt>Client</dt>
                  <dd>
                    {c.client}
                    {c.sample ? <span className="sample-tag">Sample</span> : null}
                  </dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{c.role}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{c.stack}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{c.year}</dd>
                </div>
              </dl>
              <h3 className="game-title" id={`game-${i}`}>
                {c.title}
              </h3>
              <div className="game-phases">
                <section className="phase">
                  <h4>Opening</h4>
                  <p>{c.problem}</p>
                </section>
                <section className="phase">
                  <h4>Middlegame</h4>
                  <p className="move">
                    <b aria-hidden="true">!!</b>
                    <span className="sr-only">Best move: </span>
                    <span>{c.chosen}</span>
                  </p>
                  {c.ruledOut ? (
                    <p className="move move-dubious">
                      <b aria-hidden="true">?!</b>
                      <span className="sr-only">Dubious move: </span>
                      <span>{c.ruledOut}</span>
                    </p>
                  ) : null}
                </section>
                <section className="phase">
                  <h4>Endgame</h4>
                  <p>{c.result}</p>
                  {c.links?.map((l) => (
                    <p key={l.url}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer">
                        {l.label} ↗
                      </a>
                    </p>
                  ))}
                </section>
              </div>
              {c.metric ? (
                <div className="eval">
                  <div
                    className="eval-bar"
                    role="img"
                    aria-label={`${c.metric.label || "It"} went from ${c.metric.before} to ${c.metric.after}${c.sample ? " (sample figures)" : ""}`}
                  >
                    <span style={{ height: `${c.metric.share * 100}%` }} />
                  </div>
                  <dl>
                    <div>
                      <dt>{c.metric.label ? `${c.metric.label} before` : "Before"}</dt>
                      <dd>{c.metric.before}</dd>
                    </div>
                    <div>
                      <dt>{c.metric.label ? `${c.metric.label} after` : "After"}</dt>
                      <dd className="eval-after">{c.metric.after}</dd>
                    </div>
                  </dl>
                  {c.sample ? <p className="eval-note">{c.metric.note}</p> : null}
                </div>
              ) : null}
            </article>
          ))}
        </RankSection>

        {/* Rank 7 — blog */}
        <RankSection id="blog" className="rank-blog">
          <header className="rank-head">
            <h2 id="blog-title">
              Notes from <em>the board.</em>
            </h2>
            <p>
              Short write-ups on store speed, headless builds and reading code before changing it.
            </p>
          </header>
          <ol className="posts">
            {blogPosts.map((p) => {
              const inner = (
                <>
                  <span className="post-date">
                    {p.sample ? <span className="sample-tag">Sample</span> : p.date}
                  </span>
                  <span className="post-text">
                    <strong>{p.title}</strong>
                    <span>{p.summary}</span>
                  </span>
                  <span className="post-meta">{p.minutes} min read</span>
                </>
              );
              return (
                <li key={p.title}>
                  {p.url ? (
                    <a className="post" href={p.url}>
                      {inner}
                    </a>
                  ) : (
                    <div className="post">{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </RankSection>

        {/* Rank 8 — contact */}
        <RankSection id="contact" className="rank-contact">
          <header className="rank-head">
            <h2 id="contact-title">
              Your move: <em>tell me about the role or the project.</em>
            </h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <Arrow />
            </a>
            {links.length ? (
              <ul className="contact-links">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            ) : null}
          </header>
          <ContactForm />
        </RankSection>
      </main>

      <footer className="site-footer">
        <p>© 2026 {profile.name}</p>
        <p>Knight model: “Chess Set” by Riley Queen, Poly Haven (CC0).</p>
        <a href="#top">Back to g1</a>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "");
    const email = String(values.get("email") ?? "");
    const message = String(values.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="contact-form-wide">
        The role or project
        <textarea name="message" rows={4} required />
      </label>
      <button className="button button-solid" type="submit">
        {opened ? "Open the email again" : "Write the email"}
      </button>
      {opened ? (
        <p className="form-note" role="status">
          Your email app should have opened with this message. If it didn’t, write to{" "}
          {profile.email}.
        </p>
      ) : null}
    </form>
  );
}
