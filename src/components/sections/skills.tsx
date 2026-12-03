import { Section } from "@/components/ui/section";
import { ToolBoard } from "@/components/ui/tool-board";
import { stack } from "@/content/portfolio";

export function Skills() {
  return (
    <Section
      id="skills"
      title="What I build with"
      intro="The tools I use day to day, grouped by the job they do."
    >
      <ToolBoard groups={stack} />
    </Section>
  );
}
