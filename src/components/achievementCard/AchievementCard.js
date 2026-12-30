import React from "react";
import {motion} from "framer-motion";
import {FiExternalLink} from "react-icons/fi";
import "./AchievementCard.scss";

export default function AchievementCard({cardInfo, accentColor = "#10b981"}) {
  function openUrlInNewTab(url, name) {
    if (!url) {
      console.log(`URL for ${name} not found`);
      return;
    }
    var win = window.open(url, "_blank");
    win.focus();
  }

  return (
    <motion.div
      className="certificate-card"
      style={{"--card-accent": accentColor}}
      whileHover={{y: -5}}
      transition={{type: "spring", stiffness: 320, damping: 22}}
    >
      <div className="certificate-image-div">
        <img
          src={cardInfo.image}
          alt={cardInfo.imageAlt || "Card Thumbnail"}
          className="card-image"
        />
      </div>

      <div className="certificate-detail-div">
        <h5 className="card-title">{cardInfo.title}</h5>
        {cardInfo.imageAlt && (
          <p className="card-issuer">@{cardInfo.imageAlt}</p>
        )}
        <p className="card-subtitle">{cardInfo.description}</p>
      </div>

      {cardInfo.footer && cardInfo.footer.length > 0 && (
        <div className="certificate-card-footer">
          {cardInfo.footer.map((v, i) => (
            <motion.span
              key={i}
              className="certificate-tag"
              whileHover={{y: -2, scale: 1.04}}
              whileTap={{y: 2, scale: 0.95}}
              onClick={() => openUrlInNewTab(v.url, v.name)}
            >
              <FiExternalLink className="tag-icon" />
              <span>VIEW CREDENTIAL</span>
            </motion.span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
