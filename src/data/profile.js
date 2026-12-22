import { Code, Layers, Server } from "lucide-react";

export const HERO_DATA = {
  statusBadge: "Open to Software Engineering Internships",
  heading: "Hi, I'm Dushmantha Herath.",
  subheading: "Software Engineering Undergraduate & Full-Stack / AI Developer.",
  summary:
    "Building full-stack web applications and deterministic AI systems with clean architecture, scalable backends, and intuitive user interfaces.",
  backdropImage: "/images/hero-emerald-backdrop.webp",
  backdropAlt: "Dushmantha Herath against a deep emerald studio backdrop",
};

export const ABOUT_DATA = {
  eyebrow: "About Me",
  title: "Thoughtful interfaces, solid architecture.",
  portraitImage: "/images/about-portrait.webp",
  portraitAlt:
    "Portrait of Dushmantha Herath in graduation attire against a deep emerald studio backdrop",
  paragraphs: [
    "A software engineering student focused on building digital products that balance clean UI/UX with solid technical architecture. Actively applying fundamentals through independent full-stack and AI projects, continuous learning, and hands-on problem solving.",
    "I care about building products with people at the center, not just shipping screens that look good. My approach combines usability, performance, and technical clarity so each project is thoughtfully built, maintainable, and aligned with real user needs.",
  ],
};

export const SKILL_GROUPS = [
  {
    id: "languages",
    title: "Languages",
    icon: Code,
    description: "Foundational programming, querying, and semantic web markup.",
    skills: ["Python", "JavaScript (ES6+)", "SQL", "HTML/CSS"],
  },
  {
    id: "frameworks-ai",
    title: "Frameworks & AI",
    icon: Layers,
    description:
      "Full-stack web delivery and deterministic agent orchestration.",
    skills: [
      "React 19 (Vite)",
      "FastAPI",
      "Tailwind CSS",
      "SQLAlchemy",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    id: "databases-tools",
    title: "Databases & Tools",
    icon: Server,
    description:
      "Relational data persistence and collaborative version control.",
    skills: ["PostgreSQL", "Git/GitHub"],
  },
];

export const COURSEWORK = [
  "Data Structures & Algorithms",
  "OOP",
  "DBMS",
  "Web Development",
  "Software Architecture",
];

export const EDUCATION = [
  {
    id: "bse-ousl",
    period: "2024 – Present",
    degree: "Bachelor of Software Engineering (Hons)",
    institution: "Open University of Sri Lanka",
    description:
      "Focused on software architecture, object-oriented design, data structures & algorithms, and database management systems.",
  },
  {
    id: "ba-uok",
    period: "2022 – 2025",
    degree: "Bachelor of Arts (B.A.)",
    institution: "University of Kelaniya",
    description:
      "Completed undergraduate degree with Second Class Upper division (GPA 3.31).",
  },
  {
    id: "dit-uok",
    period: "2025",
    degree: "Diploma in Information Technology",
    institution: "University of Kelaniya",
    description:
      "Covered programming fundamentals, database management, web development, and software engineering principles.",
  },
];
