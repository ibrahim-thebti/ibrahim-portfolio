import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import SectionHeading from "../SectionHeading/SectionHeading.jsx";
import ibrahimPhoto from "../../images/pfp.png";
import "./about.css";

const STATEMENT = "I enjoy building for the web, solving problems, and learning.";
const HIGHLIGHT_CLASSES = new Map([
  ["building", "about-highlight--pink"],
  ["solving", "about-highlight--gold"],
  ["learning", "about-highlight--pink"],
]);
const CODE_TEXT = `while (learning) {
  build();
  solve();
  improve();
}`;
const ABOUT_CARDS = [
  {
    title: "Web Development",
    description: "Building modern, responsive and user-friendly web experiences.",
    tone: "dark",
    rotation: -1.5,
  },
  {
    title: "Problem Solving",
    description: "Enjoying algorithms, logical thinking and tackling challenging problems.",
    tone: "pink",
    rotation: 1.4,
  },
  {
    title: "AI Enthusiast",
    description:
      "Exploring artificial intelligence and discovering how intelligent systems can solve real problems.",
    tone: "gold",
    rotation: -1.1,
  },
];

function StatementWord({ children }) {
  const normalizedWord = children.replace(/[.,:]/g, "");
  const highlightClass = HIGHLIGHT_CLASSES.get(normalizedWord);

  return (
    <span className={highlightClass ? `about-highlight ${highlightClass}` : undefined}>
      {children}{" "}
    </span>
  );
}

function LearningCode({ reduceMotion }) {
  const codeRef = useRef(null);
  const hasStarted = useRef(false);
  const isInView = useInView(codeRef, { once: true, amount: 0.35 });
  const [typedCode, setTypedCode] = useState(reduceMotion ? CODE_TEXT : "");

  useEffect(() => {
    if (!isInView || hasStarted.current || reduceMotion) {
      return undefined;
    }

    hasStarted.current = true;

    let position = 0;
    const typingTimer = window.setInterval(() => {
      position += 1;
      setTypedCode(CODE_TEXT.slice(0, position));

      if (position >= CODE_TEXT.length) {
        window.clearInterval(typingTimer);
      }
    }, 18);

    return () => {
      window.clearInterval(typingTimer);

      if (position < CODE_TEXT.length) {
        hasStarted.current = false;
      }
    };
  }, [isInView, reduceMotion]);

  const displayedCode = reduceMotion ? CODE_TEXT : typedCode;

  return (
    <motion.div
      ref={codeRef}
      className="about-code"
      initial={reduceMotion ? false : { opacity: 0, y: 12, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: -2 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
    >
      <div className="about-code-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <pre aria-label={CODE_TEXT}>
        <code aria-hidden="true">{displayedCode}</code>
        {displayedCode.length < CODE_TEXT.length && !reduceMotion && (
          <span className="about-code-caret" aria-hidden="true" />
        )}
      </pre>
    </motion.div>
  );
}

function About() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;
  const [pausedCard, setPausedCard] = useState(null);

  useEffect(() => {
    const resumeOnOutsidePointer = (event) => {
      if (event.target instanceof Element && event.target.closest(".about-card")) {
        return;
      }

      setPausedCard(null);
    };

    document.addEventListener("pointerdown", resumeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", resumeOnOutsidePointer);
  }, []);

  return (
    <section id="about" className="about" aria-labelledby="about-section-heading">
      <div className="about-container">
        <div className="about-feature">
          <header>
            <SectionHeading
              id="about-section-heading"
              first="A little bit"
              accent="about me."
              accentColor="pink"
              align="center"
            />
          </header>

          <motion.h2
            id="about-statement"
            className="reveal-heading"
            aria-label={STATEMENT}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
          >
            {STATEMENT.split(" ").map((word, index) => (
              <StatementWord key={`${word}-${index}`}>{word}</StatementWord>
            ))}
          </motion.h2>

          <motion.h3
            className="about-signature"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.08 }}
          >
            <span>Ibrahim</span>
            <span className="about-portrait">
              <img src={ibrahimPhoto} alt="Portrait of Ibrahim Thebti" />
            </span>
            <span>Thebti</span>
          </motion.h3>
        </div>

        <div className="about-middle">
          <motion.div
            className="about-text"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
          >
            <p>
              My approach is simple: understand how things work, break
              difficult problems into smaller pieces, and build something
              that actually works.
            </p>
            <p>
              I&apos;m particularly interested in{" "}
              <span className="about-highlight about-highlight--pink">
                web development
              </span>
              ,{" "}
              <span className="about-highlight about-highlight--gold">
                competitive programming
              </span>
              , and{" "}
              <span className="about-highlight about-highlight--pink">
                artificial intelligence
              </span>
              . I enjoy exploring new technologies, experimenting with ideas,
              and finding problems worth solving.
            </p>
          </motion.div>

          <LearningCode reduceMotion={reduceMotion} />
        </div>

        <div className="about-cards">
          {ABOUT_CARDS.map((card, index) => (
            <motion.article
              className={`about-card about-card--${card.tone}${
                pausedCard === card.title ? " is-paused" : ""
              }`}
              key={card.title}
              tabIndex={0}
              onClick={() =>
                setPausedCard((current) => (current === card.title ? null : card.title))
              }
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 14, rotate: card.rotation * 1.6 }
              }
              whileInView={{ opacity: 1, y: 0, rotate: card.rotation }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.07,
              }}
            >
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
