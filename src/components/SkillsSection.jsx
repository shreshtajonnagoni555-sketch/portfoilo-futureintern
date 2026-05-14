import { skills } from '../data.js';

const SkillsSection = () => {
  return (
    <section className="section" id="skills">
      <div className="section-title">Skills</div>
      <h2 className="section-heading">Technical stack and tools.</h2>
      <div className="skill-list">
        {skills.map((group) => (
          <div key={group.category} className="skill-card">
            <h3 className="skill-title">{group.category}</h3>
            <div className="skill-meta">
              {group.items.map((item) => (
                <div key={item.name} style={{ width: '100%' }}>
                  <div className="skill-meta"><span>{item.name}</span><span>{item.level}%</span></div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${item.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
