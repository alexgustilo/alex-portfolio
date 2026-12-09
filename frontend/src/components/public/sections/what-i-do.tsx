import SectionHeading from "@/components/shared/section-heading";

const developmentAreas = [
  {
    number: "01",
    title: "Backend Development",
    description:
      "Developing application logic, server-side functionality, and REST APIs that support reliable web applications.",
    technologies: "Python · FastAPI · REST APIs",
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Building responsive and user-friendly web interfaces with modern frontend technologies.",
    technologies: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    number: "03",
    title: "Database Integration",
    description:
      "Connecting applications to databases and managing the data behind their features.",
    technologies: "Supabase · PostgreSQL · MySQL",
  },
  {
    number: "04",
    title: "Full-stack Development",
    description:
      "Bringing frontend interfaces, backend services, and databases together to build complete applications.",
    technologies: "Frontend · Backend · Database",
  },
];

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="section-padding">
      <div className="container">
        <SectionHeading
          label="06 / WHAT I DO"
          title="Building ideas into digital experiences."
          description="Areas of development I enjoy exploring and practicing through academic and personal projects."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {developmentAreas.map((area) => (
            <article
              key={area.number}
              className="portfolio-card p-7 sm:p-9"
            >
              <span className="text-sm font-bold tracking-wider text-primary">
                {area.number}
              </span>
              <h3 className="mt-5 text-xl font-bold">{area.title}</h3>
              <p className="mt-4 leading-7 text-muted-foreground">
                {area.description}
              </p>
              <p className="mt-6 text-xs font-semibold leading-6 text-primary">
                {area.technologies}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
