export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  year: string;
  featured: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools" | "Other";
  level: number;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  year: string;
  type: "learning" | "project" | "milestone";
}

export interface Contact {
  email: string;
  github: string;
  instagram: string;
  linkedin: string;
  other: string;
}

export interface Music {
  id: string;
  platform: "youtube" | "spotify";
  url: string;
  title: string;
  artist?: string;
  thumbnail?: string;
  trackId?: string;
}

export interface About {
  bio: string;
  birthPlace: string;
  favoriteColor: string;
  currentFocus: string;
}

export interface AdminStats {
  totalProjects: number;
  totalSkills: number;
  totalExperiences: number;
  musicStatus: "configured" | "empty";
}

export interface NavItem {
  label: string;
  href: string;
}