import React from "react";
import "./Education.scss";
import EducationCard from "../../components/educationCard/EducationCard";
import {educationInfo} from "../../portfolio";
import {Fade} from "react-reveal";

const CARD_ACCENTS = ["#10b981", "#3b82f6"];

export default function Education() {
  if (educationInfo.display) {
    return (
      <section className="education-section" id="education">
        <Fade bottom duration={1000} distance="20px">
          <div className="education-container">
            <h1 className="education-heading">
              <span className="heading-bracket">&lt; </span>
              Education
              <span className="heading-bracket"> /&gt;</span>
            </h1>
            <p className="education-subtitle">
              <span className="subtitle-comment">{"// "}</span>
              Academic background that shaped my technical foundation
            </p>
            <div className="education-card-container">
              {educationInfo.schools.map((school, index) => (
                <EducationCard
                  key={index}
                  index={index}
                  accentColor={CARD_ACCENTS[index % CARD_ACCENTS.length]}
                  school={school}
                />
              ))}
            </div>
          </div>
        </Fade>
      </section>
    );
  }
  return null;
}
