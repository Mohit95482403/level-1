import { skillsList } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Technical Stack</span>
          <h2 className="section__title">Skills &amp; Technologies</h2>
          <p className="section__subtitle">
            Core languages, frameworks, and tools I use to build responsive full-stack web applications.
          </p>
        </div>

        <div className="skills__grid">
          {skillsList.map((skill) => (
            <article key={skill.name} className="card skill-card">
              <div className="skill-card__top">
                <div>
                  <span className="skill-card__category">{skill.category}</span>
                  <h3 className="skill-card__name">{skill.name}</h3>
                </div>
                <span className="skill-card__percent">{skill.level}%</span>
              </div>

              <p className="skill-card__desc">{skill.description}</p>

              <div
                className="skill-card__bar"
                role="progressbar"
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency ${skill.level}%`}
              >
                <div
                  className="skill-card__fill"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
