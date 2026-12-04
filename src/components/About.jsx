import { aboutDetails, personalInfo } from '../data/portfolioData';
import { DownloadIcon, GraduationCapIcon, TargetIcon } from './Icons';

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Get To Know Me</span>
          <h2 className="section__title">About Me</h2>
          <p className="section__subtitle">
            My background, education, and what drives me as a full-stack developer.
          </p>
        </div>

        <div className="about__grid">
          <div className="about__intro-card card">
            <h3 className="about__heading">Personal Introduction</h3>
            {aboutDetails.intro.map((paragraph, index) => (
              <p key={index} className="about__text">
                {paragraph}
              </p>
            ))}

            <div className="about__stats">
              {aboutDetails.highlights.map((stat) => (
                <div key={stat.label} className="about__stat-item">
                  <span className="about__stat-value">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="about__cta">
              <a
                href={`/${personalInfo.resumeFileName}`}
                download={personalInfo.resumeFileName}
                className="btn btn--primary"
              >
                <DownloadIcon size={18} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="about__details-col">
            <div className="card about__detail-card">
              <div className="about__card-title-row">
                <span className="about__icon-box">
                  <GraduationCapIcon size={22} />
                </span>
                <h3 className="about__heading">Education</h3>
              </div>

              <div className="about__timeline">
                {aboutDetails.education.map((item) => (
                  <div key={item.degree} className="about__timeline-item">
                    <div className="about__timeline-header">
                      <h4 className="about__degree">{item.degree}</h4>
                      <span className="about__period">{item.period}</span>
                    </div>
                    <p className="about__institution">{item.institution}</p>
                    <p className="about__timeline-desc">{item.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card about__detail-card">
              <div className="about__card-title-row">
                <span className="about__icon-box">
                  <TargetIcon size={22} />
                </span>
                <h3 className="about__heading">Career Objective</h3>
              </div>
              <p className="about__text">{aboutDetails.careerObjective}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
