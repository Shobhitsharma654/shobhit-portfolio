import React from "react";
import "./SoftwareSkill.scss";
import {skillsSection} from "../../portfolio";

export default function SoftwareSkill() {
  return (
    
      <div className="software-skills-main-div">
          <h2 className="skills-heading">Technical Skills</h2>
        <ul className="tech-list">
          {skillsSection.softwareSkills.map((skills, i) => {
            return (
              <li
                key={i}
                className="tech-pill"
                name={skills.skillName}
              >
                <i className={skills.fontAwesomeClassname}></i>
                <span>{skills.skillName}</span>
              </li>
            );
          })}
        </ul>
      </div>
    
  );
}