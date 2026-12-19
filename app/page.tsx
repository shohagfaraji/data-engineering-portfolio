import { Navbar } from "@/components/layout/Navbar";
import { BackToTop } from "@/components/ui/BackToTop";
import { AboutSection } from "@/components/sections/AboutSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CodingProfilesSection } from "@/components/sections/CodingProfilesSection";
import { ContestsSection } from "@/components/sections/ContestsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export default function Home() {
  return (
    <main id="top" tabIndex={-1}>
      <Navbar />

      <div className="sections">
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />

        <CodingProfilesSection />

        <AchievementsSection />

        <ContestsSection />

        <EducationSection />
        <ContactSection />
      </div>
      <BackToTop />
    </main>
  );
}
