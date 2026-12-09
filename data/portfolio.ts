export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface AboutHighlight {
  index: string;
  label: string;
  value: string;
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  description: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  details?: string[];
  technologies?: string[];
  githubUrl?: string | null;
  previewImage?: string | null;
  previewAlt?: string;
  secondaryPreviewImage?: string | null;
  secondaryPreviewAlt?: string;
  variant: "featured" | "queue" | "network";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LearningInterest {
  index: string;
  title: string;
  note: string;
}

export const portfolioData = {
  person: {
    name: "Siddhi Chitroda",
    brandName: "SIDDHI CHITRODA",
    roleLabel: "INFORMATION TECHNOLOGY GRADUATE",
    focusLabel: "WEB DEVELOPMENT • AI APPLICATIONS",
    location: "Mumbai, Maharashtra",
    email: "siddhichitroda20@gmail.com",
    linkedin: "https://www.linkedin.com/in/siddhichitroda",
    github: "https://github.com/siddhichitroda",
    resumePath: "/resume/Siddhi_Chitroda_Resume.pdf",
  },

  seo: {
    title: "Siddhi Chitroda | Web Developer & AI Enthusiast",
    description:
      "Explore the portfolio of Siddhi Chitroda, an Information Technology graduate interested in web development, AI applications and modern technologies.",
  },

  navItems: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] satisfies NavItem[],

  hero: {
    headlinePrefix: "Building",
    headlineHighlight: "Thoughtful",
    headlineMid: "Digital Experiences &",
    headlineEnd: "Practical Software.",
    supportingText:
      "Hi, I'm Siddhi Chitroda, an Information Technology graduate with hands-on experience in website development and building web applications. I enjoy turning ideas into useful digital experiences while continuously exploring emerging technologies.",
    exploringLabel: "Currently exploring:",
    exploringTopics: [
      "Next.js",
      "AI Applications",
      "Blockchain Technology",
    ],
    primaryCta: {
      label: "Explore My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Contact Me",
      href: "#contact",
    },
  },

  about: {
    sectionNumber: "01",
    sectionLabel: "ABOUT",
    heading: "A Little About Me",
    paragraphs: [
      "I'm a B.Sc. Information Technology graduate from Nagindas Khandwala College, Mumbai.",
      "My interests lie in web development, building responsive applications, exploring AI-powered solutions and understanding how technology can solve real-world problems.",
      "Through my academic projects and internship experience, I've gained practical exposure to website development, databases, software testing and application development.",
      "I'm someone who enjoys learning through building and continuously improving my technical skills.",
    ],
    highlights: [
      {
        index: "01",
        label: "Education",
        value: "B.Sc. Information Technology",
      },
      {
        index: "02",
        label: "Development",
        value: "Frontend, Backend & Web Applications",
      },
      {
        index: "03",
        label: "Exploration",
        value: "Artificial Intelligence & Emerging Technologies",
      },
    ] satisfies AboutHighlight[],
  },

  experience: {
    sectionNumber: "02",
    sectionLabel: "EXPERIENCE",
    heading: "Experience & Professional Journey",
    items: [
      {
        company: "Creo Elements LLP",
        position: "Website Developer Intern",
        duration: "July 2025 – September 2025",
        description:
          "Worked on website development and maintenance, gaining practical experience in WordPress, WooCommerce and frontend technologies.",
        responsibilities: [
          "Developed and maintained WordPress websites.",
          "Customized themes, plugins and WooCommerce features.",
          "Built responsive web pages using HTML, CSS, Bootstrap and JavaScript.",
          "Performed website testing, debugging and regular maintenance.",
        ],
      },
    ] satisfies ExperienceItem[],
  },

  projects: {
    sectionNumber: "03",
    sectionLabel: "SELECTED WORKS",
    heading: "Selected Works",
    subtitle:
      "A collection of projects where I've explored ideas, developed solutions and applied my technical knowledge.",
    items: [
      {
        id: "medintel-ai",
        number: "01",
        category: "AI Workflow & Web Application",
        title: "MedIntel AI — Pharmaceutical Complaint Management System",
        description:
          "An AI-powered pharmaceutical complaint management system designed to automate complaint analysis, classification and reporting.",
        details: [
          "Developed with FastAPI, LangGraph and Groq API.",
          "Implemented PDF complaint extraction using PyMuPDF.",
          "Created a workflow to structure and categorize pharmaceutical complaints.",
          "Developed a React (Vite) frontend dashboard for reviewing classifications and analytics.",
        ],
        technologies: [
          "Python",
          "FastAPI",
          "LangGraph",
          "Groq API",
          "PyMuPDF",
          "React",
        ],
        githubUrl: "https://github.com/siddhichitroda/MedIntel-AI",
        previewImage: "/images/projects/medintel-ai.webp",
        previewAlt:
          "MedIntel AI dashboard displaying pharmaceutical complaint metrics, AI Assistant chat panel, and Complaint Summary panel",
        secondaryPreviewImage: "/images/projects/medintel-ai-secondary.webp",
        secondaryPreviewAlt:
          "MedIntel AI New Complaint interface showing pharmaceutical complaint input form, Analyze Complaint action, and Complaint Summary panel",
        variant: "featured",
      },
      {
        id: "smart-canteen",
        number: "02",
        category: "Queue & Token System",
        title: "Smart Canteen Token & Queue Management System",
        description:
          "A digital token management system designed to simplify canteen ordering and provide real-time queue tracking to help reduce waiting time.",
        technologies: [
          "PHP",
          "MySQL",
          "HTML5",
          "CSS3",
          "Bootstrap",
          "JavaScript",
        ],
        githubUrl:
          "https://github.com/siddhichitroda/Smart-Canteen-Token-Queue-Management-System",
        previewImage: "/images/projects/smart-canteen.webp",
        previewAlt:
          "Smart Canteen web application homepage with campus ordering hero and Explore Menu navigation",
        variant: "queue",
      },
      {
        id: "food-donation",
        number: "03",
        category: "Civic & Community Platform",
        title: "Food Donation Management System",
        description:
          "A web platform connecting food donors with NGOs and volunteers to support more efficient food donation management.",
        technologies: [
          "PHP",
          "MySQL",
          "HTML5",
          "CSS3",
          "Bootstrap",
          "JavaScript",
        ],
        githubUrl: "https://github.com/siddhichitroda/Food_Donation",
        previewImage: "/images/projects/food-donation.webp",
        previewAlt:
          "FeedConnect Food Donation Management System homepage showcasing real-time donation and verified organization features",
        variant: "network",
      },
    ] satisfies ProjectItem[],
  },

  skills: {
    sectionNumber: "04",
    sectionLabel: "CAPABILITIES",
    heading: "Technologies & Tools",
    subtitle:
      "Tools and technologies I've worked with across development, databases, data visualization and software testing.",
    groups: [
      {
        category: "Programming Languages",
        items: ["Python", "Core Java", "PHP", "JavaScript"],
      },
      {
        category: "Frontend Development",
        items: ["HTML5", "CSS3", "Bootstrap", "Responsive Web Design"],
      },
      {
        category: "Databases",
        items: ["MySQL", "PostgreSQL", "Oracle", "RDBMS"],
      },
      {
        category: "Platforms and Tools",
        items: ["WordPress", "WooCommerce"],
      },
      {
        category: "Data and Software Testing",
        items: [
          "Power BI",
          "Manual Testing",
          "Functional Testing",
          "Bug Identification",
        ],
      },
    ] satisfies SkillGroup[],
  },

  certifications: {
    sectionNumber: "05",
    sectionLabel: "CREDENTIALS",
    heading: "Learning & Certifications",
    items: [
      "Android App Development using Kotlin",
      "Java Programming",
      "PHP & MySQL",
      "Design Thinking",
      "PostgreSQL (RDBMS)",
      "Python Programming",
      "AWS Cloud Basics",
    ],
  },

  education: {
    sectionNumber: "06",
    sectionLabel: "ACADEMICS",
    heading: "Education",
    degree: "Bachelor of Science in Information Technology",
    college: "Nagindas Khandwala College",
    location: "Mumbai, Maharashtra",
    year: "2026",
    result: "91%",
  },

  learningJourney: {
    sectionNumber: "07",
    sectionLabel: "CURRENT EXPLORATION",
    heading: "Always Learning. Always Building.",
    subtitle:
      "Technology keeps evolving, and so do I. I'm continuously exploring new tools and concepts to expand my development knowledge.",
    statusNote: "Active Learning Interests",
    interests: [
      {
        index: "01",
        title: "Next.js and modern web development.",
        note: "Exploring App Router patterns, component architecture, and responsive editorial interfaces.",
      },
      {
        index: "02",
        title: "Artificial Intelligence and application development.",
        note: "Studying practical LLM workflows, structured extraction, and applied AI interfaces.",
      },
      {
        index: "03",
        title: "Blockchain and Web3 fundamentals.",
        note: "Building foundational understanding of decentralized architectures and core concepts.",
      },
    ] satisfies LearningInterest[],
  },

  contact: {
    sectionNumber: "08",
    sectionLabel: "CONTACT",
    heading: "Have an Idea? Let's Connect.",
    subtitle:
      "I'm always interested in connecting with people, exploring opportunities and discussing interesting ideas in technology.",
  },

  footer: {
    tagline: "Designed with intention. Built with curiosity.",
  },
};
