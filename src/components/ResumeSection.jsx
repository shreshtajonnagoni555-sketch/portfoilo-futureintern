const ResumeSection = () => {
  return (
    <section className="section" id="resume">
      <div className="section-title">Resume</div>
      <h2 className="section-heading">Experience, certifications, and milestones.</h2>
      <div className="btn-group" style={{ marginBottom: '1.5rem' }}>
        <a className="btn primary" href="#" download="resume.pdf">Download CV</a>
      </div>
      <div className="card-grid grid-2">
        <div className="resume-panel">
          <h3 className="resume-title">Experience</h3>
          <div className="timeline-item">
            <div className="timeline-date">2024 — Present</div>
            <div className="timeline-title">Senior UI Engineer</div>
            <p>Delivering advanced front-end interfaces with robust performance and design system implementation.</p>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">2022 — 2024</div>
            <div className="timeline-title">Frontend Developer</div>
            <p>Built responsive landing pages, dashboards, and digital marketing sites using React and CSS modules.</p>
          </div>
        </div>
        <div className="resume-panel">
          <h3 className="resume-title">Achievements</h3>
          <div className="timeline-item">
            <div className="timeline-title">Certified Web Developer</div>
            <p>Completed advanced full stack and UI/UX certification paths focused on modern JavaScript ecosystems.</p>
          </div>
          <div className="timeline-item">
            <div className="timeline-title">Hackathon Winner</div>
            <p>Recognized for a startup-grade product prototype with an exceptional user experience and architecture.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
