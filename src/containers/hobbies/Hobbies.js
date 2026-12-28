import React from "react";
import "./Hobbies.css";
import { hobbies } from "../../portfolio";
import { Fade } from "react-reveal";

export default function Hobbies() {
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="hobbies">
        <h1 className="skills-heading">Hobbies</h1>
        <div className="hobbies-main">
          <ul className="hob-icons">
            {hobbies.map((hobby) => (
              <li className="hobby-inline" key={hobby.name}>
                <i className={hobby.iconClass}></i>
                <p>{hobby.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Fade>
  );
}
