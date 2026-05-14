import { projects } from '../data.js';

const ProjectsSection = () => {
  return (
    <section className="section" id="projects">
      <div className="section-title">Projects</div>
      <h2 className="section-heading">Showcase of premium builds.</h2>
      <p className="section-text">Each project merges visual polish, responsive layouts, and clean architecture to deliver strong user experiences.</p>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-meta">
              {project.tech.map((tag) => (
                <span key={tag} className="badge">{tag}</span>
              ))}
            </div>
            <div className="btn-group" style={{ marginTop: '1.25rem' }}>
              <a className="btn secondary" href={project.link}>GitHub</a>
              <a className="btn primary" href={project.demo}>Live Demo</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
