import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { motion, useReducedMotion } from "motion/react";
import { FaGraduationCap } from "react-icons/fa";
import SectionHeading from "../SectionHeading/SectionHeading";
import "./education.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const education = [
  {
    period: "Sep 2020 – Jun 2024",
    title: "High school",
    degree: "Baccalaureate in Computer Science",
    institution: "Dar El Amen Secondary School",
    location: "Kairouan, Tunisia",
    distinction: "16.93/20, Excellent Mention",
  },
  {
    period: "Sep 2024 – May 2026",
    title: "Prep years",
    degree:
      "Integrated Preparatory Cycle (Mathematics, Physics and Computer Science)",
    institution:
      "Higher Institute of Computer Science and Multimedia of Sfax (ISIMS)",
    location: "Sfax, Tunisia",
  },
  {
    period: "Sep 2026 – Present",
    title: "Engineering",
    degree: "Engineering Cycle in Software Engineering",
    institution:
      "Higher Institute of Computer Science and Multimedia of Sfax (ISIMS)",
    location: "Sfax, Tunisia",
    coursework:
      "Advanced Algorithms and Complexity, Advanced Operating Systems, Data Modeling, Information Systems, Big Data Architecture and Programming, UI/UX Design",
  },
];

const stepDelays = [0.04, 0.9, 1.72];

const mobileLineVariants = {
  hidden: { pathLength: 0 },
  visible: (index) => ({
    pathLength: 1,
    transition: {
      duration: 0.82,
      delay: index * 0.82,
      ease: "linear",
    },
  }),
};

const mobileDotVariants = {
  hidden: { cx: 20, cy: 0, opacity: 0 },
  visible: (index) => ({
    cx: [20, 15, 20, 25, 20],
    cy: [0, 20, 42, 69, 100],
    opacity: [0, 1, 1, 1, 0],
    transition: {
      duration: 0.82,
      delay: index * 0.82,
      ease: "linear",
    },
  }),
};

const entryVariants = {
  hidden: {},
  visible: {},
  hover: {},
};

const copyVariants = {
  hidden: {},
  visible: {},
  hover: {
    y: -6,
    transition: { duration: 0.18, ease: "easeOut" },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: ({ step, order }) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      delay: stepDelays[step] + 0.14 + order * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
  hover: { opacity: 1, y: 0 },
};

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.55 },
  visible: (index) => ({
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 330,
      damping: 15,
      delay: stepDelays[index],
    },
  }),
  hover: {
    scale: 1.16,
    transition: { type: "spring", stiffness: 420, damping: 18 },
  },
};

