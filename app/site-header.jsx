"use client";

import { usePathname } from "next/navigation";

const links = [
  ["Home", "/", "index"],
  ["About", "/about", "about"],
  ["Projects", "/projects", "projects"],
  ["Skills", "/skills", "skills"],
  ["Experience", "/experience", "experience"],
  ["Contact", "/contact", "contact"],
];

export default function SiteHeader() {
  const pathname = usePathname();
  const current = pathname === "/project" ? "projects" : pathname.slice(1) || "index";

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap nav__inner">
          <a className="brand" href="/" aria-label="Home">
            <span className="brand__mark" aria-hidden="true">FS</span>
            <span className="brand__name">Your Name<span className="brand__dot">.</span></span>
          </a>
          <nav aria-label="Primary">
            <ul className="nav__links">
              {links.map(([label, href, key]) => (
                <li key={key}>
                  <a className="nav__link" href={href} aria-current={current === key ? "page" : undefined}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--ghost btn--sm" href="/resume" aria-current={current === "resume" ? "page" : undefined}>Résumé</a>
            <button className="nav__toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-menu" id="mobile-menu">
        {links.map(([label, href, key], index) => (
          <a key={key} href={href} aria-current={current === key ? "page" : undefined}>
            {label}<span>{String(index + 1).padStart(2, "0")}</span>
          </a>
        ))}
        <a href="/resume" aria-current={current === "resume" ? "page" : undefined}>Résumé <span>07</span></a>
        <a className="btn btn--primary" href="/contact">Start a conversation</a>
      </div>
    </>
  );
}
