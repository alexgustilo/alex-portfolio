import SectionHeading from "@/components/shared/section-heading";
import { apiRequest } from "@/lib/api";

interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export default async function Skills() {
  let skills: Skill[] = [];
  let hasError = false;

  try {
    skills = await apiRequest<Skill[]>("/skills/");
  } catch {
    hasError = true;
  }

  // Group database skills by their category while preserving display order.
  const skillGroups = skills.reduce<
    { category: string; skills: Skill[] }[]
  >((groups, skill) => {
    let group = groups.find(
      (item) => item.category === skill.category,
    );

    if (!group) {
      group = {
        category: skill.category,
        skills: [],
      };

      groups.push(group);
    }

    group.skills.push(skill);

    return groups;
  }, []);

  return (
    <section id="skills" className="section-padding bg-muted">
      <div className="container">
        <SectionHeading
          label="02 / TECHNICAL SKILLS"
          title="Technologies behind my work."
          description="A growing collection of technologies I use to build web applications, work with backend services, and manage data."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.category} className="portfolio-card p-7">
              <h3 className="text-lg font-bold">{group.category}</h3>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-full border border-border bg-muted px-3 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary hover:text-primary"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {hasError && (
          <p className="mt-8 text-sm text-muted-foreground">
            Skills are temporarily unavailable. Please try again later.
          </p>
        )}

        {!hasError && skills.length === 0 && (
          <p className="mt-8 text-sm text-muted-foreground">
            Skills will be added soon.
          </p>
        )}
      </div>
    </section>
  );
}
