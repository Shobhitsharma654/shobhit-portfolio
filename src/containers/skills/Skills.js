import React, {useEffect, useRef} from "react";
import gsap from "gsap";
import {motion} from "framer-motion";
import "./Skills.scss";
import {skillsSection} from "../../portfolio";
import {Fade} from "react-reveal";
import {
  FiCode,
  FiTerminal,
  FiDatabase,
  FiLayers,
  FiServer,
  FiCpu,
  FiTool
} from "react-icons/fi";

const SKILL_CATEGORIES = [
  {
    title: "Languages",
    accent: "#10b981",
    items: [
      {name: "C", icon: FiCode},
      {name: "Java", icon: FiCode},
      {name: "JavaScript", icon: FiCode},
      {name: "HTML5", icon: FiCode},
      {name: "CSS3", icon: FiLayers},
      {name: "SQL", icon: FiDatabase}
    ]
  },
  {
    title: "Frontend",
    accent: "#3b82f6",
    items: [
      {name: "React.js", icon: FiLayers},
      {name: "HTML5", icon: FiCode},
      {name: "CSS3", icon: FiLayers},
      {name: "Responsive Design", icon: FiLayers},
      {name: "Interactive UI Components", icon: FiLayers}
    ]
  },
  {
    title: "Backend & Databases",
    accent: "#10b981",
    items: [
      {name: "Node.js", icon: FiServer},
      {name: "Express.js", icon: FiServer},
      {name: "RESTful APIs", icon: FiServer},
      {name: "MongoDB", icon: FiDatabase},
      {name: "MySQL", icon: FiDatabase},
      {name: "Google Gemini API", icon: FiCpu}
    ]
  },
  {
    title: "DevOps, Tools & CS Core",
    accent: "#3b82f6",
    items: [
      {name: "Git & GitHub", icon: FiTool},
      {name: "Postman", icon: FiTerminal},
      {name: "Vercel", icon: FiServer},
      {name: "Render", icon: FiServer},
      {name: "OOP", icon: FiCode},
      {name: "Operating Systems", icon: FiCpu},
      {name: "Database Systems", icon: FiDatabase}
    ]
  }
];

export default function Skills() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".skill-category-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out"
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  if (!skillsSection.display) {
    return null;
  }
  return (
    <section className="skills-section" id="skills">
      <Fade bottom duration={1000} distance="20px">
        <div className="skills-wrapper">
          <h1 className="skills-heading">
            <span className="heading-bracket">&lt; </span>
            Skills &amp; Technologies
            <span className="heading-bracket"> /&gt;</span>
          </h1>
          <p className="skills-subtitle">
            <span className="subtitle-comment">{"// "}</span>
            Building responsive web apps, B2B ERP portals, and AI-powered MERN
            applications
          </p>

          <div className="skills-categories-grid" ref={gridRef}>
            {SKILL_CATEGORIES.map((category, idx) => (
              <motion.div
                key={idx}
                className="skill-category-card"
                style={{"--cat-accent": category.accent}}
                whileHover={{y: -5}}
                transition={{type: "spring", stiffness: 300, damping: 22}}
              >
                <h3 className="skill-category-title">
                  <span className="cat-bracket">[ </span>
                  {category.title}
                  <span className="cat-bracket"> ]</span>
                </h3>

                <div className="skill-pills-wrap">
                  {category.items.map((item, i) => {
                    const IconComp = item.icon;
                    return (
                      <motion.span
                        className="skill-pill"
                        key={i}
                        whileHover={{y: -3, scale: 1.05}}
                        whileTap={{y: 2, scale: 0.95}}
                        transition={{type: "spring", stiffness: 400, damping: 18}}
                      >
                        <IconComp className="skill-pill-icon" />
                        <span>{item.name}</span>
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Fade>
    </section>
  );
}
