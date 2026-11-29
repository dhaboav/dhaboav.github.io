import type { ComponentType, SVGProps } from 'react';

import type { AboutMeInfo } from '@/shared/types';

// Section
interface HeroSectionData {
  tag: {
    jobTitle: string;
    location: string;
  };
  subtitle: string;
  tagline: string;
  resumeLink: string;
}

interface AboutSectionData {
  subtitle: string;
  description: string;
  data: AboutMeInfo;
}

interface ContactSectionData {
  description: string;
  notification: {
    success: string;
    failure: string;
    pending: string;
  };
}

// Items
export interface SkillItem {
  category: string;
  stack: string[];
}

export interface ExperienceItem {
  id: number;
  badge?: string;
  timeperiod?: string;
  jobtitle: string;
  workplace?: string;
  tags?: string[];
  description?: string;
  highlights?: string[];
}

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  repoLink?: string;
  demoLink?: string;
}

export interface BlogItem {
  id: number;
  slug: string;
  tag: string;
  title: string;
  dateISO: string;
  excerpt: string;
}

// Renderer
export interface dynamicData {
  hero: HeroSectionData;
  about: AboutSectionData;
  experience: ExperienceItem[];
  project: ProjectItem[];
  contact: ContactSectionData;
}

// Fixed data
export type SNSItem = {
  logo: ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
};

export interface PersonalInfo {
  name: string;
  brandName: string;
  sns: {
    github: string;
    linkedin: string;
    instagram: string;
  };
}

// Types
export type ProjectMetadata = Pick<ProjectItem, 'id' | 'techStack' | 'repoLink' | 'demoLink'>;
export type ExperienceMetadata = Pick<ExperienceItem, 'id' | 'timeperiod' | 'workplace' | 'tags'>;
