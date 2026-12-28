import React, { useContext } from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { profile } from "../../portfolio";
import { Fade } from "react-reveal";
import emoji from "react-easy-emoji";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const { isDark } = useContext(StyleContext);
  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {" "}
                {emoji(profile.greeting)}{" "}
                <span className="wave-emoji">{emoji("👋")}</span>
              </h1>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-text-p"
                    : "greeting-text-p subTitle"
                }
              >
                {emoji(profile.headline)}
                <br></br>
                <br></br>
                {emoji(profile.summary)}
              </p>
              <SocialMedia />
              <div className="button-greeting-div">
                <Button
                  text="See my resume"
                  newTab={true}
                  href={profile.resumeUrl}
                />
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            <img
              alt="developer with laptop"
              src={require("../../assets/images/developerImage.png")}
            ></img>
          </div>
        </div>
      </div>
    </Fade>
  );
}
