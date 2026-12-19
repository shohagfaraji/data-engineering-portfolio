import { SectionTitle } from "@/components/ui/SectionTitle";
import { education } from "@/data/portfolio";
import { GraduationCap, MapPin } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="content-section education-section">
      <SectionTitle title="Education" icon={GraduationCap} />

      <div className="education-grid">
        {education.map((item) => (
          <article className="education-card" key={item.institution}>
            <div className="education-image">
              <img src={item.image} alt={item.institution} loading="lazy" />
            </div>

            <div className="education-copy">
              <div className="education-qualification">
                <h3>{item.degree}</h3>
                <time>{item.years}</time>
              </div>
              <div className="education-meta">
                <h4>{item.institution}</h4>
                <p>
                  <MapPin size={14} aria-hidden="true" /> {item.location}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
