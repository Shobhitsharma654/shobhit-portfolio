import React, {useContext} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {illustration, contactInfo} from "../../portfolio";
import {Fade} from "react-reveal";
import email from "../../assets/lottie/email";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h1 className="heading contact-title">
              &lt; Contact Me /&gt;
            </h1>
            <p className="contact-subtitle">
              {contactInfo.subtitle}
            </p>
            <div className="contact-text-div">
              {contactInfo.number && (
                <div>
                  <a
                    className="contact-detail"
                    href={"tel:" + contactInfo.number}
                  >
                    📞 {contactInfo.number}
                  </a>
                </div>
              )}
              {contactInfo.email_address && (
                <div>
                  <a
                    className="contact-detail-email"
                    href={"mailto:" + contactInfo.email_address}
                  >
                    ✉️ {contactInfo.email_address}
                  </a>
                </div>
              )}
              <SocialMedia />
            </div>
          </div>
          <div className="contact-image-div">
            {illustration.animated ? (
              <DisplayLottie animationData={email} />
            ) : (
              <img
                alt="Man working"
                src={require("../../assets/images/contactMailDark.svg")}
              ></img>
            )}
          </div>
        </div>
      </div>
    </Fade>
  );
}
