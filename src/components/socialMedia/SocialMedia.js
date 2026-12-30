import React from "react";
import "./SocialMedia.scss";
import {socialMediaLinks} from "../../portfolio";
import LeetcodeLogo from "../../assets/images/leetcodeLogo.webp";

export default function socialMedia() {
  if (!socialMediaLinks.display) {
    return null;
  }
  return (
    <div className="social-media-div">
      {socialMediaLinks.github && (
        <a
          href={socialMediaLinks.github}
          className="social-card github"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-github social-icon"></i>
          <span className="social-label">GITHUB</span>
        </a>
      )}

      {socialMediaLinks.linkedin && (
        <a
          href={socialMediaLinks.linkedin}
          className="social-card linkedin"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-linkedin-in social-icon"></i>
          <span className="social-label">LINKEDIN</span>
        </a>
      )}

      {socialMediaLinks.twitter && (
        <a
          href={socialMediaLinks.twitter}
          className="social-card twitter"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-twitter social-icon"></i>
          <span className="social-label">TWITTER</span>
        </a>
      )}

      {socialMediaLinks.leetcode && (
        <a
          href={socialMediaLinks.leetcode}
          className="social-card leetcode"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={LeetcodeLogo}
            alt="LeetCode"
            className="social-img-icon"
          />
          <span className="social-label">LEETCODE</span>
        </a>
      )}

      {socialMediaLinks.gmail && (
        <a
          href={`mailto:${socialMediaLinks.gmail}`}
          className="social-card google"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-envelope social-icon"></i>
          <span className="social-label">EMAIL</span>
        </a>
      )}

      {socialMediaLinks.gitlab && (
        <a
          href={socialMediaLinks.gitlab}
          className="social-card gitlab"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-gitlab social-icon"></i>
          <span className="social-label">GITLAB</span>
        </a>
      )}
    </div>
  );
}
