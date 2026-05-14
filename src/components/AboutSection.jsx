const AboutSection = () => {
  return (
    <section className="section" id="about">
      <div className="section-title">About</div>
      <h2 className="section-heading">Professional story & creative mission.</h2>
      <p className="section-text">
        I bring modern UI craftsmanship and deep technical knowledge to every project. My work focuses on polished user journeys,
        optimized performance, and scalable front-end architecture.
      </p>
      <div className="card-grid grid-2">
        <div className="glass-card">
          <h3>About Me</h3>
          <p>Experienced developer with a passion for building premium digital experiences, collaborating across teams, and launching modern products that delight users.</p>
        </div>
        <div className="glass-card">
          <h3>Career Objective</h3>
          <p>Empower startups and growing teams with high-quality front-end engineering, design consistency, and continuous improvement through strong development processes.</p>
        </div>
      </div>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-date">2024 — Now</div>
          <div className="timeline-title">Lead Frontend Developer</div>
          <p>Working on modern SaaS products with React, design systems, and fast deployment pipelines.</p>
        </div>
        <div className="timeline-item">
          <div className="timeline-date">2022 — 2024</div>
          <div className="timeline-title">Software Engineer Intern</div>
          <p>Delivered polished UI improvements, responsive features, and automated testing for startup clients.</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
