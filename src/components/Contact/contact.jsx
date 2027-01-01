import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiCheck, FiCopy } from "react-icons/fi";
import SectionHeading from "../SectionHeading/SectionHeading";
import "./contact.css";

function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const resetCopyTimerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;

  useEffect(
    () => () => window.clearTimeout(resetCopyTimerRef.current),
    [],
  );

  const copyEmail = async () => {
    window.clearTimeout(resetCopyTimerRef.current);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.");
      }
      await navigator.clipboard.writeText("ibrahimthebty@gmail.com");
      window.clearTimeout(resetCopyTimerRef.current);
      setCopied(true);
      setCopyStatus("Email address copied.");
      resetCopyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        setCopyStatus("");
      }, 2000);
    } catch (error) {
      console.error("The email address could not be copied.", error);
      setCopied(false);
      setCopyStatus(
        "Copy failed. Select the email address above and copy it.",
      );
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <SectionHeading
          first="Let's build"
          accent="something together."
          accentColor="gold"
          align="center"
        />
        <p className="contact-description">
          Have an idea, an opportunity, or just want to talk about software and
          technology? Feel free to reach out.
        </p>
        <p className="contact-email-hint">
          Want to get in touch? Click my email to send me a message.
        </p>

        <div className="contact-email-row">
          <a className="contact-email" href="mailto:ibrahimthebty@gmail.com">
            ibrahimthebty@gmail.com
          </a>
          <button
            type="button"
            className={`email-copy-button${copied ? " is-copied" : ""}`}
            onClick={copyEmail}
            aria-label={copied ? "Email address copied" : "Copy email address"}
            aria-describedby="email-copy-status"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                className="email-copy-icon"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.65, rotate: -35 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.65, rotate: 35 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 440, damping: 22 }
                }
                aria-hidden="true"
              >
                {copied ? <FiCheck /> : <FiCopy />}
              </motion.span>
            </AnimatePresence>
            <span className="email-copy-label">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>
        <p
          id="email-copy-status"
          className="email-copy-status"
          role="status"
          aria-live="polite"
        >
          {copyStatus}
        </p>

        <div className="contact-links">
          <a
            href="https://www.linkedin.com/in/ibrahim-thebti"
            target="_blank"
            rel="noreferrer"
            className="contact-social-link"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://github.com/ibrahim-thebti"
            target="_blank"
            rel="noreferrer"
            className="contact-social-link"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div
        className="thank-you-band"
        role="img"
        aria-label="Thank you for visiting"
      >
        <div className="thank-you-track" aria-hidden="true">
          {[0, 1].map((repeat) => (
            <div className="thank-you-group" key={repeat}>
              <span>THANK YOU FOR VISITING!</span>
              <span className="thank-you-star">★</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
