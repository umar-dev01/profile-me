import { profileLinks } from "./profile-links";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand" href="/" aria-label="Umar Fazal — Home">
              <span className="brand__logo" aria-hidden="true" />
            </a>
            <p>Full-stack developer building web applications, real-time systems, and AI-powered products.</p>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/projects">Projects</a></li>
              <li><a href="/skills">Skills</a></li>
              <li><a href="/experience">Experience</a></li>
            </ul>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <ul>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/resume">Résumé</a></li>
              <li><a href={profileLinks.github.href} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={profileLinks.linkedin.href} target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <p className="footer__wordmark" aria-label="Umar Tech Dev">
          <span>UMAR</span>{" "}
          <span className="footer__wordmark-accent">TECH DEV</span>
        </p>
        <div className="footer__bottom">
          <span>© <span data-year>2026</span> Umar Fazal. All rights reserved.</span>
          <span>Built with Next.js, React and CSS.</span>
        </div>
      </div>
    </footer>
  );
}
