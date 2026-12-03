import { Arrow } from "@/components/ui/arrow";
import { ContactForm } from "@/components/ui/contact-form";
import { ScrollWords } from "@/components/ui/scroll-words";
import { Section } from "@/components/ui/section";
import { profile } from "@/content/portfolio";

export function Contact() {
  const links = [
    profile.linkedinUrl && { href: profile.linkedinUrl, label: "LinkedIn" },
    profile.githubUrl && { href: profile.githubUrl, label: "GitHub" },
    profile.resumeUrl && { href: profile.resumeUrl, label: "Résumé" },
  ].filter(Boolean) as { href: string; label: string }[];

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
        <div>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} <Arrow />
          </a>
          {links.length ? (
            <ul className="contact-links">
              {links.map((l) => (
                <li key={l.href}>
                  <a className="text-link" href={l.href}>
                    {l.label} <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="contact-where">Based in {profile.location}. Open to remote work.</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
