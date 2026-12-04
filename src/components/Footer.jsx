import { navLinks, personalInfo } from '../data/portfolioData';
import {
  ArrowUpIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  TwitterIcon,
} from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-col">
          <a href="#home" className="navbar__brand">
            <span className="navbar__brand-mark">&lt;/&gt;</span>
            <span>{personalInfo.name}</span>
          </a>
          <p className="footer__tagline">{personalInfo.tagline}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__socials" aria-label="Footer social media links">
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="GitHub"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={personalInfo.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="Twitter"
          >
            <TwitterIcon size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="social-icon-link"
            aria-label="Email"
          >
            <MailIcon size={18} />
          </a>
          <a
            href="#home"
            className="social-icon-link footer__top-btn"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUpIcon size={18} />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copy">
            &copy; {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
