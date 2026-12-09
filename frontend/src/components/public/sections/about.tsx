export default function About() {
  const milestones = [
    { number: "01", title: "Information Technology", detail: "Third-year BSIT student" },
    { number: "02", title: "Full-stack Development", detail: "Primary area of interest" },
    { number: "03", title: "Practical Projects", detail: "Learning through application development" },
    { number: "04", title: "Continuous Learning", detail: "Building skills through experience" },
  ];

  return (
    <section id="about" className="section-padding public-section public-about">
      <div className="container public-about-grid">
        <div>
          <p className="section-label">01 / ABOUT ME</p>
          <h2 className="section-title">
            Turning curiosity into <span className="public-serif-accent">creation.</span>
          </h2>
        </div>

        <div>
          <div className="space-y-5 leading-8 text-muted-foreground">
            <p>
              I'm Alex Gustilo, a third-year Bachelor of Science in
              Information Technology student passionate about learning
              how technology can solve real-world problems.
            </p>
            <p>
              I enjoy developing web applications and exploring how different
              parts of a system work together, from designing user
              interfaces to implementing backend logic and managing databases.
            </p>
            <p>
              Through academic and personal projects, I gain practical
              experience, strengthen my problem-solving abilities, and
              learn to work with modern development tools and technologies.
              My goal is to continue growing as a full-stack developer and
              contribute to building useful, reliable, and meaningful
              software solutions.
            </p>
          </div>

          <div className="public-milestones">
            {milestones.map((item) => (
              <div key={item.number} className="public-milestone">
                <span>{item.number}</span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
