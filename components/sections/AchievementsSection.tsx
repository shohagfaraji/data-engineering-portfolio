import { SectionTitle } from "@/components/ui/SectionTitle";
import { achievements } from "@/data/portfolio";
import { ImageIcon, Trophy } from "lucide-react";

export function AchievementsSection() {
  return (
    <section id="achievement" className="content-section achievements-section">
      <SectionTitle title="Achievements" icon={Trophy} />

      <div className="achievements-grid">
        {achievements.map((achievement) => (
          <article className="achievement-card" key={achievement.title}>
            <div className="achievement-media">
              {achievement.image ? (
                <img src={achievement.image} alt={achievement.title} loading="lazy" />
              ) : (
                <ImageIcon size={30} strokeWidth={1.25} aria-label="Image placeholder" />
              )}
            </div>

            <div className="achievement-content">
              <div className="achievement-meta">
                <time>{achievement.date}</time>
                <span>{achievement.category}</span>
              </div>

              <h3>{achievement.title}</h3>
              <p>{achievement.details}</p>

              <div className="achievement-tags" aria-label="Achievement tags">
                {achievement.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
