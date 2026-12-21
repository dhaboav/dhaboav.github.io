import type { ComponentType, SVGProps } from 'react';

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

export type SNSItem = {
  logo: ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
};
