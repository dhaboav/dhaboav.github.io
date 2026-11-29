import rawEn from '@resources/data/en.json';
import rawId from '@resources/data/id.json';
import blogsData from '@resources/metadata/blogs.json';
import experiencesMeta from '@resources/metadata/experiences.json';
import personalInfoData from '@resources/metadata/personal.json';
import projectsMeta from '@resources/metadata/projects.json';
import skillsData from '@resources/metadata/skills.json';

import type { Localized } from '@/shared/i18n/types';
import { Github, Instagram, Linkedin } from '@/shared/ui/sns-icon';

import type {
  BlogItem,
  ExperienceMetadata,
  PersonalInfo,
  ProjectMetadata,
  SNSItem,
  SkillItem,
  dynamicData,
} from './types';

// Metadata
const projectMetaMap = new Map(
  projectsMeta.map((item) => [item.id, item] satisfies [number, ProjectMetadata]),
);
const experienceMetaMap = new Map(
  experiencesMeta.map((item) => [item.id, item] satisfies [number, ExperienceMetadata]),
);

// Combine data + metadata
function createLocalizedData(raw: typeof rawEn): dynamicData {
  return {
    ...raw,
    experience: raw.experience.map((item) => {
      const metadata = experienceMetaMap.get(item.id);
      if (!metadata) throw new Error(`Missing experience metadata: ${item.id}`);

      return { ...item, ...metadata };
    }),
    project: raw.project.map((item) => {
      const metadata = projectMetaMap.get(item.id);
      if (!metadata) throw new Error(`Missing project metadata: ${item.id}`);

      return { ...item, ...metadata };
    }),
  };
}

// Dynamic data
export const appData: Localized<dynamicData> = {
  en: createLocalizedData(rawEn),
  id: createLocalizedData(rawId),
};

// Fixed data
export const blogData: BlogItem[] = blogsData;
export const personalData: PersonalInfo = personalInfoData;
export const skillData: SkillItem[] = skillsData;

export const snsData: SNSItem[] = [
  { logo: Github, href: personalData.sns.github },
  { logo: Linkedin, href: personalData.sns.linkedin },
  { logo: Instagram, href: personalData.sns.instagram },
];
