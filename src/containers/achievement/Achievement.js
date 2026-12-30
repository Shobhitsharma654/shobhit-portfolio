import React, {useContext} from "react";
import "./Achievement.scss";
import AchievementCard from "../../components/achievementCard/AchievementCard";
import {achievementSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

const CARD_ACCENTS = ["#10b981", "#f59e0b", "#3b82f6", "#06b6d4"];

export default function Achievement() {
  const {isDark} = useContext(StyleContext);
  if (!achievementSection.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="achievements">
        <div className="achievement-main-div">
          <div className="achievement-header">
            <h1 className="heading achievement-heading">
              <span className="heading-bracket">&lt; </span>
              Achievements
              <span className="heading-bracket"> /&gt;</span>
            </h1>
            <p className="subTitle achievement-subtitle">
              <span className="subtitle-comment">{"// "}</span>
              {achievementSection.subtitle ||
                "Milestones, certifications, and recognitions earned along the way"}
            </p>
          </div>
          <div className="achievement-cards-div">
            {achievementSection.achievementsCards.map((card, i) => {
              return (
                <AchievementCard
                  key={i}
                  isDark={isDark}
                  accentColor={CARD_ACCENTS[i % CARD_ACCENTS.length]}
                  cardInfo={{
                    title: card.title,
                    description: card.subtitle,
                    image: card.image,
                    imageAlt: card.imageAlt,
                    footer: card.footerLink
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
