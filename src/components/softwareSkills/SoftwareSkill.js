import React from "react";
import "./SoftwareSkill.css";
import { skills } from "../../portfolio";

export default function SoftwareSkill() {
  return (
    <div>
      <div className="software-skills-main-div">
        <ul className="dev-icons">
          {skills.icons.map(skill => {
            return (
              <li key={skill.name} className="software-skill-inline" name={skill.name}>
                {skill.iconImage ? (
                  <i
                    className="software-skill-svg"
                    style={{
                      WebkitMaskImage: `url("${skill.iconImage}")`,
                      maskImage: `url("${skill.iconImage}")`
                    }}
                  ></i>
                ) : (
                  <i className={skill.iconClass}></i>
                )}
                <p>{skill.name}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
