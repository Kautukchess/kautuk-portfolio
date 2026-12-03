import { Section } from "@/components/ui/section";
import { Timeline } from "@/components/ui/timeline";
import { education, timeline } from "@/content/portfolio";

export function Experience() {
  return (
    <Section
      id="about"
      title="Experience"
      intro="Four roles in 5+ years, from client websites in Indore to an SDE-2 role at SaaS Labs in Bengaluru."
    >
      <Timeline entries={timeline} />
      <div className="education">
        <h3>Education</h3>
        <ul>
          {education.map((e) => (
            <li key={e.what}>
              <span className="education-when">{e.when}</span>
              <strong>{e.what}</strong>
              <span>{e.where}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
