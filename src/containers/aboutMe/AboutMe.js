import React from "react";
import {Fade} from "react-reveal";
import {
  FiCalendar,
  FiCode,
  FiBriefcase,
  FiAward
} from "react-icons/fi";
import manOnTable from "../../assets/images/manOnTable.svg";
import "./AboutMe.scss";

const stats = [
  {
    value: "B.Tech CSE",
    label: "CGPA 8.32 (2022–2026)",
    icon: FiCalendar
  },
  {
    value: "5+",
    label: "FULL-STACK & AI PROJECTS",
    icon: FiCode
  },
  {
    value: "Web Dev",
    label: "ADMISSION ANYTIME (ERP)",
    icon: FiBriefcase
  },
  {
    value: "1st Place",
    label: "SIH 2025 HACKATHON",
    icon: FiAward
  }
];

export default function AboutMe() {
  return (
    <section className="about-me-section" id="about">
      <Fade bottom duration={1000} distance="20px">
        <div className="about-me-container">
          <h2 className="about-me-heading">
            <span className="heading-bracket">&lt; </span>
            About Me
            <span className="heading-bracket"> /&gt;</span>
          </h2>

          <div className="about-me-content">
            <div className="about-me-left">
              <div className="about-me-illustration">
                <img src={manOnTable} alt="Developer at desk" />
              </div>

              <div className="about-me-bio-card">
                <p className="about-me-bio-text">
                  <span className="bio-comment">{"// "}</span>
                  Web Developer at Admission Anytime working on a B2B Student
                  ERP Portal, and B.Tech CSE graduate (CGPA 8.32). Experienced
                  with the MERN Stack (React.js, Node.js, Express.js, MongoDB),
                  MySQL, Java, C, and Google Gemini API integrations.
                </p>
              </div>
            </div>

            <div className="about-me-right">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div className="about-stat-item" key={index}>
                    <div className="about-stat-info">
                      <span className="about-stat-value">{stat.value}</span>
                      <span className="about-stat-label">{stat.label}</span>
                    </div>
                    <div className="about-stat-icon">
                      <IconComponent />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Fade>
    </section>
  );
}