const capVariants = {
  hidden: { opacity: 0, y: -36, scale: 0.8 },
  visible: {
    opacity: 1,
    y: [-36, 7, -4, 0],
    scale: [0.8, 1, 1, 1],
    transition: {
      duration: 0.72,
      delay: 1.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Education() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;
  const timelineRef = useRef(null);
  const timelineAnimationRef = useRef(null);
  const animationStartedRef = useRef(false);
  const trailInitial = reduceMotion ? false : { opacity: 0 };
  const trailWhileInView = reduceMotion ? undefined : { opacity: 1 };
  const trailTransition = {
    duration: reduceMotion ? 0 : 0.3,
    delay: reduceMotion ? 0 : 1.9,
    ease: "easeOut",
  };
  const mobileTrailTransition = {
    duration: reduceMotion ? 0 : 0.3,
    delay: reduceMotion ? 0 : 1.9,
    ease: "easeOut",
  };

  const { contextSafe } = useGSAP(
    () => {
      const timeline = timelineRef.current;
      const mainPath = timeline?.querySelector(".education-line--desktop-main");
      const currentGlow = timeline?.querySelector(
        ".education-current-glow:not(.education-current-glow--mobile)",
      );

      if (!mainPath || !currentGlow) {
        console.error("Unable to initialize the desktop education timeline.");
        return;
      }

      animationStartedRef.current = false;
      gsap.set(mainPath, { drawSVG: reduceMotion ? "100%" : "0%" });
      gsap.set(currentGlow, {
        opacity: reduceMotion ? 1 : 0,
        scale: 1,
        transformOrigin: "50% 50%",
      });
    },
    {
      scope: timelineRef,
      dependencies: [reduceMotion],
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    if (reduceMotion) return undefined;

    const timeline = timelineRef.current;
    const mainPath = timeline?.querySelector(".education-line--desktop-main");
    const currentGlow = timeline?.querySelector(
      ".education-current-glow:not(.education-current-glow--mobile)",
    );

    if (!timeline || !mainPath || !currentGlow) {
      console.error("Unable to observe the desktop education timeline.");
      return undefined;
    }

    const startAnimation = contextSafe(() => {
      if (animationStartedRef.current) return;
      animationStartedRef.current = true;
      timelineAnimationRef.current = gsap
        .timeline()
        .to(mainPath, { drawSVG: "100%", duration: 1.9, ease: "none" })
        .to(
          currentGlow,
          { opacity: 1, duration: 0.3, ease: "power1.out" },
          1.9,
        );
    });

    const desktopQuery = window.matchMedia("(min-width: 851px)");
    let observer = null;
    const observeWhenDesktop = () => {
      observer?.disconnect();

      if (!desktopQuery.matches) {
        timelineAnimationRef.current?.kill();
        timelineAnimationRef.current = null;
        animationStartedRef.current = false;
        gsap.set(mainPath, { drawSVG: "0%" });
        gsap.set(currentGlow, {
          opacity: 0,
          scale: 1,
          transformOrigin: "50% 50%",
        });
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            startAnimation();
          }
        },
        { threshold: 0.2 },
      );
      observer.observe(timeline);
    };

    observeWhenDesktop();
    desktopQuery.addEventListener("change", observeWhenDesktop);

    return () => {
      desktopQuery.removeEventListener("change", observeWhenDesktop);
      observer?.disconnect();
      timelineAnimationRef.current?.kill();
      timelineAnimationRef.current = null;
      animationStartedRef.current = false;
    };
  }, [contextSafe, reduceMotion]);

  return (
    <section id="education" className="education" aria-labelledby="education-title">
      <div className="education-container">
        <header className="education-heading">
          <SectionHeading
            id="education-title"
            first="Education"
            accentColor="pink"
            align="center"
          />
        </header>

        <div
          ref={timelineRef}
          className="education-timeline"
        >
          <svg
            className="education-curve education-curve--desktop"
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="education-line education-line--desktop-main"
              d="M9 255 C190 255 220 180 420 180 C590 180 610 100 830 100"
            />
            <motion.g
              initial={trailInitial}
              whileInView={trailWhileInView}
              viewport={{ once: true, amount: 0.05 }}
              transition={trailTransition}
            >
              <path
                className="education-line education-line--trail"
                d="M830 100 C970 100 1020 20 1185 20"
              />
            </motion.g>
            <circle
              className="education-current-glow"
              cx={830}
              cy={100}
              r={10}
              opacity={reduceMotion ? 1 : 0}
            />
            <motion.circle
              className="education-desktop-point"
              cx={830}
              cy={100}
              r={8}
              custom={education.length - 1}
              variants={nodeVariants}
            />
          </svg>
          {education.map((entry, index) => (
            <motion.article
              className={`education-entry education-entry-${index + 1}`}
              key={entry.period}
              custom={index}
              variants={entryVariants}
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "visible"}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={reduceMotion ? undefined : "hover"}
              whileTap={reduceMotion ? undefined : "hover"}
            >
              <motion.svg
                className="education-mobile-curve"
                viewBox="0 0 40 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {index === education.length - 1 ? (
                  <motion.g
                    initial={trailInitial}
                    whileInView={trailWhileInView}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={mobileTrailTransition}
                  >
                    <path
                      className="education-mobile-line education-mobile-line--trail"
                      d="M20 0 C2 25 38 55 20 100"
                    />
                  </motion.g>
                ) : (
                  <motion.path
                    className="education-mobile-line"
                    d="M20 0 C2 25 38 55 20 100"
                    custom={index}
                    variants={mobileLineVariants}
                  />
                )}
                {index < education.length - 1 && !reduceMotion && (
                  <motion.circle
                    className="education-mobile-dot"
                    cx={20}
                    cy={100}
                    r={3}
                    custom={index}
                    variants={mobileDotVariants}
                  />
                )}
              </motion.svg>
              {index === education.length - 1 && (
                <motion.svg
                  className="education-current-marker education-current-marker--mobile"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <circle
                    className="education-current-glow education-current-glow--mobile"
                    cx={10}
                    cy={10}
                    r={9}
                  />
                  <motion.circle
                    className="education-mobile-point"
                    cx={10}
                    cy={10}
                    r={8}
                    custom={index}
                    variants={nodeVariants}
                  />
                </motion.svg>
              )}
              {index < education.length - 1 && (
                <motion.span
                  className="education-node"
                  aria-hidden="true"
                  custom={index}
                  variants={nodeVariants}
                />
              )}
              {index === education.length - 1 && (
                <motion.span
                  className="education-cap"
                  aria-hidden="true"
                  inherit={false}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView={reduceMotion ? undefined : "visible"}
                  viewport={{ once: true, amount: 0.12 }}
                  variants={capVariants}
                >
                  <FaGraduationCap />
                </motion.span>
              )}
              <motion.div
                className="education-copy"
                variants={copyVariants}
              >
                <motion.p
                  className="education-period"
                  custom={{ step: index, order: 0 }}
                  variants={textVariants}
                >
                  {entry.period}
                </motion.p>
                <motion.h3
                  custom={{ step: index, order: 1 }}
                  variants={textVariants}
                >
                  {entry.title}
                </motion.h3>
                <motion.p
                  className="education-degree"
                  custom={{ step: index, order: 2 }}
                  variants={textVariants}
                >
                  <strong>{entry.degree}</strong>
                </motion.p>
                <motion.p
                  className="education-institution"
                  custom={{ step: index, order: 3 }}
                  variants={textVariants}
                >
                  {entry.institution}
                </motion.p>
                <motion.p
                  className="education-location"
                  custom={{ step: index, order: 4 }}
                  variants={textVariants}
                >
                  {entry.location}
                </motion.p>
                {entry.distinction && (
                  <motion.p
                    className="education-distinction"
                    custom={{ step: index, order: 5 }}
                    variants={textVariants}
                  >
                    {entry.distinction}
                  </motion.p>
                )}
                {entry.coursework && (
                  <motion.p
                    className="education-coursework"
                    custom={{ step: index, order: 5 }}
                    variants={textVariants}
                  >
                    <strong>Coursework:</strong> {entry.coursework}
                  </motion.p>
                )}
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
