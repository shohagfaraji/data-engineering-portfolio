import { ArrowRight, Mail, MapPin } from "lucide-react";
import { aboutProfile } from "@/data/portfolio";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="profile-name" className={styles.about}>
      <div className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.specialty}>Enterprise data warehousing</p>
          <h1 id="profile-name">
            Shohag <em>Faraji</em>
          </h1>
          <p className={styles.role}>
            Data Engineer at <a href="#experience">Banglalink Digital</a>
          </p>
          <p className={styles.lead}>{aboutProfile.intro}</p>
          <div className={styles.actions}>
            <a href="#projects">
              View projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact">
              <Mail size={16} aria-hidden="true" /> Get in touch
            </a>
          </div>
        </div>
        <figure className={styles.portrait}>
          <img
            src="/images/it_day_outing.jpg"
            alt="Shohag Faraji at the Banglalink office"
            width={3441}
            height={1842}
            fetchPriority="high"
          />
          {/* <img src="/images/shohag_at_banglalink.jpeg" alt="Shohag Faraji at the Banglalink office" width={3441} height={1842} fetchPriority="high" /> */}
          <figcaption>
            <span>Tigers Den, Banglalink</span>
            <span>
              <MapPin size={13} aria-hidden="true" /> Dhaka
            </span>
          </figcaption>
        </figure>
      </div>
      <div className={styles.background}>
        {aboutProfile.background.map(({ title, description }) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
