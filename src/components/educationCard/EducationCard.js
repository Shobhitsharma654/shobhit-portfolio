import React from "react";
import {motion} from "framer-motion";
import {FiCalendar, FiMapPin, FiAward} from "react-icons/fi";
import "./EducationCard.scss";

export default function EducationCard({
  school,
  index = 0,
  accentColor = "#10b981"
}) {
  const cardNum = `[${String(index + 1).padStart(2, "0")}]`;

  return (
    <motion.div
      className="education-card"
      style={{"--edu-accent": accentColor}}
      whileHover={{y: -6, boxShadow: "0 10px 28px rgba(16, 185, 129, 0.15)"}}
      whileTap={{y: 1, scale: 0.99}}
      transition={{type: "spring", stiffness: 320, damping: 22}}
    >
      <span className="edu-index">{cardNum}</span>

      <h3 className="edu-school-name">
        <span className="edu-bracket">&lt; </span>
        {school.schoolName}
        <span className="edu-bracket"> /&gt;</span>
      </h3>

      <div className="edu-meta">
        {school.duration && (
          <span className="edu-meta-item">
            <FiCalendar className="edu-meta-icon" />
            <span>{school.duration}</span>
          </span>
        )}
        {school.location && (
          <span className="edu-meta-item">
            <FiMapPin className="edu-meta-icon" />
            <span>{school.location}</span>
          </span>
        )}
      </div>

      <div className="edu-degree-box">
        {school.subHeader && (
          <p className="edu-degree-line">
            <span className="edu-label">DEGREE: </span>
            <span className="edu-value">{school.subHeader}</span>
          </p>
        )}
        {school.desc && (
          <p className="edu-degree-line">
            <span className="edu-label">MINOR: </span>
            <span className="edu-value">{school.desc}</span>
          </p>
        )}
      </div>

      {school.descBullets && school.descBullets.length > 0 && (
        <div className="edu-highlights">
          <div className="edu-highlights-title">
            <FiAward className="edu-highlights-icon" />
            <span>HIGHLIGHTS</span>
          </div>
          <ul className="edu-highlights-list">
            {school.descBullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
