import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Shobhit Sharma",
  title: "Shobhit Sharma",
  role: "Web & Full Stack Developer",
  subTitle:
    "Building responsive web applications, B2B Student ERP portals, and AI-powered MERN Stack platforms",
  resumeLink:
    "https://drive.google.com/file/d/1k4iA9aodYND81q-6EDBRhSmanH8KnEM7/view?usp=sharing",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Shobhitsharma654",
  linkedin: "https://www.linkedin.com/in/shobhitsharma654/",
  gmail: "shobhitss652@gmail.com",
  leetcode: "https://leetcode.com/u/shobhit154/",
  twitter: "https://twitter.com/ShobhitSharma654",

  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "MERN STACK DEVELOPER | AI INTEGRATIONS | FRONTEND & REST API DEVELOPMENT",
  skills: [
    emoji(
      "⚡ Build responsive frontend interfaces and reusable UI components with React.js, HTML5, and CSS3"
    ),
    emoji(
      "⚡ Develop full-stack MERN applications with RESTful APIs, authentication, and MongoDB / MySQL"
    ),
    emoji(
      "⚡ Integrate Google Gemini API for AI-powered interview prep, quiz generation, and smart assistants"
    )
  ],

  softwareSkills: [
    {
      skillName: "C",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "React.js",
      fontAwesomeClassname: "devicon-react-original colored"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "devicon-nodejs-plain colored"
    },
    {
      skillName: "Express.js",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MySQL / SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Git & GitHub",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "Postman",
      fontAwesomeClassname: "fas fa-paper-plane"
    },
    {
      skillName: "Vercel",
      fontAwesomeClassname: "fas fa-cloud-upload-alt"
    },
    {
      skillName: "Render",
      fontAwesomeClassname: "fas fa-server"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};


// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName:
        "Sanskar College of Engineering and Technology, Ghaziabad, Uttar Pradesh",
      logo: require("./assets/images/sanskar.png"),
      subHeader:
        "Bachelor of Technology with Computer Science Engineering",
      duration: "Jun 2022 – May 2026",
      desc: "CGPA: 8.32 | Relevant Courses: Object Oriented Programming, Operating Systems, Database Systems.",
      descBullets: [
        "Secured 1st Place in the SIH 2025 Internal Hackathon at Sanskar College of Engineering & Technology."
      ]
    },
    {
      schoolName: "V.I.P Inter College",
      logo: require("./assets/images/vip.png"),
      subHeader: "UP Board 12th",
      duration: "April 2020 – June 2022",
      desc: "Percentage: 81%",
      descBullets: ["Subjects: Mathematics, Physics, Chemistry"]
    },
    {
      schoolName: "N.M.M Aanchal Vidyapeeth",
      logo: require("./assets/images/anchal.png"),
      subHeader: "CBSE 10th",
      duration: "April 2018 – June 2020",
      desc: "Percentage: 71%"
    }
  ]
};



const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "60%"
    },
    {
      Stack: "Programming",
      progressPercentage: "75%"
    }
  ],
  displayCodersrank: true // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};



