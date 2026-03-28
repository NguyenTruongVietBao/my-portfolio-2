export interface SocialLink {
  label: string;
  url: string;
  icon: "github" | "linkedin" | "twitter" | "email" | "website";
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  tagline: string;
  description: string;
  location: string;
  availableForWork: boolean;
  email: string;
  resumeUrl?: string;
  avatar?: string;
  social: SocialLink[];
}

export interface TechBadge {
  name: string;
  color?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: TechBadge[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
}

export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  duration: string;
  startDate: string;
  endDate?: string;
  description: string;
  highlights: string[];
  tech: string[];
  type: "full-time" | "contract" | "freelance" | "internship";
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  id: string;
  category: string;
  icon: string;
  items: SkillItem[];
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skills: SkillCategory[];
}
