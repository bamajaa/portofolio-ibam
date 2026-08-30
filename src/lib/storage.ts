"use client";

import type { Project, Skill, Experience, Contact, Music, About } from "@/types";
import { defaultProjects, defaultSkills, defaultExperience, defaultContact, defaultMusic, defaultAbout } from "@/data/default-data";

const STORAGE_KEYS = {
  projects: "portfolio_projects",
  skills: "portfolio_skills",
  experience: "portfolio_experience",
  contact: "portfolio_contact",
  music: "portfolio_music",
  about: "portfolio_about",
  initialized: "portfolio_initialized",
} as const;

function isClient(): boolean {
  return typeof window !== "undefined";
}

function safeParse<T>(key: string, fallback: T): T {
  if (!isClient()) return fallback;
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item) as T;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to save ${key}:`, error);
  }
}

function initializeStorage(): void {
  if (!isClient()) return;
  const initialized = localStorage.getItem(STORAGE_KEYS.initialized);
  if (!initialized) {
    safeSet(STORAGE_KEYS.projects, defaultProjects);
    safeSet(STORAGE_KEYS.skills, defaultSkills);
    safeSet(STORAGE_KEYS.experience, defaultExperience);
    safeSet(STORAGE_KEYS.contact, defaultContact);
    safeSet(STORAGE_KEYS.music, defaultMusic);
    safeSet(STORAGE_KEYS.about, defaultAbout);
    localStorage.setItem(STORAGE_KEYS.initialized, "true");
  }
}

export const storage = {
  initialize: initializeStorage,

  getProjects: (): Project[] => safeParse(STORAGE_KEYS.projects, defaultProjects),
  saveProjects: (projects: Project[]): void => safeSet(STORAGE_KEYS.projects, projects),

  getSkills: (): Skill[] => safeParse(STORAGE_KEYS.skills, defaultSkills),
  saveSkills: (skills: Skill[]): void => safeSet(STORAGE_KEYS.skills, skills),

  getExperience: (): Experience[] => safeParse(STORAGE_KEYS.experience, defaultExperience),
  saveExperience: (experience: Experience[]): void => safeSet(STORAGE_KEYS.experience, experience),

  getContact: (): Contact => safeParse(STORAGE_KEYS.contact, defaultContact),
  saveContact: (contact: Contact): void => safeSet(STORAGE_KEYS.contact, contact),

  getMusic: (): Music[] => safeParse(STORAGE_KEYS.music, defaultMusic),
  saveMusic: (music: Music[]): void => safeSet(STORAGE_KEYS.music, music),

  getAbout: (): About => safeParse(STORAGE_KEYS.about, defaultAbout),
  saveAbout: (about: About): void => safeSet(STORAGE_KEYS.about, about),

  resetAll: (): void => {
    if (!isClient()) return;
    safeSet(STORAGE_KEYS.projects, defaultProjects);
    safeSet(STORAGE_KEYS.skills, defaultSkills);
    safeSet(STORAGE_KEYS.experience, defaultExperience);
    safeSet(STORAGE_KEYS.contact, defaultContact);
    safeSet(STORAGE_KEYS.music, defaultMusic);
    safeSet(STORAGE_KEYS.about, defaultAbout);
  },

  clearAll: (): void => {
    if (!isClient()) return;
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  },
};

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}