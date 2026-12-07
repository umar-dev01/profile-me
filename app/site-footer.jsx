export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand" href="/">
              <span className="brand__mark" aria-hidden="true">FS</span>
              <span className="brand__name">Your Name<span className="brand__dot">.</span></span>
            </a>
            <p>Full-stack developer building production-oriented web applications. Placeholder content — replace with your own details.</p>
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
              <li><a href="#" rel="noopener">GitHub — placeholder</a></li>
              <li><a href="#" rel="noopener">LinkedIn — placeholder</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© <span data-year>2026</span> Your Name. All rights reserved.</span>
          <span>Built with semantic HTML, CSS and vanilla JS.</span>
        </div>
      </div>
    </footer>
  );
}