const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Web Developer",
      company: "Admission Anytime",
      companylogo: require("./assets/images/saayaHealthLogo.webp"),
      date: "July 2026 – Present",
      desc: "Dilshad Garden, U.P | Tech Used: React.js, JavaScript, HTML5, CSS3, REST APIs, Admin Panel Integration",
      descBullets: [
        "Developed and enhanced Student ERP Portal (B2B), focusing on responsive user interfaces and frontend functionality.",
        "Worked on Student ERP, implementing frontend features and improving user experience through reusable and interactive UI components.",
        "Developed responsive frontend interfaces and integrated REST APIs, ensuring smooth functionality, seamless data handling, and proper integration of all features managed through the Admin Panel."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on`

const bigProjects = {
  title: "🛠️ Projects 👨‍💻 ",
  subtitle: "Featured Full-Stack & AI Projects",
  projects: [
    {
      image: require("./assets/images/interviewprep.png"),
      projectName: "Interview Prep AI",
      projectDesc:
        "Developed an AI-powered interview preparation platform using the MERN Stack with a responsive, user-friendly interface. Integrated Google Gemini API to generate personalized technical and HR interview questions, AI model answers, quizzes, and concept explanations with secure authentication and RESTful APIs.",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Gemini API"],
      footerLink: [
        {
          name: "Demo",
          url: "https://aiinterviewprep-orcin.vercel.app/"
        },
        {
          name: "Github Link",
          url: "https://github.com/Shobhitsharma654"
        }
      ]
    },
    {
      image: require("./assets/images/connect-it.gif"),
      projectName: "Astra – Anonymous Issue Reporting System",
      projectDesc:
        "Developed a secure web application that enables users to report civic and public issues anonymously while protecting their identity. Implemented an end-to-end issue reporting and tracking system from submission to resolution, focused on user trust, privacy, and transparency.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      footerLink: [
        {
          name: "Github Link",
          url: "https://github.com/Shobhitsharma654"
        }
      ]
    },
    {
      image: require("./assets/images/cinematic_engineer.jpg"),
      projectName: "OneCart - Ecommerce Website",
      projectDesc:
        "Created OneCart, a full-stack online clothing store using the MERN Stack that enables users to browse category-wise products, manage shopping carts and wishlists, place secure orders, and provides an admin dashboard for efficient product, inventory, user, and order management.",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
      footerLink: [
        {
          name: "Demo",
          url: "https://ecommerce-frontend-5keb.vercel.app/"
        },
        {
          name: "Github Link",
          url: "https://github.com/Shobhitsharma654"
        }
      ]
    },
    {
      image: require("./assets/images/salesDash.png"),
      projectName: "CVify",
      projectDesc:
        "Created an AI-powered resume builder that generates professional, ATS-friendly resumes using Google Gemini AI, provides smart skill suggestions and dynamic content generation, and offers customizable templates, real-time preview, and PDF export functionality.",
      techStack: ["React.js", "Node.js", "Gemini API"],
      footerLink: [
        {
          name: "Github Link",
          url: "https://github.com/Shobhitsharma654"
        }
      ]
    },
    {
      image: require("./assets/images/textsummarizer.png"),
      projectName: "Virtual AI Assistant",
      projectDesc:
        "Created a Virtual AI Assistant using the MERN Stack and Google Gemini API that provides AI-powered conversations, content generation, question answering, and task assistance through a responsive and user-friendly interface.",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Gemini API"],
      footerLink: [
        {
          name: "Github Link",
          url: "https://github.com/Shobhitsharma654"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji(" 🏅 Achievements And Certifications 🏆 "),
  subtitle:
    "Certifications, Hackathon Wins, and Technical Milestones",

  achievementsCards: [
    {
      title: "SIH 2025 Internal Hackathon – 1st Place",
      subtitle:
        "Secured 1st Place in the Smart India Hackathon (SIH) 2025 Internal Hackathon at Sanskar College of Engineering & Technology for building Astra – Anonymous Issue Reporting System.",
      image: require("./assets/images/sanskar.png"),
      imageAlt: "Sanskar College SIH 2025",
      footerLink: [
        {
          name: "GitHub Profile",
          url: "https://github.com/Shobhitsharma654"
        }
      ]
    },
    {
      title: "Oracle AI Foundations Associate (Agentic AI)",
      subtitle:
        "Oracle Certified in AI Foundations Associate (Agentic AI) | 2026, covering artificial intelligence fundamentals, generative AI, and agentic AI workflows.",
      image: require("./assets/images/Google-Cloud-Logo.webp"),
      imageAlt: "Oracle AI Foundations Associate",
      footerLink: [
        {
          name: "LinkedIn Profile",
          url: "https://www.linkedin.com/in/shobhitsharma654/"
        }
      ]
    },
    {
      title: "Artificial Intelligence Certification – Infosys Springboard",
      subtitle:
        "Completed Artificial Intelligence Certification from Infosys Springboard (2025), gaining hands-on knowledge of AI fundamentals and real-world applications.",
      image: require("./assets/images/courseraLogo.webp"),
      imageAlt: "Infosys Springboard Certificate",
      footerLink: [
        {
          name: "LinkedIn Profile",
          url: "https://www.linkedin.com/in/shobhitsharma654/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "",
      title: "",
      description: ""
    },
    {
      url: "",
      title: "",
      description: ""
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(" "),

  talks: [
    {
      title: "",
      subtitle: "",
      slides_url: "",
      event_url: ""
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [""],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-9258094079",
  email_address: "shobhitss652@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
