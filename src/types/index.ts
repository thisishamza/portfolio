export interface Profile {
  name: string;
  title: string;
  location: string;
  availability: string;
  summary: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  suite: string;
  details: string[];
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
  stack: string[];
}

export interface SideProject {
  id: string;
  name: string;
  description: string;
  stack: string[];
  url: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
}

export interface OtherProject {
  id: string;
  name: string;
  area: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
