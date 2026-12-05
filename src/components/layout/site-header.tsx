import { MobileMenu } from "@/components/layout/mobile-menu";
import { SectionTracker } from "@/components/layout/section-tracker";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { profile, sections } from "@/content/portfolio";

const links = sections.filter((s) => s.nav).map((s) => ({ href: `#${s.id}`, label: s.nav! }));
/** The header's one action: download the résumé once it is supplied, until then get in touch. */
const cta = profile.resumeUrl
  ? { href: profile.resumeUrl, label: "Résumé", arrow: "↓", download: true }
  : { href: "#contact", label: "Let’s talk", arrow: "↗", download: false };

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
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        <a className="text-action header-cta" href={cta.href} download={cta.download || undefined}>
          {cta.label} <span aria-hidden="true">{cta.arrow}</span>
        </a>
        <MobileMenu links={links} cta={cta} />
      </div>
      <SectionTracker />
    </header>
  );
}
