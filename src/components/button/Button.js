import React from "react";
import {motion} from "framer-motion";
import "./Button.scss";

export default function Button({text, className = "", href, newTab}) {
  return (
    <motion.div
      className={`button-container ${className}`}
      whileHover={{y: -4, scale: 1.03}}
      whileTap={{y: 2, scale: 0.96}}
      transition={{type: "spring", stiffness: 400, damping: 20}}
    >
      <a
        className={`main-button ${
          className.includes("outline") ? "outline-btn" : "solid-btn"
        }`}
        href={href}
        target={newTab ? "_blank" : "_self"}
        rel={newTab ? "noopener noreferrer" : undefined}
      >
        {text}
      </a>
    </motion.div>
  );
}
