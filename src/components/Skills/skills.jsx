import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionHeading from "../SectionHeading/SectionHeading.jsx";
import { FaCss3Alt, FaHtml5, FaJava } from "react-icons/fa";
import {
  SiC,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiLaragon,
  SiPhp,
  SiPostgresql,
  SiPycharm,
  SiPython,
  SiReact,
  SiRender,
  SiVercel,
  SiXml,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import "./skills.css";

const folders = [
  {
    id: "skills-languages",
    title: "Languages",
    tone: "dark",
    kind: "technical",
    items: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "C", icon: SiC },
      { name: "C#", badge: "C#" },
      { name: "PHP", icon: SiPhp },
      { name: "SQL", badge: "SQL" },
      { name: "PL/SQL", badge: "PL" },
      { name: "XML", icon: SiXml },
      { name: "XSD", badge: "XSD" },
    ],
  },
  {
    id: "skills-web-databases",
    title: "Web & Databases",
    tone: "pink",
    kind: "technical",
    items: [
      { name: "React", icon: SiReact },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Java EE", badge: "EE" },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "BaseX", badge: "BaseX" },
    ],
  },
  {
    id: "skills-tools-deployment",
    title: "Tools & Deployment",
    tone: "gold",
    kind: "technical",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Vercel", icon: SiVercel },
      { name: "Render", icon: SiRender },
      { name: "VS Code", icon: VscVscode },
      { name: "PyCharm", icon: SiPycharm },
      { name: "Laragon", icon: SiLaragon },
      { name: "Enterprise Architect", badge: "EA" },
      { name: "IBM CPLEX", badge: "CPLEX" },
    ],
  },
  {
    id: "skills-soft",
    title: "Soft Skills",
    tone: "dark",
    kind: "soft",
  },
  {
    id: "skills-spoken",
    title: "Spoken Languages",
    tone: "pink",
    kind: "spoken",
    items: [
      { name: "Arabic", detail: "Native" },
      { name: "French" },
      { name: "English" },
    ],
  },
];

const softSkills = [
  {
    title: "Teamwork",
    description:
      "Working effectively with others, sharing ideas, and contributing toward common goals.",
  },
  {
    title: "Problem Solving",
    description:
      "Breaking complex problems into smaller steps and finding practical solutions.",
  },
  {
    title: "Time Management",
    description:
      "Organizing tasks and priorities to stay productive and meet deadlines.",
  },
  {
    title: "Communication",
    description:
      "Expressing ideas clearly and listening effectively when working with others.",
  },
  {
    title: "Flexibility & Adaptability",
    description:
      "Adapting quickly to new technologies, environments, and changing requirements.",
  },
  {
    title: "Critical Thinking",
    description:
      "Analyzing information, questioning assumptions, and making thoughtful decisions.",
  },
];

function TechnicalSkillList({ items }) {
  return (
    <ul className="skills-item-grid">
      {items.map(({ name, icon: Icon, badge }) => (
        <li className="skills-item" key={name}>
          <span className="skills-item-mark" aria-hidden="true">
            {Icon ? (
              <Icon className="skills-item-icon" />
            ) : (
              <span className="skills-item-fallback">{badge}</span>
            )}
          </span>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

function FolderContents({ folder }) {
  if (folder.kind === "technical") {
    return <TechnicalSkillList items={folder.items} />;
  }

  if (folder.kind === "soft") {
    return (
      <div className="skills-soft-list">
        {softSkills.map((skill) => (
          <article className="skills-soft-item" key={skill.title}>
            <h4>{skill.title}</h4>
            <p>{skill.description}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <ul className="skills-spoken-list">
      {folder.items.map((language) => (
        <li key={language.name}>
          <span>{language.name}</span>
          {language.detail && <span>{language.detail}</span>}
        </li>
      ))}
    </ul>
  );
}

function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;
  const folderRefs = useRef([]);
  const [tallFolders, setTallFolders] = useState(() => new Set());

  useEffect(() => {
    let frameId;
    const updateTallFolders = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const isMobile = window.matchMedia("(max-width: 750px)").matches;
        const nextTallFolders = new Set();

        if (isMobile) {
          folderRefs.current.forEach((folder, index) => {
            const stickyTop = 122 + index * 10;
            if (
              folder &&
              folder.getBoundingClientRect().height > window.innerHeight - stickyTop
            ) {
              nextTallFolders.add(folders[index].id);
            }
          });
        }

        setTallFolders((current) => {
          const unchanged =
            current.size === nextTallFolders.size &&
            [...nextTallFolders].every((id) => current.has(id));
          return unchanged ? current : nextTallFolders;
        });
      });
    };

    const observer = new ResizeObserver(updateTallFolders);
    folderRefs.current.forEach((folder) => {
      if (folder) {
        observer.observe(folder);
      }
    });
    window.addEventListener("resize", updateTallFolders);
    updateTallFolders();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateTallFolders);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <header className="skills-heading">
          <SectionHeading
            id="skills-heading"
            first="Tools I use"
            accent={"& skills I bring."}
            accentColor="gold"
            align="left"
          />
          <p>
            A combination of technical knowledge and the soft skills I use to
            learn, build, and work with others.
          </p>
        </header>

        <nav className="skills-folder-nav" aria-label="Skill categories">
          {folders.map((folder) => (
            <a
              className={`skills-nav-tab skills-nav-tab--${folder.tone}`}
              href={`#${folder.id}`}
              key={folder.id}
            >
              {folder.title}
            </a>
          ))}
        </nav>

        <div className="skills-folder-stack">
          {folders.map((folder, index) => (
            <motion.article
              aria-labelledby={`${folder.id}-heading`}
              className={`skills-folder skills-folder--${folder.tone}${
                tallFolders.has(folder.id) ? " skills-folder--tall" : ""
              }`}
              id={folder.id}
              key={folder.id}
              ref={(element) => {
                folderRefs.current[index] = element;
              }}
              style={{ "--folder-index": index }}
              initial={reduceMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >
              <span className="skills-folder-tab" aria-hidden="true">
                {folder.title}
              </span>
              <div className="skills-folder-content">
                <div className="skills-folder-heading">
                  <h3 id={`${folder.id}-heading`}>{folder.title}</h3>
                </div>
                <FolderContents folder={folder} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
