import React from "react";
import "./SocialMedia.css";
import { contact, socialLinks } from "../../portfolio";

export default function socialMedia() {
  return (
    <div className="social-media-div">
      
      {socialLinks.github ? 
      (<a href={socialLinks.github} className="icon-button github" target="noopenner">
        <i className="fab fa-github"></i>
        <span></span>
      </a>)
      :
      null}

      {socialLinks.linkedin ?
      <a href={socialLinks.linkedin} className="icon-button linkedin" target="noopenner">
        <i className="fab fa-linkedin-in"></i>
        <span></span>
      </a>
      :
      null}

      {contact.email ?
      <a href={`mailto:${contact.email}`} className="icon-button google" target="noopenner">
        <i className="fab fa-google"></i>
        <span></span>
      </a>
      :
      null}

      {socialLinks.gitlab ?
      <a href={socialLinks.gitlab} className="icon-button gitlab" target="noopenner">
        <i className="fab fa-gitlab"></i>
        <span></span>
      </a>
      :
      null }

      {socialLinks.facebook ?
      <a href={socialLinks.facebook} className="icon-button facebook" target="noopenner">
        <i className="fab fa-facebook-f"></i>
        <span></span>
      </a>
      :
      null}

       {socialLinks.instagram ?
      <a href={socialLinks.instagram} className="icon-button instagram" target="noopenner">
        <i className="fab fa-instagram"></i>
        <span></span>
      </a>
      :
      null}

      {socialLinks.twitter ?
      <a href={socialLinks.twitter} className="icon-button twitter" target="noopenner">
        <i className="fab fa-twitter"></i>
        <span></span>
      </a>
      :
      null}

      {socialLinks.medium ? 
      (<a href={socialLinks.medium} className="icon-button medium" target="noopenner">
        <i className="fab fa-medium"></i>
        <span></span>
      </a>)
      :
      null}

      {socialLinks.stackoverflow ? 
      (<a href={socialLinks.stackoverflow} className="icon-button stack-overflow" target="noopenner">
        <i className="fab fa-stack-overflow"></i>
        <span></span>
      </a>)
      :
      null}

    </div>
  );
}
