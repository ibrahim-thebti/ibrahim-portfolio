import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import SectionHeading from "../SectionHeading/SectionHeading";
import "./projects.css";
import project1 from "../../images/projects/project1.png";
import project2 from "../../images/projects/project2.png";
import project3 from "../../images/projects/project3.png";
import project4 from "../../images/projects/project4.png";
import project5 from "../../images/projects/project5.png";

const projects = [
  {
    number: "01",
    title: "Olive Connect",
    type: "Cooperative platform",
    image: project5,
    description:
      "OliveConnect is a web platform for an olive cooperative that lets members declare harvests, track collections and monitor orchard status on an interactive map.",
    technologies: ["React", "Java", "XML / XSD", "BaseX"],
    github: "https://github.com/ibrahim-thebti/oliveConnect",
    demo: "https://oliveconnect.vercel.app/",
  },
  {
    number: "02",
    title: "BacTN Calculator",
    type: "Student calculator",
    image: project1,
    description:
      "A web application that calculates BAC averages and scores, helping students quickly evaluate their baccalaureate results through a simple and user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ibrahim-thebti/TN-BAC-Average-and-Score-Calculate",
    demo: "https://ibrahim-thebti.github.io/BacTN-Calculator/",
  },
  {
    number: "03",
    title: "Emotion Classifier",
    type: "AI classifier",
    image: project2,
    description:
      "Emotion Classifier is a web application that uses the Gemini API to analyze facial expressions and infer emotions.",
    technologies: ["Python", "API", "React", "Prompt Engineering"],
    github: "https://github.com/ibrahim-thebti/emotion-detection-frontend",
    demo: "https://emotion-detection-bt.vercel.app/",
  },
  {
    number: "04",
    title: "Weather Forecasts",
    type: "Weather app",
    image: project3,
    description:
      "A responsive weather forecast app that uses an API to fetch real-time weather data and display current conditions, temperature, and forecasts for different locations.",
    technologies: ["HTML", "CSS", "API", "JavaScript"],
    github: "https://github.com/ibrahim-thebti/Weather-Forecasts",
    demo: "https://weatherapp.freedev.app/",
  },
  {
    number: "05",
    title: "Calculator",
    type: "Calculator",
    image: project4,
    description:
      "A simple and responsive calculator built with HTML, CSS, and JavaScript, supporting basic arithmetic operations with a clean and intuitive interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ibrahim-thebti/Calculator",
    demo: "https://ibrahim-thebti.github.io/Calculator/",
  },
];

const featuredOrder = projects.map((project) => project.number);
const projectByNumber = new Map(projects.map((project) => [project.number, project]));

