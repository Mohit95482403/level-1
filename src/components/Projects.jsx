import { projectsList } from '../data/portfolioData';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

export default function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Featured Work</span>
          <h2 className="section__title">My Projects</h2>
          <p className="section__subtitle">
            A selection of responsive web applications built with modern frontend and full-stack tools.
          </p>
        </div>

        <div className="projects__grid">
          {projectsList.map((project) => (
            <article key={project.id} className="card project-card">
              <div className="project-card__image-wrap">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="project-card__image"
                  loading="lazy"
                />
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__tags" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="project-card__tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-card__actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    <GitHubIcon size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    <ExternalLinkIcon size={16} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
