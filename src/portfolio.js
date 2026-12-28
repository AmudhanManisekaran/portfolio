import emoji from "react-easy-emoji";

const greeting = {
  /* Your Summary And Greeting Section */
  username: "Amudhan Manisekaran",
  title: "Hello, I'm Amudhan",
  subTitle: emoji("Software Engineer II at Indeed"),
  sub2: emoji("5+ years of experience architecting high-scale distributed systems, AI/LLM pipelines, and analytics."),
  resumeLink: "https://drive.google.com/file/d/1ckW_eQ1seubxXgnvpNbUHEYH5d5AwX6Y/view?usp=sharing"
};

// Your Social Media Link

const socialMediaLinks = {
  linkedin: "https://www.linkedin.com/in/amudhan-manisekaran/",
  gmail: "amudhanmanisekaran@gmail.com",
};

// Your Skills Section

const skillsSection = {
  title: "What skills do I have",
  skills: [
    emoji("🔹 Architect high-scale distributed systems, from services handling 20M+ daily API calls to migrations of 22M+ records."),
    emoji("🔹 Build AI/LLM-powered products, including AI chat, personalized email campaigns, and automated content pipelines that saved $5M."),
    emoji("🔹 Mentor junior engineers through code reviews and architecture deep-dives to elevate team performance.")
  ],

  // Each skill uses either a Font Awesome 5 class (fontAwesomeClassname)
  // or an SVG logo from src/assets/icons (icon)
  softwareSkills: [
    { skillName: "Java", fontAwesomeClassname: "fab fa-java" },
    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "TypeScript", icon: require("./assets/icons/typescript.svg") },
    { skillName: "React", fontAwesomeClassname: "fab fa-react" },
    { skillName: "Node.js", fontAwesomeClassname: "fab fa-node-js" },
    { skillName: "Spring Boot", icon: require("./assets/icons/springboot.svg") },
    { skillName: "MongoDB", icon: require("./assets/icons/mongodb.svg") },
    { skillName: "AWS", fontAwesomeClassname: "fab fa-aws" },
    { skillName: "Docker", fontAwesomeClassname: "fab fa-docker" },
    { skillName: "Kubernetes", icon: require("./assets/icons/kubernetes.svg") }
  ]
};

// Your education background

const educationInfo = {
  viewEducation: true, // Set it to true to see education section
  schools: [
    {
      schoolName: "Arizona State University",
      logo: require("./assets/images/asuLogo.png"),
      subHeader: "Master of Science in Software Engineering",
      duration: "August 2019 - May 2021",
      desc: "GPA: 3.83/4.00",
      descBullets: [
        "Supervised a team of Technology Assistants at the University Technology Office.",
        "Supported professors as an Instructional Aide for 100- and 200-level Mathematics courses."
      ]
    },
    {
      schoolName: "PSG College of Technology, India",
      logo: require("./assets/images/psgLogo.png"),
      subHeader: "Bachelor of Engineering in Computer Science",
      duration: "August 2015 - April 2019",
      desc: "GPA: 3.72/4.00",
      descBullets: [
        "Organized events and workshops as Secretary of the Industrial Interaction Forum.",
        "Designed social media content and promotional material as Graphic Designer for the Higher Education Forum."
      ]
    }
  ]
}

// Your top 3 proficient stacks/tech experience

const techStack = {};


const workExperiences = {
  viewExperiences: true, 
  experience: [
    {
      role: "Software Engineer II",
      company: "Indeed",
      companylogo: require("./assets/images/indeedLogo.png"),
      date: "Apr 2024 - Present",
      desc: "Glassdoor team",
      descBullets: [
        "Led the end-to-end architecture and implementation of Glassdoor’s messaging system with an AI-chat experience for real-time company research, increasing job-seeker response rates by 20%.",
        "Launched LLM-powered email campaigns with personalized role-fit summaries, boosting CTR by 17%.",
        "Re-architected legacy company page ownership into a secure, permissions-based model to migrate 22M+ records, accelerating page claiming by 3× while saving $460K in annual support costs.",
        "Built high-throughput MongoDB analytics pipelines that enable ~2M employers to monitor and track real-time job-seeker views, engagement trends, and interaction metrics across the platform.",
        "Mentored 3 junior engineers via code reviews and architecture deep-dives to elevate team performance."
      ]
    },
    {
      role: "Software Engineer I",
      company: "Indeed",
      companylogo: require("./assets/images/indeedLogo.png"),
      date: "Jul 2022 - Apr 2024",
      desc: "Career Guide team",
      descBullets: [
        "Architected Indeed’s automated AI content pipeline to generate targeted Career Advice articles.",
        "Scaled the content generation system to drive 500K+ organic views and save $5M in total costs.",
        "Owned a distributed data pipeline synchronizing company-follower data for 12.5M entities with Glassdoor.",
        "Designed a high-performance cross-platform linking service processing over 20M daily API calls."
      ]
    },
    {
      role: "Software Developer",
      company: "Indeed",
      companylogo: require("./assets/images/indeedLogo.png"),
      date: "Jul 2021 - Jul 2022",
      desc: "Career Guide team",
      descBullets: [
        "Engineered features for Career Guide, a high-traffic site hosting 150K+ articles and 3M daily users.",
        "Built SEO modules across Indeed platforms, driving over 300K quarterly organic traffic sessions.",
        "Implemented a fault-tolerant asset fallback system, significantly increasing overall site reliability.",
        "Deployed an automated content data backup solution to ensure robust system business continuity."
      ]
    }
  ]
};


