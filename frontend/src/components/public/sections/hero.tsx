export default function Hero() {
  return (
    <section id="home" className="public-hero">
      <div className="container public-hero-grid">
        <div className="public-hero-copy">
          <p className="public-eyebrow">
            <span className="public-status-dot" />
            ASPIRING FULL-STACK DEVELOPER
          </p>

          <h1>
            Building digital
            <br />
            experiences with
            <br />
            <span className="public-serif-accent">purpose and curiosity.</span>
          </h1>

          <p className="public-hero-description">
            I’m Alex Gustilo, a third-year Information Technology student
            aspiring to become a full-stack developer. I build web
            applications by bringing together modern frontend technologies,
            backend services, and database solutions while continuously
            improving my development skills.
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
            <span>Full-stack development</span>
          </div>
        </div>

        <div className="public-hero-visual" aria-label="Decorative project interface previews">
          <div className="public-browser public-browser-back">
            <div className="public-browser-bar">
              <span /><span /><span />
              <div>project-preview.local</div>
            </div>
            <div className="public-browser-content">
              <div className="public-preview-top">
                <span className="public-preview-brand">SECUTRACK</span>
                <span className="public-preview-pill">Dashboard</span>
              </div>
              <div className="public-preview-heading">Project overview</div>
              <div className="public-preview-subtitle">A look at a development project</div>
              <div className="public-preview-stats">
                <div><small>OVERVIEW</small><strong>01</strong></div>
                <div><small>MODULES</small><strong>04</strong></div>
              </div>
              <div className="public-preview-chart">
                <span /><span /><span /><span /><span /><span /><span />
              </div>
            </div>
          </div>

          <div className="public-browser public-browser-front">
            <div className="public-browser-bar">
              <span /><span /><span />
              <div>workspace.local</div>
            </div>
            <div className="public-browser-content public-recipe-preview">
              <div className="public-preview-top">
                <span className="public-preview-brand">MY PROJECTS</span>
                <span className="public-preview-pill">Featured</span>
              </div>
              <div className="public-recipe-art">
                <div className="public-art-circle">AG</div>
              </div>
              <div className="public-preview-heading">Ideas into applications.</div>
              <div className="public-preview-subtitle">Design · Development · Learning</div>
              <div className="public-preview-lines"><span /><span /><span /></div>
            </div>
          </div>

          <div className="public-visual-caption">
            <span className="public-caption-line" />
            <span>DESIGNING · BUILDING · LEARNING</span>
          </div>
        </div>
      </div>
    </section>
  );
}
