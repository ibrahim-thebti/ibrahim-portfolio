import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Brand from "../Brand/Brand";
import "./NavBar.css";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

function getInitialTheme() {
  const theme =
    window.localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  return theme;
}

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeHref, setActiveHref] = useState("#home");
  const viewTransitionInProgress = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleSection) {
          setActiveHref(`#${visibleSection.target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = (event) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const updateTheme = () => {
      window.localStorage.setItem("portfolio-theme", nextTheme);
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
    };
    const root = document.documentElement;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (
      reducedMotion ||
      typeof document.startViewTransition !== "function"
    ) {
      updateTheme();
      return;
    }

    if (viewTransitionInProgress.current) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    root.style.setProperty(
      "--theme-transition-x",
      `${bounds.left + bounds.width / 2}px`,
    );
    root.style.setProperty(
      "--theme-transition-y",
      `${bounds.top + bounds.height / 2}px`,
    );
    viewTransitionInProgress.current = true;
    const transition = document.startViewTransition(updateTheme);
    const cleanUpTransition = () => {
      root.style.removeProperty("--theme-transition-x");
      root.style.removeProperty("--theme-transition-y");
      viewTransitionInProgress.current = false;
    };
    transition.finished.then(cleanUpTransition, cleanUpTransition);
  };

  return (
    <nav className="navbar">
      <Brand className="navbar-brand" />

      <button
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <div
        id="primary-navigation"
        className={`nav-links ${menuOpen ? "open" : ""}`}
      >
        {links.map(([label, href]) => {
          const isActive = href === activeHref;
          return (
          <a
            href={href}
            className={`nav-link${isActive ? " active" : ""}`}
            aria-current={isActive ? "location" : undefined}
            onClick={closeMenu}
            key={label}
          >
            {label}
            {isActive && (
              <motion.span
                className="nav-active-indicator"
                layoutId="navbar-active-indicator"
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 520, damping: 38 }
                }
                aria-hidden="true"
              />
            )}
          </a>
          );
        })}
      </div>
        <a href="#contact" className="nav-cta" onClick={closeMenu}>
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      <button
        className="theme-toggle"
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" />
          </svg>
        )}
      </button>
    </nav>
  );
}

export default NavBar;
