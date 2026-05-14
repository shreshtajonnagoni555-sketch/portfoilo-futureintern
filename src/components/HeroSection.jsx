const HeroSection = () => {
  return (
    <section className="section hero-shell" id="hero">
      <div className="hero-copy">
        <div className="hero-badge">Premium Portfolio</div>
        <h1 className="hero-title">
          Hi, I’m <span>Alex Morgan</span>
        </h1>
        <p className="section-text">
          Crafting futuristic digital experiences with modern front-end design and polished development workflows.
        </p>
        <div className="btn-group">
          <a className="btn primary" href="#projects">View Projects</a>
          <a className="btn secondary" href="#contact">Hire Me</a>
          <a className="btn secondary" href="#" download="resume.pdf">Download Resume</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-panel">
          <div className="profile-card">
            <div className="profile-image">Profile Image</div>
            <div>
              <h3>Full Stack Engineer</h3>
              <p>Building scalable web platforms with stunning UI, smooth animations, and reliable front-to-back architecture.</p>
            </div>
          </div>
          <div className="grid-2">
            <div className="glass-card">
              <h4>Projects</h4>
              <p>12+ delivered interfaces for web apps, SaaS, and modern brand experiences.</p>
            </div>
            <div className="glass-card">
              <h4>Focus</h4>
              <p>React, Node.js, modern CSS, design systems, and performance-first development.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
