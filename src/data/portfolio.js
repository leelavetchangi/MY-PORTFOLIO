import profilePhoto from "../assets/leela-profile.jpeg";
import learningMongoDbCertificate from "../assets/infosys-leela M.pdf";
import nodeJsCertificate from "../assets/infosys-leela Node.js.pdf";

export const profile = {
  name: "Vetchangi Sai Leela",
  shortName: "VS",
  photo: profilePhoto,
  role: "Full Stack Developer",
  focus: "MERN Stack",
  fellowship: "Aarohan AI Fellowship",
  batch: "2026",
  location: "Visakhapatnam",
  availability: "Open to internships and suitable full-time opportunities.",
  animatedRoles: ["Web Developer", "React Developer", "Full Stack Developer"],
  resumeHref: "/Leela-Resume.pdf",
  contactEmail: "leelavetchangi@gmail.com",
  github: "https://github.com/leelavetchangi",
  linkedin: "https://www.linkedin.com/in/vetchangi-leela-b91b53433",
  languages: ["Telugu", "English"],
};

export const codingPractice = {
  platform: "CareerEzi Coding Practice",
  problemsSolved: 33,
  description: "Regular coding practice as part of a continuous learning journey.",
};

export const education = {
  level: "Intermediate",
  institution: "Mother Teresa Vocational College",
  location: "Paderu",
  academicDetails: "",
};

export const fellowship = {
  name: profile.fellowship,
  batch: profile.batch,
  location: profile.location,
};

export const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export const certificates = [
  {
    title: "Learning MongoDB",
    issuer: "Infosys | Springboard",
    date: "November 20, 2026",
    credentialUrl: learningMongoDbCertificate,
    image: null,
  },
  {
    title: "Server-side Programming with Node.js for Beginners",
    issuer: "Infosys | Springboard",
    date: "November 19, 2026",
    credentialUrl: nodeJsCertificate,
    image: null,
  },
];

export const skillGroups = [
  {
    category: "frontend",
    title: "Frontend",
    color: "violet",
    status: "Knowledge & practice",
    description: "Core technologies for building user-friendly web interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    category: "backend",
    title: "Backend",
    color: "cyan",
    status: "Currently learning",
    description: "Building my understanding of server-side development.",
    skills: ["Node.js", "Express.js"],
  },
  {
    category: "database",
    title: "Database",
    color: "emerald",
    status: "Currently learning",
    description: "Learning to work with data and document databases.",
    skills: ["MongoDB"],
  },
  {
    category: "tools",
    title: "Tools",
    color: "orange",
    status: "Development workflow",
    description: "Tools I use while learning and building.",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    category: "programming",
    title: "Programming",
    color: "indigo",
    status: "Knowledge & practice",
    description: "Programming language currently included in my development toolkit.",
    skills: ["Python"],
  },
  {
    category: "ai-ml",
    title: "AI / ML",
    color: "indigo",
    status: "Editable",
    description: "Add technologies here as you study or practice them.",
    skills: [],
  },
];

export const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
];
