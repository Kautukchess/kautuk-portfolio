import { Arrow } from "@/components/ui/arrow";
import { ContactForm } from "@/components/ui/contact-form";
import { ScrollWords } from "@/components/ui/scroll-words";
import { Section } from "@/components/ui/section";
import { profile } from "@/content/portfolio";

/**
 * LinkedIn, GitHub and file-download line icons, from Lucide (lucide.dev), ISC licence:
 * Copyright (c) Lucide Icons and Contributors.
 */
const ICONS = {
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  resume: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M12 18v-6" />
      <path d="m9 15 3 3 3-3" />
    </>
  ),
  github: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
};

export function Contact() {
  const profiles = [
    profile.linkedinUrl && { href: profile.linkedinUrl, site: "LinkedIn", icon: ICONS.linkedin },
    profile.githubUrl && { href: profile.githubUrl, site: "GitHub", icon: ICONS.github },
  ].filter(Boolean) as { href: string; site: string; icon: React.ReactNode }[];

  return (
    <Section
      id="contact"
      className="section-contact"
      title={
        <ScrollWords
          parts={[{ text: "Your move:" }, { text: "let’s build something together.", em: true }]}
        />
      }
      intro="Hiring for a web role, or need a site or store built? Tell me about it."
    >
      <div className="contact">
        <div className="contact-side">
          <p className="contact-label">Email me directly</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} <Arrow />
          </a>

          <div className="contact-actions">
            {profile.resumeUrl ? (
              <a className="contact-resume" href={profile.resumeUrl} download>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS.resume}
                </svg>
                Résumé
              </a>
            ) : null}
            {profiles.length ? (
              <ul className="contact-icons">
                {profiles.map((p) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.name} on ${p.site}`}
                      title={`${profile.name} on ${p.site}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {p.icon}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <p className="contact-where">Based in {profile.location}. Open to work.</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
