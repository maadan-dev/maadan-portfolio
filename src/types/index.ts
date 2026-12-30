export interface Project {
  title: string;
  role: string;
  problem: string;
  execution: string;
  result: string;
  tech: string[];
  image: string;
  link?: string;
  linkLabel?: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
  extraLinks?: Array<{
    label: string;
    href: string;
  }>;
  featured?: boolean;
  highlights?: string[];
  github?: string;
  caseStudy?: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  lastUpdated?: string;
  readTime: string;
  category: string;
  ogImage?: string;
  closingQuote?: string;
}

