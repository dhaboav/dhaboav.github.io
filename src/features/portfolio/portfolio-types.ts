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
  repoURL?: string | null;
  demoURL?: string | null;
}
