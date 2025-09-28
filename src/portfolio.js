import emoji from "react-easy-emoji";

const greeting = {
  /* Your Summary And Greeting Section */
  username: "Amudhan Manisekaran",
  title: "Hello, I'm Amudhan",
  subTitle: emoji("Software Engineer II at Indeed.com"),
  sub2: emoji("Full-Stack Software Engineer with 4 years of experience building scalable, high-impact web applications and AI-driven solutions."),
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
    emoji("🔹 Built scalable web applications and AI-driven pipelines that drive traffic, reduce costs, and deliver measurable business value."),
    emoji("🔹 Led initiatives impacting millions of users and 1.5M companies, from AI-generated content to analytics systems, improving engagement and efficiency."),
    emoji("🔹 Mentor junior engineers and collaborate cross-functionally to deliver robust solutions while fostering team growth and knowledge sharing.")
  ],


  softwareSkills: [
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "mongodb",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    }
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
      desc: "CGPA: 3.83/4.00",
      descBullets: [
        "Served as a Technology Assistant Supervisor at University Technology Office, managing a team of Technology Assistants.",
        "Served as an Instruction Aide: Math, assisting professors in 100 and 200 level Mathematics courses"
      ]
    },
    {
      schoolName: "PSG College of Technology, India",
      logo: require("./assets/images/psgLogo.png"),
      subHeader: "Bachelor of Engineering in Computer Science and Engineering",
      duration: "August 2015 - April 2019",
      desc: "CGPA: 3.72/4.00",
      descBullets: [
        "Served as the Secretary of Indutrial Interaction Forum, organizing various events and workshops",
        "Served as the Graphic Designer of Higher Education Forum, making social media content and promotion material."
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
      company: "Indeed.com",
      companylogo: require("./assets/images/indeedLogo.png"),
      date: "Apr 2024 - Present",
      descBullets: [
        "Contributed to a major company-wide architectural modernization effort - addressing long-standing limitations in how company ownership is managed and implementing an efficient and scalable permissions-based model.",
        "Re-architected processes, reducing 16K client success hours and saving $460K annually through automation.",
        "Built and launched the Company Page Analytics System, providing 1.5M companies with visibility into job seeker engagement through comprehensive metrics such as Brand Impressions, Profile Views, and Follower Trends.",
        "Mentored two junior engineers through pair programming and best-practice coaching, boosting team productivity."
      ]
    },
    {
      role: "Software Engineer I",
      company: "Indeed.com",
      companylogo: require("./assets/images/indeedLogo.png"),
      date: "Jul 2022 - Apr 2024",
      descBullets: [
        "Spearheaded the development of Indeed’s AI-driven content pipeline using OpenAI to write Career Advice articles.",
        "Published 10K+ articles through this system, driving 500K+ quarterly visits and delivering $16M in cost savings.",
        "Launched a high-performance service (>20M daily calls) to link articles across Indeed, driving 5.1% more unique users.",
        "Proactively facilitated weekly triage and bi-weekly retros with stakeholders, improving alignment and delivery efficiency."
      ]
    },
    {
      role: "Software Developer",
      company: "Indeed.com",
      companylogo: require("./assets/images/indeedLogo.png"),
      date: "Jul 2021 - Jul 2022",
      descBullets: [
        "Contributed to the development of Career Guide, a blog site hosting 150K+ articles, receiving 3M daily visitors.",
        "Built multiple SEO link modules across various Indeed platforms, driving +300K quarterly organic traffic sessions.",
        "Designed and deployed a fault-tolerant fallback system for thumbnails and banner images, improving site reliability.",
        "Implemented a data backup solution to safeguard content during disaster recovery events, ensuring business continuity."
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
      hobbyName: "football",
      fontAwesomeClassname: "fas fa-futbol"
    },
    {
      hobbyName: "tennis",
      fontAwesomeClassname: "fas fa-baseball-ball"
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
