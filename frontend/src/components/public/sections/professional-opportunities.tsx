export default function ProfessionalOpportunities() {
  return (
    <section id="opportunities" className="section-padding">
      <div className="container">
        <div className="portfolio-card flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              OPEN TO OPPORTUNITIES
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Internship · Collaboration · Junior Developer
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-80"
          >
            Contact Me <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
