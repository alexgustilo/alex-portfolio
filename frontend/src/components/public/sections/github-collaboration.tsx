import SectionHeading from "@/components/shared/section-heading";

export default function GithubCollaboration() {
  return (
    <section id="github-collaboration" className="section-padding">
      <div className="container">
        <SectionHeading label="GITHUB" title="Contribution Activity" />

        <div className="portfolio-card mt-10 overflow-hidden p-5 sm:p-8">
          <div className="overflow-x-auto">
            <img
              src="https://ghchart.rshah.org/39d353/alexgustilo"
              alt="GitHub contribution calendar for Alex Gustilo"
              className="mx-auto min-w-[680px] w-full"
              loading="lazy"
            />
          </div>

          <div className="mt-5 flex justify-end">
            <a
              href="https://github.com/alexgustilo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-70"
            >
              GitHub Profile <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
