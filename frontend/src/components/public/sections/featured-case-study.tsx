import SectionHeading from "@/components/shared/section-heading";

const layers = [
  { number: "01", title: "Hardware", items: "Arduino Uno · RFID · PIR · Ultrasonic · Servo" },
  { number: "02", title: "Backend", items: "Python · Flask · Socket.IO · REST API" },
  { number: "03", title: "Applications", items: "Web Dashboard · React Native" },
];

const technologies = [
  "Arduino C++", "Python", "Flask", "Socket.IO",
  "React Native", "JavaScript", "HTML", "CSS",
];

export default function FeaturedCaseStudy() {
  return (
    <section id="featured-case-study" className="section-padding">
      <div className="container">
        <SectionHeading
          label="FEATURED PROJECT"
          title="SecuTrack"
          description="Smart security monitoring and intrusion detection system."
        />

        <article className="portfolio-card mt-10 overflow-hidden">
          <div className="grid gap-4 border-b border-border p-6 sm:grid-cols-3 sm:p-8">
            {layers.map((layer) => (
              <div key={layer.number} className="rounded-xl bg-muted p-5">
                <span className="text-xs font-bold text-primary">{layer.number}</span>
                <h3 className="mt-3 font-bold">{layer.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{layer.items}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span key={technology} className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground">
                  {technology}
                </span>
              ))}
            </div>
            <span className="text-sm font-semibold text-primary">Developed by Alex Gustilo</span>
          </div>
        </article>
      </div>
    </section>
  );
}