const openSource = {
  githubConvertedToken: process.env.REACT_APP_GITHUB_TOKEN,
  githubUserName: "xyz", // Change to your github username to view your profile in Contact Section.
  showGithubProfile :"false" // Set true or false to show Contact profile using Github, defaults to false
};

// Your Achievement Section Include Your Certification Talks and More

const achievementSection = {

  title: emoji("Projects"),
  subtitle: "Out of the several cool projects that I have worked on, these are the ones that I am most proud of",

  achievementsCards: [
    {
      title: "Personal Expenditure Insights",
      subtitle: "A light-weight methodology for extracting insights from text representing personal transactions using Triple Stores and Web Ontology Language(OWL).",
      image: require("./assets/images/expenseLogo.png"),
      footerLink: [
        { name: "View Project", url: "https://github.com/AmudhanManisekaran/Personal-Expenditure-Insights" }
      ]
    },
    {
      title: "opportuityhack.io",
      subtitle: "A full-stack web application to showcase software solutions built by Opportunity Hack.",
      image: require("./assets/images/opphackLogo2.png"),
      footerLink: [
        { name: "View Project", url: "https://opportunityhack.io/" }
      ]
    },
    {
      title: "AWS Account Vending Machine",
      subtitle: "A serverless and dynamic Account Vending Machine to create AWS accounts and Organizational Units.",
      image: require("./assets/images/awsLogo.png"),
      footerLink: [
        { name: "View Project", url: "https://github.com/AmudhanManisekaran/AWS-AccountVendingMachine" },
      ]
    },
    {
      title: "AI-Cop",
      subtitle: "An artificially intelligent traffic violation detection and management system.",
      image: require("./assets/images/aicopLogo.png"),
      footerLink: [
        { name: "View Project", url: "https://github.com/AmudhanManisekaran/AI-Cop" },
      ]
    },
    {
      title: "CodeZilla - Compiler and Interpreter",
      subtitle: "A novel and easy-to-use Imperative Programming Language, inspired by Python.",
      image: require("./assets/images/codezillaLogo.png"),
      footerLink: [{ name: "View Project", url: "https://github.com/AmudhanManisekaran/CodeZilla" }]
    },
    {
      title: "MatHub - Math Learning Platform",
      subtitle: "An interactive web application to assist middle school students in learning Math fundamentals.",
      image: require("./assets/images/mathubLogo.png"),
      footerLink: [
        { name: "View Project", url: "https://github.com/AmudhanManisekaran/MatHub-MathLearningPlatform" }
      ]
    }
  ]
};

const bigProjects = {
  title: "Hobbies",
  subtitle: "What I do to refresh and rejuvenate?",
  hobbiesList: [
    {
      hobbyName: "tennis",
      fontAwesomeClassname: "fas fa-baseball-ball"
    },
    {
      hobbyName: "3D printing",
      fontAwesomeClassname: "fas fa-cube"
    },
    {
      hobbyName: "travel",
      fontAwesomeClassname: "fas fa-map-marked-alt"
    },
    {
      hobbyName: "gaming",
      fontAwesomeClassname: "fas fa-gamepad"
    }
  ]
};

const pubSection = {

  title: "Publications",
  subtitle: "My experience is not limited to coding. I have also published my works in reputed International Journals",

  pubs: [
    {
      url: "http://www.proteusresearch.org/gallery/pj-2657-44-f.pdf",
      title: "Cluster Based Routing for Wireless Sensor Networks",
      description: "An algorithm for finding a cluster-based routing for communication in WSN using Closeness Centrality."
    },
    {
      url: "http://www.ijesi.org/papers/Vol(7)i9/Version-2/G0709026167.pdf",
      title: "Graph Theory Based Software Clustering Algorithm",
      description: "A novel graph theory based clustering algorithm to group data entities."
    }
  ]
};

const talkSection = {
  title: "TALKS",
  subtitle: emoji("😅"),

  talks: [
    {
      title: "abc",
      subtitle: "xyz",
      slides_url: "",
      event_url: ""
    }
  ]
};

const podcastSection = {
  title: emoji("🎙️"),
  subtitle: "abc",
  podcast: [""]
};

const contactInfo = {
  title: emoji("Contact Me 📧"),
  subtitle: "Discuss a project or just want to say hi? My Inbox is open for all.",
  email_address: "amudhanmanisekaran@gmail.com"
};

export { greeting, socialMediaLinks, skillsSection, educationInfo, techStack, workExperiences, openSource, bigProjects, achievementSection, pubSection, talkSection, podcastSection, contactInfo};
