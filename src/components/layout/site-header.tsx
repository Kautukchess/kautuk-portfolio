import { ThemeToggle } from "@/components/layout/theme-toggle";
import { profile, sections } from "@/content/portfolio";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            KJ
          </span>
          <span>
            <strong>{profile.name}</strong>
            <small>{profile.role}</small>
          </span>
        </a>
        <nav className="site-nav" aria-label="Main">
          {sections
            .filter((s) => s.nav)
            .map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.nav}
              </a>
            ))}
        </nav>
        <ThemeToggle />
        {profile.resumeUrl ? (
          <a className="text-action header-cta" href={profile.resumeUrl}>
            Résumé <span aria-hidden="true">↓</span>
          </a>
        ) : (
          <a className="text-action header-cta" href="#contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </header>
  );
}
