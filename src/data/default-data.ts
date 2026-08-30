import type { Project, Skill, Experience, Contact, Music, About } from "@/types";

export const defaultProjects: Project[] = [
  {
    id: "1",
    title: "Studetools",
    description: "Student productivity web application for managing tasks, schedules, and notes.",
    technologies: ["Next.js", "React", "Node.js", "MySQL", "Tailwind CSS"],
    image: "/projects/studetools.png",
    githubUrl: "https://github.com/ihsanhafidz/studetools",
    liveUrl: "https://studetools.vercel.app",
    year: "2026",
    featured: true,
  },
  {
    id: "2",
    title: "Portfolio v1",
    description: "First personal portfolio website built with vanilla HTML, CSS, and JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/projects/portfolio-v1.png",
    githubUrl: "https://github.com/ihsanhafidz/portfolio-v1",
    liveUrl: "https://ihsanhafidz.vercel.app",
    year: "2025",
    featured: false,
  },
  {
    id: "3",
    title: "Task Manager API",
    description: "RESTful API for task management with authentication and database integration.",
    technologies: ["Node.js", "Express", "MySQL", "JWT"],
    githubUrl: "https://github.com/ihsanhafidz/task-manager-api",
    year: "2025",
    featured: false,
  },
];

export const defaultSkills: Skill[] = [
  { id: "1", name: "HTML", category: "Frontend", level: 85 },
  { id: "2", name: "CSS", category: "Frontend", level: 80 },
  { id: "3", name: "JavaScript", category: "Frontend", level: 75 },
  { id: "4", name: "TypeScript", category: "Frontend", level: 70 },
  { id: "5", name: "React", category: "Frontend", level: 75 },
  { id: "6", name: "Next.js", category: "Frontend", level: 70 },
  { id: "7", name: "Tailwind CSS", category: "Frontend", level: 80 },
  { id: "8", name: "Node.js", category: "Backend", level: 65 },
  { id: "9", name: "MySQL", category: "Database", level: 60 },
  { id: "10", name: "Git", category: "Tools", level: 80 },
  { id: "11", name: "GitHub", category: "Tools", level: 85 },
];

export const defaultExperience: Experience[] = [
  {
    id: "1",
    title: "Fundamental website - Coding Studio",
    description: "Learn the basic concepts of websites. Get to know and understand HTML and CSS.",
    year: "2025",
    type: "learning",
  },
  {
    id: "2",
    title: "Design Thinking - Samsung Solve For Tomorrow",
    description: "Getting to know the term \"Design Thinking\" and learning more deeply how to apply it in daily life.",
    year: "2026",
    type: "learning",
  },
  {
    id: "3",
    title: "Coding camp 2026 - DBS Foundation",
    description: "Deepen your knowledge of JavaScript, modularity, and Node.js for full-stack development.",
    year: "2026",
    type: "learning",
  },
  {
    id: "4",
    title: "AWS AI Academy - AWS",
    description: "Get to know artificial intelligence and how to use it, and learn about machine learning and cloud computing.",
    year: "2026",
    type: "learning",
  },
  {
    id: "5",
    title: "Microsoft Elevate Training Center - Microsoft",
    description: "The Microsoft Elevate Training Center focuses on developing future-ready technology skills, with a core curriculum covering Artificial Intelligence (AI), data science.",
    year: "2026",
    type: "learning",
  }
];

export const defaultContact: Contact = {
  email: "ihsanhafidz@example.com",
  github: "https://github.com/ihsanhafidz",
  instagram: "https://instagram.com/ihsanhafidz",
  linkedin: "https://linkedin.com/in/ihsanhafidz",
  other: "",
};

export const defaultMusic: Music[] = [];

export const defaultAbout: About = {
  bio: "My name is Ihsan Hafidz Assidiq. I am a student developer who's building, learning, and experimenting with technology. Currently focused on full-stack web development with Next.js and React.",
  birthPlace: "Jakarta, Indonesia",
  favoriteColor: "#10b981",
  currentFocus: "Full-stack Web Development",
};