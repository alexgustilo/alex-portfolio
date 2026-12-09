import { apiRequest } from "@/lib/api";

interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  technologies: string[];
  featured: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export default async function Projects() {
  let projects: Project[] = [];
  let hasError = false;

  try {
    projects = await apiRequest<Project[]>("/projects/");
  } catch {
    hasError = true;
  }

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <div className="projects-heading">
          <p className="section-label">FEATURED PROJECTS</p>
          <h2 className="section-title">
            Selected work, built end to end.
          </h2>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <article key={project.id} className="project-row">
              <div className="project-preview">
<div className="project-image">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={`${project.title} application preview`}
                    />
                  ) : (
                    <div className="project-image-placeholder">
                      <span>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="project-content">
                <p className="project-category">
                  {project.featured ? "FEATURED PROJECT" : "SELECTED PROJECT"}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                {project.technologies.length > 0 && (
                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                )}

                {(project.live_url || project.github_url) && (
                  <div className="project-links">
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo ↗
                      </a>
                    )}

                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {hasError && (
          <p className="mt-8 text-sm text-muted-foreground">
            Projects are temporarily unavailable. Please try again later.
          </p>
        )}

        {!hasError && projects.length === 0 && (
          <p className="mt-8 text-sm text-muted-foreground">
            Projects will be added soon.
          </p>
        )}
      </div>
    </section>
  );
}
