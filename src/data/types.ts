export type ProjectCategory =
  | "fullstack"
  | "systems"
  | "infra"
  | "ai"
  | "frontend"
  | "backend";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  docUrl?: string;
  category: ProjectCategory;
  tags: string[];
  features: string[];
}

export type SkillIconKey =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "devops"
  | "tools"
  | "other";

export interface SkillCategory {
  name: string;
  skills: string[];
  icon?: SkillIconKey;
  span?: string;
  dotted?: boolean;
}

export interface ExperienceItem {
  title: string;
  company: string;
  logo?: string;
  logoTheme?: "light" | "dark" | "neutral";
  location: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  description: string;
  achievements: string[];
  keySkills?: string[];
}

export interface OpenSourceItem {
  organization: string;
  repo?: string;
  role: "Contributor" | "Mentor";
  period: string;
  description: string;
  contributions: string[];
  impact?: string[];
  links?: {
    pr?: string;
    repo?: string;
  };
  tech: string[];
}

export interface ClubItem {
  name: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  keySkills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "X" | "Instagram";
  url: string;
  handle: string;
}

export interface ReadItem {
  title: string;
  author: string;
  source: string;
  url: string;
  dateRead: string;
  topic: string;
  takeaway: string;
  current?: boolean;
}
