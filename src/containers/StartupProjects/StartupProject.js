import React, {useState} from "react";
import {motion, AnimatePresence} from "framer-motion";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import {FiGithub, FiExternalLink, FiStar} from "react-icons/fi";

const CARD_ACCENTS = ["#10b981", "#06b6d4", "#3b82f6"];
const FILTERS = ["All", "AI & Gemini", "Full-Stack"];

export default function StartupProject() {
  const [activeFilter, setActiveFilter] = useState("All");

  if (!bigProjects.display) {
    return null;
  }

  const filteredProjects = bigProjects.projects.filter(project => {
    if (activeFilter === "All") return true;
    const text = `${project.projectName} ${project.projectDesc} ${(
      project.techStack || []
    ).join(" ")}`.toLowerCase();
    if (activeFilter === "AI & Gemini") {
      return text.includes("ai") || text.includes("gemini");
    }
    if (activeFilter === "Full-Stack") {
      return (
        text.includes("mern") ||
        text.includes("react") ||
        text.includes("express") ||
        text.includes("mongodb")
      );
    }
    return true;
  });

  return (
    <section className="projects-section" id="projects">
      <Fade bottom duration={1000} distance="20px">
        <div className="projects-wrapper">
          <h1 className="projects-heading">
            <span className="heading-bracket">&lt; </span>
            Projects
            <span className="heading-bracket"> /&gt;</span>
          </h1>

          <p className="projects-subtitle">
            <span className="subtitle-comment">{"// "}</span>
            {bigProjects.subtitle ||
              "A collection of projects showcasing full-stack development, AI/ML, and DevOps skills"}
          </p>

          <div className="project-filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map(filter => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <motion.div className="projects-container" layout>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => {
                const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
                const githubLink = project.footerLink?.find(
                  l => l.name.toLowerCase().includes("github") && l.url
                );
                const liveLink = project.footerLink?.find(
                  l => !l.name.toLowerCase().includes("github") && l.url
                );

                return (
                  <motion.div
                    key={project.projectName}
                    layout
                    initial={{opacity: 0, y: 20, scale: 0.97}}
                    animate={{opacity: 1, y: 0, scale: 1}}
                    exit={{opacity: 0, scale: 0.95}}
                    transition={{duration: 0.3, ease: "easeOut"}}
                    className="project-card"
                    style={{"--proj-accent": accent}}
                    whileHover={{y: -6}}
                    whileTap={{scale: 0.99}}
                  >
                    {project.image && (
                      <div className="project-image">
                        <img
                          src={project.image}
                          alt={project.projectName}
                          className="card-image"
                        />
                        <span className="featured-badge">
                          <FiStar className="featured-star" />
                          <span>FEATURED</span>
                        </span>
                      </div>
                    )}

                    <div className="project-detail">
                      <div className="project-title-row">
                        <h5 className="card-title">
                          <span className="title-bracket">&lt; </span>
                          {project.projectName}
                          <span className="title-bracket"> /&gt;</span>
                        </h5>

                        <div className="project-links">
                          {githubLink && (
                            <motion.a
                              href={githubLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="GitHub Repository"
                              whileHover={{y: -2, scale: 1.15}}
                              whileTap={{scale: 0.92}}
                            >
                              <FiGithub />
                            </motion.a>
                          )}
                          {liveLink && (
                            <motion.a
                              href={liveLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Live Project"
                              whileHover={{y: -2, scale: 1.15}}
                              whileTap={{scale: 0.92}}
                            >
                              <FiExternalLink />
                            </motion.a>
                          )}
                        </div>
                      </div>

                      <p className="card-subtitle">{project.projectDesc}</p>

                      {project.techStack && project.techStack.length > 0 && (
                        <div className="project-tech-tags">
                          {project.techStack.map((tech, idx) => (
                            <span key={idx} className="tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {(liveLink || githubLink) && (
                        <div className="project-action-bar">
                          {liveLink && (
                            <a
                              href={liveLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-action-btn primary"
                            >
                              <FiExternalLink />
                              <span>Live Demo</span>
                            </a>
                          )}
                          {githubLink && (
                            <a
                              href={githubLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-action-btn"
                            >
                              <FiGithub />
                              <span>Code</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </Fade>
    </section>
  );
}
