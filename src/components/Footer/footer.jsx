import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Brand from "../Brand/Brand";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Brand className="footer-brand" />
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-socials" aria-label="Social links">
          <a
            href="https://github.com/ibrahim-thebti"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://instagram.com/ibrahimthebty"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.linkedin.com/in/ibrahim-thebti"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">
          © 2027 Ibrahim Thebti — All rights reserved.
        </p>
        <a className="footer-privacy-link" href="/privacy.html">
          Privacy
        </a>
      </div>
    </footer>
  );
}

export default Footer;
