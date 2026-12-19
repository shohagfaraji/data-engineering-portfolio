import { SectionTitle } from "@/components/ui/SectionTitle";
import { projects } from "@/data/portfolio";
import { ArrowUpRight, Code2, FolderKanban } from "lucide-react";

export function ProjectsSection() {
  return (
    <section id="projects" className="content-section projects-section">
      <SectionTitle title="Projects" icon={FolderKanban} />

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <a
              className="project-media"
              href={project.live ?? project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title}`}
            >
              {project.image ? (
                <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
              ) : (
                <div className="project-media-placeholder project-code-preview">
                  <pre>
                    <code>{`int main(void) {
    int result = 2 + 3;
    return result;
}`}</code>
                  </pre>
                </div>
              )}
            </a>

            <div className="project-content">
              <div className="project-heading">
                <div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                </div>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-footer">
                <div className="project-stack" aria-label={`${project.title} technologies`}>
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} source code`}
                  >
                    <Code2 size={15} aria-hidden="true" /> Source
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      View demo <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
