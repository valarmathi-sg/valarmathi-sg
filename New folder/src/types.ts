export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  impactMetrics: string[];
  challenges: string[];
  solutions: string[];
  duration: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  company: string;
  description: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  iconName: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  message: string;
  timestamp: string;
}
