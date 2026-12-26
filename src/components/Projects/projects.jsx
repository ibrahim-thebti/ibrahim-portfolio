import { motion, useReducedMotion } from "motion/react";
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

function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="projects-container">
        <header className="projects-heading">
          <SectionHeading
            id="projects-title"
            first="Things I've"
            accent="built."
            suffix={`(${String(projects.length).padStart(2, "0")})`}
            accentColor="pink"
            align="left"
          />
          <div className="projects-divider" aria-hidden="true" />
          <p className="projects-intro">
            A collection of projects where I put my knowledge into practice,
            experiment with new technologies, and solve real problems.
          </p>
        </header>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 36, rotate: index % 2 === 0 ? 2 : -2 }
              }
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion ? 0 : index * 0.07,
                ease: [0.22, 1, 0.36, 1],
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
                <h3>{project.title}</h3>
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
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
