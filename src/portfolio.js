// All of the text, links and images on the site come from this file.
// Edit it on the master branch and the site is published automatically.
//
// Icons: iconClass is a Font Awesome 5.13 class (https://fontawesome.com/v5/search).
// For a logo Font Awesome doesn't have, add an SVG to src/assets/icons and use
// iconImage instead (skills only).

// Name in the top bar, and the intro at the top of the page
export const profile = {
  name: "Amudhan Manisekaran",
  greeting: "Hello, I'm Amudhan",
  headline: "Senior Software Engineer at Indeed",
  summary:
    "With 5+ years of experience, I build large-scale systems and AI products that millions of job seekers and employers rely on.",
  resumeUrl:
    "https://drive.google.com/file/d/1ckW_eQ1seubxXgnvpNbUHEYH5d5AwX6Y/view?usp=sharing"
};

export const skills = {
  heading: "What skills do I have",
  icons: [
    { name: "Java", iconClass: "fab fa-java" },
    { name: "Python", iconClass: "fab fa-python" },
    { name: "JavaScript", iconClass: "fab fa-js" },
    { name: "React", iconClass: "fab fa-react" },
    { name: "Spring Boot", iconImage: require("./assets/icons/springboot.svg") },
    { name: "MongoDB", iconImage: require("./assets/icons/mongodb.svg") },
    { name: "AWS", iconClass: "fab fa-aws" }
  ],
  highlights: [
    "Architect high-scale distributed systems, from services handling 20M+ daily API calls to migrations of 22M+ records.",
    "Build AI/LLM-powered products, including AI chat, personalized email campaigns, and automated content pipelines that saved $5M.",
    "Mentor junior engineers through code reviews and architecture deep-dives to elevate team performance."
  ]
};

// Most recent job first
export const jobs = [
  {
    role: "Software Engineer II",
    company: "Indeed",
    team: "Glassdoor (Part of Indeed)",
    dates: "Apr 2024 - Present",
    logo: require("./assets/images/glassdoorLogo.png"),
    bannerColor: "#02a264", // Optional; defaults to the main color of the logo
    highlights: [
      "Led the architecture and build of Glassdoor’s AI-chat messaging system, increasing job-seeker response rates by 20%.",
      "Launched LLM-powered email campaigns with personalized role-fit summaries, boosting CTR by 17%.",
      "Migrated 22M+ records to a permissions-based company page ownership model, making claiming 3× faster and saving $460K annually.",
      "Built real-time MongoDB analytics pipelines that show ~2M employers how job seekers engage with them."
    ]
  },
  {
    role: "Software Engineer I",
    company: "Indeed",
    team: "Career Guide team",
    dates: "Jul 2022 - Apr 2024",
    logo: require("./assets/images/indeedLogo.png"),
    highlights: [
      "Architected Indeed’s automated AI content pipeline to generate targeted Career Advice articles.",
      "Scaled the content generation system to drive 500K+ organic views and save $5M in total costs.",
      "Owned a distributed data pipeline synchronizing company-follower data for 12.5M entities with Glassdoor.",
      "Designed a high-performance cross-platform linking service processing over 20M daily API calls."
    ]
  },
  {
    role: "Software Developer",
    company: "Indeed",
    team: "Career Guide team",
    dates: "Jul 2021 - Jul 2022",
    logo: require("./assets/images/indeedLogo.png"),
    highlights: [
      "Engineered features for Career Guide, a high-traffic site hosting 150K+ articles and 3M daily users.",
      "Built SEO modules across Indeed platforms, driving over 300K quarterly organic traffic sessions.",
      "Implemented a fault-tolerant asset fallback system, significantly increasing overall site reliability.",
      "Deployed an automated content data backup solution to ensure robust system business continuity."
    ]
  }
];

// Most recent school first
export const schools = [
  {
    name: "Arizona State University",
    degree: "Master of Science in Software Engineering",
    dates: "August 2019 - May 2021",
    gpa: "3.83/4.00",
    logo: require("./assets/images/asuLogo.png"),
    highlights: [
      "Supervised a team of Technology Assistants at the University Technology Office.",
      "Supported professors as an Instructional Aide for 100- and 200-level Mathematics courses."
    ]
  },
  {
    name: "PSG College of Technology, India",
    degree: "Bachelor of Engineering in Computer Science",
    dates: "August 2015 - April 2019",
    gpa: "3.72/4.00",
    logo: require("./assets/images/psgLogo.png"),
    highlights: [
      "Organized events and workshops as Secretary of the Industrial Interaction Forum.",
      "Designed social media content and promotional material as Graphic Designer for the Higher Education Forum."
    ]
  }
];

export const hobbies = [
  { name: "tennis", iconClass: "fas fa-baseball-ball" },
  { name: "3D printing", iconClass: "fas fa-cube" },
  { name: "travel", iconClass: "fas fa-map-marked-alt" },
  { name: "gaming", iconClass: "fas fa-gamepad" }
];

export const contact = {
  heading: "Contact Me 📧",
  message: "Discuss a project or just want to say hi? My Inbox is open for all.",
  email: "amudhanmanisekaran@gmail.com"
};

// Round icons under the intro and contact sections, next to the email icon.
// Also supported: github, gitlab, facebook, instagram, twitter, medium, stackoverflow
export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/amudhan-manisekaran/"
};
