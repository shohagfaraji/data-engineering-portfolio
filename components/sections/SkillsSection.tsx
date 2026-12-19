import { SectionTitle } from "@/components/ui/SectionTitle";
import { dataEngineeringSkills } from "@/data/portfolio";
import { Wrench } from "lucide-react";

function SkillIcons() {
  return (
    <div className="skills-row" aria-label="Data engineering skills and tools">
      {dataEngineeringSkills.map(({ name, icon: Icon }) => (
        <div className="skill-item" key={name}>
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="content-section skills-section">
      <SectionTitle title="Skills" icon={Wrench} />
      <SkillIcons />
    </section>
  );
}
