import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  if (!greeting.displayGreeting) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <p className="greeting-prefix">
                &lt; Hello, I'm /&gt;
              </p>
              
              <h1 className="greeting-title">
                {greeting.username}
              </h1>

              <div className="greeting-role">
                <span className="role-bracket">[ </span>
                <span className="role-text">{greeting.role || "Software Developer"}</span>
                <span className="role-cursor">|</span>
                <span className="role-bracket"> ]</span>
              </div>

              <p className="greeting-text-p subTitle">
                {greeting.subTitle}
              </p>

              <div className="button-greeting-div">
                <Button 
                  text="< LET'S CONNECT />" 
                  href="#contact" 
                  className="solid-btn"
                />
                {greeting.resumeLink && (
                  <Button
                    text="↓ VIEW RESUME"
                    newTab={true}
                    href={greeting.resumeLink}
                    className="outline-btn"
                  />
                )}
              </div>

              <SocialMedia />
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
