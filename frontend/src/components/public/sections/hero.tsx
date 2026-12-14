import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="public-hero">
      <div className="container public-hero-grid">
        <div className="public-hero-copy">
          <p className="public-eyebrow">
            <span className="public-status-dot" />
            ASPIRING SOFTWARE DEVELOPER
          </p>

          <h1>
            Building software
            <br />
            that turns ideas into
            <br />
            <span className="public-serif-accent">meaningful solutions.</span>
          </h1>

          <p className="public-hero-description">
            I’m Alex Jr. Reyes Gustilo , a third-year Information Technology student
            aspiring to become a software developer. I enjoy designing and
            developing practical applications, solving problems through code,
            and continuously improving my skills across modern technologies.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="public-button public-button-primary">
              View projects ↗
            </a>
            <a href="#contact" className="public-button public-button-secondary">
              Contact me
            </a>
          </div>

          <div className="public-hero-meta">
            <a href="https://github.com/alexgustilo" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <span>Based in the Philippines</span>
            <span>Software Development</span>
          </div>
        </div>

        <div className="public-hero-visual">
          <div className="public-portrait-frame">
            <div className="public-portrait-image">
              <Image
                src="/images/alexj.jpeg"
                alt="Portrait of Alex Gustilo"
                fill
                priority
                sizes="(max-width: 900px) 90vw, 42vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
