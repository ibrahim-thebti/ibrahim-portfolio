import { useState } from "react";
import Brand from "../Brand/Brand";
import "./NavBar.css";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Certifications", "#certifications"],
];

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
        {links.map(([label, href]) => (
          <a
            href={href}
            className={`nav-link${label === "Home" ? " active" : ""}`}
            onClick={closeMenu}
            key={label}
          >
            {label}
          </a>
        ))}
         <a href="#contact" className="nav-cta" onClick={closeMenu}>
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </a>
      </div>
    </nav>
  );
}

export default NavBar;
