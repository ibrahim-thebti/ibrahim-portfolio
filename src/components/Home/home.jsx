import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { FaReact } from "react-icons/fa";
import ibrahimThebti from "../../images/pfp.png";
import lanyardFront from "../../images/lanyard/front.png";
import lanyardBack from "../../images/lanyard/back.png";
import strapDark from "../../images/lanyard/strap-dark.png";
import strapLight from "../../images/lanyard/strap-light.png";
import cv from "../../documents/Ibrahim_Thebti_CV.pdf";
import "./home.css";

let idLanyardModule;
const loadIdLanyard = () => {
  if (!idLanyardModule) idLanyardModule = import("./IdLanyard");
  return idLanyardModule;
};
const IdLanyard = lazy(loadIdLanyard);

const hasWebGL = () => Boolean(document.createElement("canvas").getContext("webgl2"));

function Home({ isReady = true }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardRef, animate] = useAnimate();
  const lanyardImagePreloads = useRef([]);
  const [canUse3d] = useState(hasWebGL);
  const hasDraggedCard = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;
  const isMobile = window.matchMedia("(max-width: 750px)").matches;
  const cardDragConstraints = isMobile
    ? { top: -10, bottom: 10, left: -8, right: 8 }
    : { top: -20, bottom: 20, left: -24, right: 24 };
  const swing = isMobile
    ? [-3, 2.4, -1.8, 1.2, -0.8, 0.4, 0]
    : [-8, 6, -4.8, 3.8, -2.8, 2, -1, 0];

  useEffect(() => {
    if (!canUse3d || reduceMotion) return;

    void loadIdLanyard().catch((error) => {
      console.error("The 3D lanyard could not be preloaded.", error);
    });
    lanyardImagePreloads.current = [
      lanyardFront,
      lanyardBack,
      strapDark,
      strapLight,
    ].map((source) => {
      const image = new Image();
      image.src = source;
      return image;
    });
  }, [canUse3d, reduceMotion]);

  const classicCard = (
    <motion.div
      className="photo-section"
      initial={reduceMotion ? false : { opacity: 0, y: -48, rotate: swing[0] }}
      animate={{ opacity: 1, y: 0, rotate: reduceMotion ? 0 : swing }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              opacity: { duration: 0.5 },
              y: { type: "spring", stiffness: 90, damping: 13 },
              rotate: { duration: 0.9, ease: "easeInOut" },
            }
      }
    >
      <span className="lanyard" aria-hidden="true">
        <span className="lanyard-clip" />
      </span>
      <motion.button
        type="button"
        className={`id-card ${isFlipped ? "is-flipped" : ""}`}
        ref={cardRef}
        aria-label={
          isFlipped
            ? "Show the front of Ibrahim Thebti's ID card"
            : "Show the back of Ibrahim Thebti's ID card"
        }
        aria-pressed={isFlipped}
        onPointerDown={() => {
          hasDraggedCard.current = false;
        }}
        onDragStart={() => {
          hasDraggedCard.current = true;
        }}
        onClick={() => {
          if (hasDraggedCard.current) {
            hasDraggedCard.current = false;
            return;
          }

          setIsFlipped((flipped) => !flipped);
        }}
        onDragEnd={() =>
          animate(
            cardRef.current,
            { x: 0, y: 0 },
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 360, damping: 24 },
          )
        }
        drag
        dragConstraints={cardDragConstraints}
        dragElastic={0.16}
        dragMomentum={false}
        dragTransition={{ bounceStiffness: 360, bounceDamping: 24 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      >
        <span className="id-card-inner">
          <span className="id-card-face id-card-front" aria-hidden={isFlipped}>
            <span className="id-card-topline">
              <span>ALL ACCESS</span>
              <span>NO. 026</span>
            </span>
            <img
              src={ibrahimThebti}
              alt=""
              className="profile-photo"
              draggable="false"
            />
            <span className="id-card-name">Ibrahim Thebti</span>
            <span className="id-card-caption">Software Engineering Student</span>
            <span className="id-card-barcode" aria-hidden="true" />
            <span className="id-card-prompt">TAP TO FLIP</span>
          </span>
          <span className="id-card-face id-card-back" aria-hidden={!isFlipped}>
            <span className="id-card-topline">
              <span>BUILDING, LEARNING, SOLVING.</span>
              <span>BT</span>
            </span>
            <span className="id-card-back-title">Ibrahim Thebti</span>
            <span className="id-card-back-role">
              Software Engineering Student &amp; Web Developer
            </span>
            <span className="id-card-back-footer">
              <span>WEB DEVELOPMENT</span>
              <span>PROBLEM SOLVING</span>
              <span>AI</span>
            </span>
            <span className="id-card-barcode" aria-hidden="true" />
            <span className="id-card-prompt">TAP TO FLIP</span>
          </span>
        </span>
      </motion.button>
      <p className="photo-caption">building, learning, solving.</p>
    </motion.div>
  );

  let heroVisual;
  if (canUse3d && !reduceMotion) {
    heroVisual = isReady ? (
      <Suspense fallback={<div className="hero-lanyard" />}>
        <IdLanyard />
      </Suspense>
    ) : (
      <div className="hero-lanyard" aria-hidden="true" />
    );
  } else {
    heroVisual = isReady ? (
      classicCard
    ) : (
      <div className="photo-section hero-visual-placeholder" aria-hidden="true" />
    );
  }

  return (
    <section
      id="home"
      className={`home ${isReady ? "home--ready" : "home--waiting"}`}
    >
      <div className="home-content">
        <div className="hero-text">
          <p className="hero-greeting">
            <span>&lt;hello name=</span> "Ibrahim" <span>&gt;</span>
          </p>
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="hero-first-name" aria-hidden="true">
                {Array.from("Ibrahim").map((letter, index) => (
                  <span className="hero-letter-mask" key={`first-${index}`}>
                    <span className="hero-letter">{letter}</span>
                  </span>
                ))}
              </span>
              <span className="hero-last-name" aria-hidden="true">
                {Array.from("Thebti").map((letter, index) => (
                  <span className="hero-letter-mask" key={`last-${index}`}>
                    <span className="hero-letter">{letter}</span>
                  </span>
                ))}
              </span>
              <span className="hero-sr-name">Ibrahim Thebti</span>
            </h1>
            <p className="hero-role">
              Software Engineering <span>Student</span> &amp; Web Developer
            </p>
          </div>

          <div className="hero-details">
            <p className="hero-intro">
              I enjoy turning ideas into real things through code. I&apos;m
              passionate about web development, problem solving, and exploring
              the world of AI.
            </p>
            <p className="hero-focus">
              <span>const</span> focus = [&quot;Web&quot;, &quot;Problem
              Solving&quot;, &quot;AI&quot;];
            </p>

            <div className="hero-skills" aria-label="Featured skills">
              <div className="hero-skill">
                <FaReact aria-hidden="true" />
                <span>React</span>
              </div>
              <div className="hero-skill">
                <span className="skill-initial">JS</span>
                <span>JavaScript</span>
              </div>
              <div className="hero-skill">
                <span className="skill-initial">PY</span>
                <span>Problem Solving</span>
              </div>
              <div className="hero-skill">
                <span className="skill-initial">AI</span>
                <span>AI</span>
              </div>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore my work →
              </a>
              <a href="#contact" className="secondary-btn">
                Let&apos;s connect
              </a>
              <a
                href={cv}
                className="secondary-btn"
                download="Ibrahim_Thebti_CV.pdf"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>

        {heroVisual}
      </div>
      <span className="hero-spark" aria-hidden="true">✳</span>
    </section>
  );
}

export default Home;
