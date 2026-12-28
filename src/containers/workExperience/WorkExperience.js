import React, {useContext} from "react";
import "./WorkExperience.css";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import { jobs } from "../../portfolio";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function WorkExperience() {
    const {isDark} = useContext(StyleContext)
    return (
        <div id="experience">
            <Fade bottom duration={1000} distance="20px">
            <div className="experience-container" id="workExperience">
                <div>
                    <h1 className="experience-heading">Experiences</h1>
                    <div className="experience-cards-div">
                        {jobs.map((job) => (
                            <ExperienceCard key={job.role} isDark={isDark} job={job} />
                        ))}
                    </div>
                </div>
            </div>
            </Fade>
        </div>
    );
}
