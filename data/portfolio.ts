export type DomainDoorId =
  | "build-lab"
  | "ai-lab"
  | "experience-lab"
  | "creative-corner";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface DomainDoorData {
  id: DomainDoorId;
  number: string;
  title: string;
  tagline: string;
  accentHex: string;
  accentLabel: string;
  architecturalCue: string;
  summary: string;
  items: string[];
  featuredProjectId?: string;
  featuredProjectLabel?: string;
  note?: string;
}

export interface StoryMilestone {
  index: string;
  period: string;
  category: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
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

export const DOMAIN_DOORS: readonly DomainDoorData[] = [
  {
    id: "build-lab",
    number: "01",
    title: "Build Lab",
    tagline: "Web Development & Practical Interfaces",
    accentHex: "#22304A",
    accentLabel: "Midnight Slate",
    architecturalCue: "Bracket Handle · Clean Code Bay",
    summary:
      "Designing and building responsive web pages, structured frontends, and practical web applications across modern and classic stacks.",
    items: [
      "Frontend development",
      "HTML, CSS, JavaScript",
      "React and Next.js",
      "PHP and Bootstrap",
      "Responsive website development",
      "Smart Canteen & Food Donation",
    ],
    featuredProjectId: "smart-canteen",
    featuredProjectLabel: "Smart Canteen & Food Donation",
  },
  {
    id: "ai-lab",
    number: "02",
    title: "AI Lab",
    tagline: "AI Workflows & Structured Intelligence",
    accentHex: "#4A3540",
    accentLabel: "Deep Plum",
    architecturalCue: "Synapse Arch · Workflow Nodes",
    summary:
      "Exploring applied artificial intelligence, automated document extraction pipelines, and structured classification systems.",
    items: [
      "AI applications",
      "MedIntel AI",
      "AI-powered complaint management",
      "Python and FastAPI",
      "LangGraph and Groq API",
      "Current AI learning interests",
    ],
    featuredProjectId: "medintel-ai",
    featuredProjectLabel: "MedIntel AI — Complaint Management",
  },
  {
    id: "experience-lab",
    number: "03",
    title: "Experience Lab",
    tagline: "UI/UX Thinking & Interface Craft",
    accentHex: "#7A8670",
    accentLabel: "Architectural Sage",
    architecturalCue: "Drafting Arch · Interface Grids",
    summary:
      "Crafting intuitive flows, balanced visual hierarchy, and thoughtful digital interfaces guided by design thinking principles.",
    items: [
      "UI/UX interests",
      "Figma",
      "Web interface design",
      "User experience",
      "Design thinking",
    ],
  },
  {
    id: "creative-corner",
    number: "04",
    title: "Creative Corner",
    tagline: "Visual Storytelling & Creative Pursuits",
    accentHex: "#A4552C",
    accentLabel: "Burnished Terracotta",
    architecturalCue: "Gallery Arch · Studio Board",
    summary:
      "An additional creative outlet alongside software engineering—exploring layout composition, visual storytelling, and digital media.",
    items: [
      "Canva",
      "Visual storytelling",
      "Social media creative work",
      "Video and photo editing interests",
      "Poster and content creation",
    ],
    note: "Creative exploration pursued alongside my primary focus in web development and AI applications.",
  },
] as const;

export const portfolioData = {
  brandTitle: "SIDDHI — THE CREATIVE DEVELOPER",

  person: {
    name: "Siddhi Chitroda",
    brandName: "SIDDHI CHITRODA",
    roleLabel: "INFORMATION TECHNOLOGY GRADUATE",
    focusLabel: "WEB DEVELOPMENT & AI APPLICATIONS",
    location: "Mumbai, Maharashtra",
    email: "siddhichitroda20@gmail.com",
    linkedin: "https://www.linkedin.com/in/siddhichitroda",
    github: "https://github.com/siddhichitroda",
    resumePath: "/resume/Siddhi_Chitroda_Resume.pdf",
    portraitPath: "/images/profile/siddhi-cutout.png",
  },

  seo: {
    title: "Siddhi Chitroda — The Creative Developer | Web & AI Portfolio",
    description:
      "Interactive 3D architectural portfolio of Siddhi Chitroda, Information Technology graduate building practical web applications, thoughtful UI/UX, and AI-powered systems.",
  },

  navItems: [
    { label: "Home", href: "#home", id: "home" },
    { label: "Doors", href: "#worlds", id: "worlds" },
    { label: "Story", href: "#story", id: "story" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] satisfies NavItem[],

  hero: {
    studioLabel: "SIDDHI — THE CREATIVE DEVELOPER",
    headlinePrefix: "Designing",
    headlineHighlight: "Architectural",
    headlineMid: "Web Spaces &",
    headlineEnd: "Practical AI.",
    supportingText:
      "Hi, I'm Siddhi Chitroda, an Information Technology graduate with hands-on experience in web development and building practical web applications. Step through the doors below to explore how I build, experiment with AI, shape interfaces, and create.",
    exploringLabel: "Currently exploring:",
    exploringTopics: [
      "Next.js",
      "AI Applications",
      "UI/UX Design",
    ],
    primaryCta: {
      label: "Explore My World",
      href: "#worlds",
    },
    secondaryCta: {
      label: "Contact Me",
      href: "#contact",
    },
  },

  personalStory: {
    sectionNumber: "02",
    sectionLabel: "PERSONAL STORY",
    heading: "Education, Experience & Growth",
    subtitle:
      "A clear view of my academic grounding in Information Technology, real-world website development internship, software builds, and ongoing explorations.",
    milestones: [
      {
        index: "01",
        period: "2023 — 2026",
        category: "Education",
        title: "Bachelor of Science in Information Technology",
        organization: "Nagindas Khandwala College · Mumbai (91%)",
        description:
          "Built a strong foundation in programming, relational databases, software testing, and web technologies while graduating in 2026 with a 91% score.",
        highlights: [
          "Core subjects spanning RDBMS, Python, Java, PHP, and Web Development",
          "Consistent academic performance culminating in 91% aggregate",
          "Applied classroom theory to practical academic software systems",
        ],
      },
      {
        index: "02",
        period: "July 2025 – September 2025",
        category: "Internship Experience",
        title: "Website Developer Intern",
        organization: "Creo Elements LLP",
        description:
          "Gained practical hands-on website development and maintenance experience working across WordPress, WooCommerce, and responsive frontend code.",
        highlights: [
          "Developed and maintained WordPress websites",
          "Customized themes, plugins, and WooCommerce features",
          "Built responsive web pages using HTML, CSS, Bootstrap, and JavaScript",
          "Performed website testing, debugging, and regular maintenance",
        ],
      },
      {
        index: "03",
        period: "Project Builds",
        category: "Web & AI Systems",
        title: "Turning Ideas into Working Software",
        organization: "MedIntel AI · Smart Canteen · Food Donation",
        description:
          "Developed full-stack and AI-assisted projects addressing everyday workflows—ranging from pharmaceutical complaint automation to campus queue management and food donation coordination.",
        highlights: [
          "MedIntel AI combining FastAPI, LangGraph, Groq API, PyMuPDF, and React",
          "Smart Canteen digital token and queue tracking using PHP & MySQL",
          "Food Donation platform linking food donors, NGOs, and volunteers",
        ],
      },
      {
        index: "04",
        period: "Now & Next",
        category: "Emerging Interests",
        title: "Always Learning. Always Building.",
        organization: "Next.js · AI Applications · Blockchain Fundamentals",
        description:
          "Continuously strengthening my engineering skills in modern React/Next.js interfaces, practical LLM workflows, design thinking in Figma, and foundational emerging technologies.",
        highlights: [
          "Next.js App Router & interactive UI craft",
          "Structured AI applications and extraction pipelines",
          "Blockchain & Web3 architectural fundamentals",
        ],
      },
    ] satisfies StoryMilestone[],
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
      "Click any project showcase to inspect its architecture, screenshots, verified technology stack, and source repository.",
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
    heading: "Skills & Ability Card",
    subtitle:
      "Tools and technologies I've worked with across programming, frontend engineering, databases, platforms, and software testing.",
    groups: [
      {
        category: "Programming",
        items: ["Python", "Core Java", "PHP", "JavaScript"],
      },
      {
        category: "Frontend",
        items: ["HTML5", "CSS3", "Bootstrap", "Responsive Web Design"],
      },
      {
        category: "Database",
        items: ["MySQL", "PostgreSQL", "Oracle", "RDBMS"],
      },
      {
        category: "Platforms and Tools",
        items: ["WordPress", "WooCommerce"],
      },
      {
        category: "Data and Testing",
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
    sectionNumber: "06",
    sectionLabel: "CONTACT",
    heading: "Have an Idea? Let's Connect.",
    subtitle:
      "I'm always interested in connecting with people, exploring opportunities and discussing interesting ideas in technology.",
  },

  footer: {
    tagline: "Designed with intention. Built with curiosity.",
  },
};
