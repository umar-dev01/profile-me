"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { profileLinks } from "./profile-links";

const links = [
  ["Home", "/", "index", "home"],
  ["About", "/about", "about", "about"],
  ["Experience", "/experience", "experience", "experience"],
  ["Projects", "/projects", "projects", "projects"],
  ["Skills", "/skills", "skills", "skills"],
  ["Contact", "/contact", "contact", "contact"],
  ["Résumé", "/resume", "resume", "resume"],
];

function MenuIcon({ name }) {
  const icon = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
    about: <><circle cx="12" cy="8" r="3.5" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></>,
    experience: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
    projects: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    skills: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></>,
    contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    resume: <><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v6h6M9 13h6M9 17h6" /></>,
  }[name];

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon}
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const current = pathname === "/project" ? "projects" : pathname.slice(1) || "index";

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    menuRef.current?.querySelector(".mobile-menu__link")?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = menuRef.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`nav${isOpen ? " is-menu-open" : ""}`}>
        <div className="wrap nav__inner">
          <a className="brand" href="/" aria-label="Umar Fazal — Home">
            <span className="brand__logo" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            className="nav__toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        className={`mobile-menu${isOpen ? " is-open" : ""}`}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!isOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <nav className="mobile-menu__nav" aria-label="Main navigation">
          <p className="mobile-menu__eyebrow">Explore</p>
          {links.map(([label, href, key, icon], index) => (
            <a
              key={key}
              className={`mobile-menu__link mobile-menu__link--${key}`}
              href={href}
              aria-current={current === key ? "page" : undefined}
              onClick={() => setIsOpen(false)}
              style={{ "--item-index": index }}
            >
              <span className="mobile-menu__icon"><MenuIcon name={icon} /></span>
              <span>{label}</span>
              <span className="mobile-menu__number">{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
        <aside className="mobile-menu__socials" aria-label="Social profiles">
          <p className="mobile-menu__eyebrow">Connect</p>
          <a className="mobile-menu__social-link mobile-menu__social-link--github" href={profileLinks.github.href} target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" fill="#F2B84B" />
              <path fill="#080808" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-1.9c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.52.4.35.76 1.04.76 2.1v2.83c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>
          <a className="mobile-menu__social-link mobile-menu__social-link--linkedin" href={profileLinks.linkedin.href} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect width="24" height="24" rx="5" fill="#0A66C2" />
              <path fill="#fff" d="M6.4 8.7a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3ZM5 10h2.8v9H5zm4.6 0h2.7v1.2h.04c.38-.72 1.3-1.48 2.68-1.48 2.86 0 3.39 1.88 3.39 4.33V19h-2.8v-4.39c0-1.05-.02-2.4-1.47-2.4-1.48 0-1.7 1.15-1.7 2.33V19H9.6z" />
            </svg>
          </a>
          <p className="mobile-menu__location">Pakistan <span>·</span> Available for remote work</p>
        </aside>
      </div>
    </>
  );
}
