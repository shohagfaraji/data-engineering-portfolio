import { BriefcaseBusiness, MapPin } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ExperienceDuration } from "./ExperienceDuration";

const roles = [
  {
    title: "Data Engineer",
    organization: "Banglalink Digital",
    logo: "/images/experience/banglalink-mark.svg",
    profile: "https://www.facebook.com/banglalinkdigital",
    address: "Tigers Den, Banglalink Center, Bir Uttam Mir Shawkat Sharak, Gulshan-1, Dhaka-1212.",
    place: "Banglalink Digital",
    start: "2026-10-01",
    startLabel: "01 Oct 2026",
    end: null,
    endLabel: "Present",
  },
  {
    title: "Competitive Programming Mentor",
    organization: "Programming Contest Club, University of Asia Pacific",
    logo: "/images/experience/uap-pcc.jpg",
    profile: "https://www.facebook.com/profile.php?id=61555006221358",
    address: "74/A, Green Road, Farmgate, Dhaka-1205",
    place: "University of Asia Pacific",
    start: "2023-07",
    startLabel: "Jul 2023",
    end: "2025-12",
    endLabel: "Dec 2025",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="content-section">
      <SectionTitle title="Experience" icon={BriefcaseBusiness} />
      <ol className="experience-list">
        {roles.map((role) => (
          <li key={role.title}>
            <img className="employer-mark" src={role.logo} alt="" />
            <div>
              <h3>{role.title}</h3>
              <a className="experience-org" href={role.profile} target="_blank" rel="noreferrer">
                {role.organization}
              </a>
              <p>
                <a
                  className="experience-map"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(role.place + ", " + role.address)}`}
                >
                  <MapPin size={15} aria-hidden="true" />
                  {role.address}
                </a>
              </p>
            </div>
            <div className="experience-tenure">
              <div className="experience-period">
                <time dateTime={role.start}>{role.startLabel}</time>
                <span className="period-rule"><span className="sr-only"> to </span></span>
                {role.end ? <time dateTime={role.end}>{role.endLabel}</time> : <span>{role.endLabel}</span>}
              </div>
              <ExperienceDuration start={role.start} end={role.end} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
