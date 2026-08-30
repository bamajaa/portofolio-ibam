export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateProject(data: {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  year: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.title.trim()) {
    errors.title = "Title is required";
  } else if (data.title.length > 100) {
    errors.title = "Title must be less than 100 characters";
  }

  if (!data.description.trim()) {
    errors.description = "Description is required";
  } else if (data.description.length > 500) {
    errors.description = "Description must be less than 500 characters";
  }

  if (!data.technologies.length) {
    errors.technologies = "At least one technology is required";
  }

  if (data.githubUrl && !isValidUrl(data.githubUrl)) {
    errors.githubUrl = "Invalid GitHub URL";
  }

  if (data.liveUrl && !isValidUrl(data.liveUrl)) {
    errors.liveUrl = "Invalid Live URL";
  }

  if (!data.year.trim()) {
    errors.year = "Year is required";
  } else if (!/^\d{4}$/.test(data.year)) {
    errors.year = "Year must be 4 digits";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSkill(data: {
  name: string;
  category: string;
  level: number;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) {
    errors.name = "Name is required";
  }

  if (!data.category) {
    errors.category = "Category is required";
  }

  if (data.level < 0 || data.level > 100) {
    errors.level = "Level must be between 0 and 100";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateExperience(data: {
  title: string;
  description: string;
  year: string;
  type: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.title.trim()) {
    errors.title = "Title is required";
  }

  if (!data.description.trim()) {
    errors.description = "Description is required";
  }

  if (!data.year.trim()) {
    errors.year = "Year is required";
  } else if (!/^\d{4}$/.test(data.year)) {
    errors.year = "Year must be 4 digits";
  }

  if (!data.type) {
    errors.type = "Type is required";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContact(data: {
  email: string;
  github: string;
  instagram: string;
  linkedin: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (data.email && !isValidEmail(data.email)) {
    errors.email = "Invalid email address";
  }

  if (data.github && !isValidUrl(data.github)) {
    errors.github = "Invalid GitHub URL";
  }

  if (data.instagram && !isValidUrl(data.instagram)) {
    errors.instagram = "Invalid Instagram URL";
  }

  if (data.linkedin && !isValidUrl(data.linkedin)) {
    errors.linkedin = "Invalid LinkedIn URL";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateAbout(data: {
  bio: string;
  birthPlace: string;
  favoriteColor: string;
  currentFocus: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.bio.trim()) {
    errors.bio = "Bio is required";
  } else if (data.bio.length > 500) {
    errors.bio = "Bio must be less than 500 characters";
  }

  if (!data.birthPlace.trim()) {
    errors.birthPlace = "Birth place is required";
  }

  if (!data.favoriteColor.trim()) {
    errors.favoriteColor = "Favorite color is required";
  } else if (!/^#[0-9A-Fa-f]{6}$/.test(data.favoriteColor)) {
    errors.favoriteColor = "Color must be a valid hex color (e.g., #22c55e)";
  }

  if (!data.currentFocus.trim()) {
    errors.currentFocus = "Current focus is required";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}