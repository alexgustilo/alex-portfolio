import SectionHeading from "@/components/shared/section-heading";

const groups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", items: ["Python", "FastAPI", "REST APIs"] },
  { title: "Database", items: ["Supabase", "PostgreSQL", "MySQL"] },
  { title: "Tools", items: ["Git", "GitHub", "Linux"] },
];

export default function CurrentlyExploring() {
  return (
    <section id="currently-exploring" className="section-padding">
      <div className="container">
        <SectionHeading label="TECHNOLOGIES" title="Currently Exploring" />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="portfolio-card p-6">
              <h3 className="mb-4 text-sm font-bold text-primary">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
