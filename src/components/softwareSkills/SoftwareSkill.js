import React from "react";
import "./SoftwareSkill.css";
import { skillsSection } from "../../portfolio";

export default function SoftwareSkill() {
  return (
    <div>
      <div className="software-skills-main-div">
        <ul className="dev-icons">
          {skillsSection.softwareSkills.map(skills => {
            return (
              <li key={skills.skillName} className="software-skill-inline" name={skills.skillName}>
                {skills.icon ? (
                  <i
                    className="software-skill-svg"
                    style={{
                      WebkitMaskImage: `url("${skills.icon}")`,
                      maskImage: `url("${skills.icon}")`
                    }}
                  ></i>
                ) : (
                  <i className={skills.fontAwesomeClassname}></i>
                )}
                <p>{skills.skillName}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
