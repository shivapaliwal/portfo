export type SectionId =
  | 'about'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'education'
  | 'certifications'
  | 'leadership'
  | 'awards'
  | 'contact'
  | 'game';

export type ThemeId = 'neural-dark' | 'jupyter-midnight' | 'cuda-emerald';

export interface SectionItem {
  id: SectionId;
  title: string;
  language: string;
  path: string;
  badge?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
  tooltip: string;
  kind: 'linkedin' | 'github' | 'website' | 'email' | 'phone';
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  timeframe: string;
  category: 'Co-Founder & Leadership' | 'Freelance AI/ML' | 'Internship';
  description: string[];
  technologies?: string[];
  link?: string;
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  timeframe?: string;
  domain: 'Computer Vision' | 'Predictive ML' | 'Reinforcement Learning' | 'Blockchain & Full-Stack';
  description: string;
  highlights: string[];
  techStack: string[];
  status: string;
  links?: { label: string; url: string }[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  timeframe: string;
  specialization?: string;
  cgpa?: string;
  coursework?: string[];
}

export interface CertificationItem {
  name: string;
  kind: 'Certificate' | 'Notebooks';
  category: 'AI & Deep Learning' | 'Data Science & Python' | 'Algorithms & C++' | 'Systems & Delivery';
  focus: string;
  note?: string;
  verifyUrl?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  timeframe: string;
  description: string[];
  tags?: string[];
}

export interface AwardItem {
  title: string;
  year: string;
  category: string;
  description: string;
  highlight?: string;
}
