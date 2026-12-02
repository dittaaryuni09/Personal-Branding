export type Language = 'id' | 'en';

export interface SocialLinks {
  linkedin?: string;
  instagram?: string;
  dribbble?: string;
  github?: string;
  twitter?: string;
  behance?: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  labelEn: string;
  context: string;
  contextEn: string;
}

export interface Profile {
  name: string;
  role: string;
  roleEn: string;
  tagline: string;
  taglineEn: string;
  bio: string;
  bioEn: string;
  philosophy: string;
  philosophyEn: string;
  location: string;
  locationEn: string;
  availability: string;
  availabilityEn: string;
  email: string;
  phone: string;
  avatarUrl: string;
  socialLinks: SocialLinks;
  stats: StatItem[];
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  role: string;
  roleEn: string;
  impact: string;
  impactEn: string;
  summary: string;
  summaryEn: string;
  challenge: string;
  challengeEn: string;
  solution: string;
  solutionEn: string;
  results: string[];
  resultsEn: string[];
  tags: string[];
  imageUrl: string;
  clientQuote?: {
    quote: string;
    quoteEn: string;
    author: string;
    companyRole: string;
  };
}

export interface ServiceItem {
  number: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  deliverables: string[];
  deliverablesEn: string[];
  keyMetric: string;
  keyMetricEn: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  roleEn: string;
  company: string;
  location: string;
  description: string;
  descriptionEn: string;
  highlights: string[];
  highlightsEn: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  degreeEn: string;
  institution: string;
  honors: string;
  honorsEn: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  content: string;
  contentEn: string;
  metric: string;
  metricEn: string;
}
