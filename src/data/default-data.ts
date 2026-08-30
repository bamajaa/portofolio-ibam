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
    title: "Poetry Writing Training - Nyala Akademi",
    description: "poetry writing training",
    year: "2024",
    type: "learning",
  },
  {
    id: "2",
    title: "2D Game Creation Training - Politeknik Negeri Media Kreati",
    description: "Learn to create 2D games using Unity and design game assets.",
    year: "2026",
    type: "learning",
  },
  {
    id: "3",
    title: "industrial visits - PT Wisesa Teknologi",
    description: "Learning database basics and SQL, and trying out MySQL queries.",
    year: "2025",
    type: "learning",
  },
  {
    id: "4",
    title: "Front end fundamental - SekolahKoding",
    description: "Learn the fundamentals of becoming a front-end developer. Learn the basics of HTML CSS.",
    year: "2025",
    type: "learning",
  },
  {
    id: "5",
    title: "Fundamental website - Coding Studio",
    description: "Learn the basic concepts of websites. Get to know and understand HTML and CSS.",
    year: "2025",
    type: "learning",
  },
  {
    id: "6",
    title: "Design Thinking - Samsung Solve For Tomorrow",
    description: "Getting to know the term \"Design Thinking\" and learning more deeply how to apply it in daily life.",
    year: "2026",
    type: "learning",
  },
  {
    id: "7",
    title: "Coding camp 2026 - DBS Foundation",
    description: "Deepen your knowledge of JavaScript, modularity, and Node.js for full-stack development.",
    year: "2026",
    type: "learning",
  },
  {
    id: "8",
    title: "AWS AI Academy - AWS",
    description: "Get to know artificial intelligence and how to use it, and learn about machine learning and cloud computing.",
    year: "2026",
    type: "learning",
  },
  {
    id: "9",
    title: "Microsoft Elevate Training Center - Microsoft",
    description: "The Microsoft Elevate Training Center focuses on developing future-ready technology skills, with a core curriculum covering Artificial Intelligence (AI), data science, and programming. Participants will learn everything from the fundamentals of Python programming and data processing to the implementation of Machine Learning. Additionally, the program teaches how to build Generative AI applications using the Microsoft Azure platform and manage data using modern approaches via Microsoft Fabric.",
    year: "2026",
    type: "learning",
  }
];

export const defaultMusic: Music[] = [
  {
    id: "1",
    platform: "spotify",
    title: "Berdansalah, Karir Ini Tak Ada Arti",
    artist: "Hindia",
    url: "https://open.spotify.com/track/2SmKwCCSiUTjtR8l8rv6MS",
    thumbnail: "" // Isi dengan link gambar album Google jika ada
  }
];

export const defaultContact: Contact = {
  email: "ihsanha1305@gmail.com",
  github: "https://github.com/ihsanhafidz",
  instagram: "https://instagram.com/ihsanhafidz",
  linkedin: "https://linkedin.com/in/ihsanhafidz",
  other: "",
};

export const defaultAbout: About = {
  bio: "My name is ihsan hafidz assidiq i am a Software Engineering (RPL) student at SMK Negeri 1 Jakarta, currently working toward becoming a future Full-Stack Developer. Although I am still developing my skills and gaining experience, I am confident in my ability to compete in the AI-driven era by effectively leveraging artificial intelligence.",
  birthPlace: "Jakarta, Indonesia",
  favoriteColor: "#10b981",
  currentFocus: "Full-stack Web Development",
};
