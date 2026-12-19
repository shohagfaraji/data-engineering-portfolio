import { SectionTitle } from "@/components/ui/SectionTitle";
import { contactDetails } from "@/data/portfolio";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

export function ContactSection() {
  return (
    <section id="contact" className="content-section contact-section">
      <SectionTitle title="Contact" icon={Mail} />

      <div className="contact-panel">
        <div className="contact-intro">
          <h3>Write to me.</h3>
          <p>
            For data engineering opportunities, technical collaboration, or a conversation about the work,
            my inbox is open.
          </p>
          <a className="contact-email" href={`mailto:${contactDetails.email}`}>
            {contactDetails.email}
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>

        <div className="contact-links" aria-label="Contact links">
          <a href={`mailto:${contactDetails.email}`}>
            <span>
              <Mail size={19} aria-hidden="true" /> Email
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a href={contactDetails.linkedin} target="_blank" rel="noreferrer">
            <span>
              <FaLinkedin size={19} aria-hidden="true" /> LinkedIn
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a href={contactDetails.github} target="_blank" rel="noreferrer">
            <span>
              <SiGithub size={19} aria-hidden="true" /> GitHub
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <div className="contact-location">
            <span>
              <MapPin size={19} aria-hidden="true" /> Location
            </span>
            <strong>{contactDetails.location}</strong>
          </div>
        </div>
      </div>

      <footer className="portfolio-footer">© 2026 Shohag Faraji</footer>
    </section>
  );
}
