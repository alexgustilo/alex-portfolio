import SectionHeading from "@/components/shared/section-heading";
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
        <SectionHeading
          label="03 / SELECTED WORK"
          title="Projects I have worked on."
          description="A collection of applications and projects that represent my learning and development experience."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.id}
                className="portfolio-card overflow-hidden"
              >
                <div className="relative flex aspect-[16/7] items-center justify-center overflow-hidden bg-gradient-to-br from-purple-100 via-indigo-50 to-blue-100">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={`${project.title} project preview`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-5xl font-extrabold tracking-widest text-primary/30">
                      {number}
                    </span>
                  )}
                </div>

                <div className="p-7 sm:p-9">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {project.featured ? "Featured Project" : "Selected Project"}
                    </span>

                    <span className="text-xs text-muted-foreground">
                      Project {number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-7 text-muted-foreground">
                    {project.description}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full bg-muted px-3 py-2 text-xs font-medium text-muted-foreground"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  {(project.live_url || project.github_url) && (
                    <div className="mt-7 flex flex-wrap gap-4">
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-primary transition-opacity hover:opacity-70"
                        >
                          View Project ↗
                        </a>
                      )}

                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-primary transition-opacity hover:opacity-70"
                        >
                          Source Code ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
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
