import { SectionTitle } from "@/components/ui/SectionTitle";
import { contests } from "@/data/portfolio";
import { ImageIcon, Medal } from "lucide-react";

export function ContestsSection() {
  return (
    <section id="contests" className="content-section contests-section">
      <SectionTitle title="Contest Participation" icon={Medal} />

      <div className="contests-grid">
        {contests.map((contest) => (
          <article className="contest-card" key={contest.title}>
            <div className="contest-image">
              {contest.image ? (
                <img src={contest.image} alt={contest.title} loading="lazy" />
              ) : (
                <div className="contest-image-placeholder" aria-label="Image to be added">
                  <ImageIcon size={28} aria-hidden="true" />
                  <span>Image to be added</span>
                </div>
              )}
              {contest.year && <span>{contest.year}</span>}
            </div>

            <div className="contest-copy">
              <div className="contest-meta">
                <span>{contest.host}</span>
                <span>{contest.type}</span>
              </div>
              <h3>{contest.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
