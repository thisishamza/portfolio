export interface Profile {
  name: string;
  title: string;
  location: string;
  availability: string;
  headline: string;
  subline: string;
  email: string;
  github: string;
  linkedin: string;
  medium: string;
  resumeUrl: string;
}

export interface About {
  paragraph: string;
  photo?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  suite: string;
  outcomes: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
}

export interface Project {
  id: string;
  name: string;
  context: string;
  summary: string;
  metric: string;
  stack: string[];
}

export type SideProjectPreview = 'vocab' | 'lab' | 'clinic' | 'khata' | 'zamanat';

export interface SideProject {
  id: string;
  name: string;
  description: string;
  preview: SideProjectPreview;
  previewImage?: string;
  stack: string[];
  url?: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
}

export interface OtherProject {
  id: string;
  name: string;
}

export interface PipelineStep {
  id: string;
  title: string;
  caption: string;
}

export interface SkillItem {
  name: string;
  daily?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
