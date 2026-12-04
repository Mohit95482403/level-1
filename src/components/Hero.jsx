import { personalInfo } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, MailIcon, TwitterIcon } from './Icons';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content animate-fade-up">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{personalInfo.availability}</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="text-gradient">{personalInfo.name}</span>
          </h1>

          <h2 className="hero__subtitle">{personalInfo.role}</h2>

          <p className="hero__description">{personalInfo.shortBio}</p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">
              Hire Me
            </a>
            <a href="#projects" className="btn btn--outline">
              View Projects
            </a>
          </div>

          <div className="hero__socials" aria-label="Social media links">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={20} />
            </a>
            <a
              href={personalInfo.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="Twitter profile"
            >
              <TwitterIcon size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="social-icon-link"
              aria-label="Send email"
            >
              <MailIcon size={20} />
            </a>
          </div>
        </div>

        <div className="hero__visual animate-fade-up">
          <div className="hero__avatar-ring">
            <img
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} portrait`}
              className="hero__avatar"
            />
          </div>

          <div className="hero__floating-card hero__floating-card--top">
            <span className="hero__floating-tag">React &amp; Vite</span>
            <span className="hero__floating-sub">Modern Frontend</span>
          </div>

          <div className="hero__floating-card hero__floating-card--bottom">
            <span className="hero__floating-tag">Node &amp; MongoDB</span>
            <span className="hero__floating-sub">Full-Stack Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}
