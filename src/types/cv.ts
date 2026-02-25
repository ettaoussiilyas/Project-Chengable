export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  summary: string;
  website?: string;
  linkedin?: string;
  github?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  category: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  technologies: string[];
  highlights: string[];
}

export interface Language {
  id: string;
  name: string;
  proficiency: "basic" | "conversational" | "professional" | "native";
}

export interface CVData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  languages: Language[];
}

export interface SessionData {
  id: string;
  cvData: CVData;
  selectedTemplate: string;
  createdAt: string;
  updatedAt: string;
  portfolioId?: string;
}

export type TemplateId =
  | "modern-minimal"
  | "professional-classic"
  | "creative-bold"
  | "tech-developer"
  | "elegant-serif";

export interface Template {
  id: TemplateId;
  name: string;
  description: string;
  thumbnail: string;
  category: "professional" | "creative" | "technical" | "minimal";
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export const DEFAULT_CV_DATA: CVData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    title: "",
    summary: "",
    website: "",
    linkedin: "",
    github: "",
  },
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  languages: [],
};