function ProjectCard({
  project,
  index,
  reduceMotion,
  expanded,
  onToggleDetails,
}) {
  const handleSpotlight = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spotlight-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spotlight-y",
      `${event.clientY - bounds.top}px`,
    );
  };

  return (
    <motion.article
      className="project-card"
      layout
      onPointerMove={handleSpotlight}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--spotlight-x");
        event.currentTarget.style.removeProperty("--spotlight-y");
      }}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 36, rotate: index % 2 === 0 ? 2 : -2 }
      }
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        layout: reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 360, damping: 32 },
        opacity: {
          duration: reduceMotion ? 0 : 0.65,
          delay: reduceMotion ? 0 : index * 0.07,
        },
        y: {
          type: "spring",
          stiffness: reduceMotion ? 1000 : 120,
          damping: reduceMotion ? 100 : 22,
        },
        rotate: {
          type: "spring",
          stiffness: reduceMotion ? 1000 : 140,
          damping: reduceMotion ? 100 : 24,
        },
      }}
    >
      <span
        className={`project-sticker project-sticker--${index % 2 === 0 ? "gold" : "pink"}`}
      >
        {project.type}
      </span>
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} project screenshot`}
          loading="lazy"
        />
      </div>
      <div className="project-content">
        <div className="project-card-heading">
          <h3>{project.title}</h3>
        </div>
        <button
          type="button"
          className="project-details-toggle"
          aria-expanded={expanded}
          aria-controls={`project-details-${project.number}`}
          onClick={() => onToggleDetails(project.number)}
        >
          {expanded ? "Hide details" : "Show details"}
        </button>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={`project-details-${project.number}`}
              className="project-details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 280, damping: 30 }
              }
            >
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className="project-links">
                {project.demo && (
                  <a
                    href={project.demo}
                    aria-label={`View ${project.title} live project`}
                  >
                    Live <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;
  const [projectOrder, setProjectOrder] = useState(featuredOrder);
  const [sortMode, setSortMode] = useState("featured");
  const [expandedProjects, setExpandedProjects] = useState(
    () => new Set(featuredOrder),
  );
  const [undoAction, setUndoAction] = useState(null);
  const undoTimerRef = useRef(null);
  const undoIdRef = useRef(0);

  const orderedProjects = projectOrder
    .map((projectNumber) => projectByNumber.get(projectNumber))
    .filter(Boolean);

  const captureSnapshot = () => ({
    projectOrder: [...projectOrder],
    sortMode,
  });

  const showUndo = (snapshot, label) => {
    window.clearTimeout(undoTimerRef.current);
    const id = undoIdRef.current + 1;
    undoIdRef.current = id;
    setUndoAction({ ...snapshot, id, label });
    undoTimerRef.current = window.setTimeout(() => {
      setUndoAction((current) => (current?.id === id ? null : current));
    }, 5000);
  };

  useEffect(
    () => () => window.clearTimeout(undoTimerRef.current),
    [],
  );

  const handleSort = (nextMode) => {
    if (nextMode === sortMode) return;
    const snapshot = captureSnapshot();
    const nextOrder =
      nextMode === "alphabetical"
        ? projects
            .slice()
            .sort((first, second) => first.title.localeCompare(second.title))
            .map((project) => project.number)
        : featuredOrder;

    setSortMode(nextMode);
    setProjectOrder(nextOrder);
    showUndo(snapshot, "Project sort changed");
  };

  const handleUndo = () => {
    if (!undoAction) return;
    window.clearTimeout(undoTimerRef.current);
    setProjectOrder(undoAction.projectOrder);
    setSortMode(undoAction.sortMode);
    setUndoAction(null);
  };

  const handleToggleDetails = (projectNumber) => {
    setExpandedProjects((current) => {
      const next = new Set(current);
      if (next.has(projectNumber)) next.delete(projectNumber);
      else next.add(projectNumber);
      return next;
    });
  };

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="projects-container">
        <header className="projects-heading">
          <SectionHeading
            id="projects-title"
            first="Things I've"
            accent="built."
            accentColor="pink"
            align="left"
          />
          <div className="projects-divider" aria-hidden="true" />
          <p className="projects-intro">
            A collection of projects where I put my knowledge into practice,
            experiment with new technologies, and solve real problems.
          </p>
        </header>

        <div className="projects-toolbar">
          <div className="project-sort-controls" role="group" aria-label="Sort projects">
            <span>Sort:</span>
            <button
              type="button"
              aria-pressed={sortMode === "featured"}
              onClick={() => handleSort("featured")}
            >
              Featured
            </button>
            <button
              type="button"
              aria-pressed={sortMode === "alphabetical"}
              onClick={() => handleSort("alphabetical")}
            >
              A to Z
            </button>
          </div>
        </div>

        <div className="projects-list">
          {orderedProjects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              reduceMotion={reduceMotion}
              expanded={expandedProjects.has(project.number)}
              onToggleDetails={handleToggleDetails}
            />
          ))}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {undoAction && (
          <motion.div
            key={undoAction.id}
            className="projects-undo-toast"
            role="status"
            aria-live="polite"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 360, damping: 30 }
            }
          >
            <span>{undoAction.label}</span>
            <button type="button" onClick={handleUndo}>
              Undo
            </button>
            {!reduceMotion && (
              <motion.span
                className="projects-undo-progress"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 5, ease: "linear" }}
                aria-hidden="true"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
