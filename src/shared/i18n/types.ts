import type { AboutMeInfo } from '../types';

export const languages = [
  { flag: '🇺🇸', label: 'en', full: 'English' },
  { flag: '🇮🇩', label: 'id', full: 'Indonesia' },
] as const;

export type SupportedLang = (typeof languages)[number]['label'];
export type Localized<T> = Record<SupportedLang, T>;
export type LangContextType = {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
};

// General UI
interface Navbar {
  aboutLabel: string;
  experienceLabel: string;
  projectLabel: string;
  contactLabel: string;
  blogLabel: string;
}

interface ShowmoreButton {
  expand: string;
  collapse: string;
}

// Homepage Sections
interface Section {
  sectionTitle: string;
  subtitle: string;
}

interface HeroSection {
  projectLabel: string;
  resumeLabel: string;
  blogLabel: string;
}

interface AboutSection extends Section {
  labels: AboutMeInfo;
}

interface ExperienceSection extends Section {
  skillsLabel: string;
}

interface ContactSection extends Section {
  formLabels: {
    name: string;
    message: string;
  };
  placeholders: {
    name: string;
    email: string;
    message: string;
  };
  submitButton: string;
}

// Pages
interface BlogPage {
  headerTag: string;
  headerTitle: {
    part1: string;
    part2: string;
  };
  latestBadge: string;
  searchPlaceholder: string;
  emptyState: string;
  readButton: string;
}

interface BlogDetail {
  loadingPageLabel: string;
  backButtonLabel: string;
}

interface NotfoundPage extends Section {
  backButtonLabel: string;
}

// Renderer
export interface Translations {
  navbar: Navbar;
  showMore: ShowmoreButton;

  hero: HeroSection;
  about: AboutSection;
  experience: ExperienceSection;
  project: Section;
  contact: ContactSection;

  blogPage: BlogPage;
  blogDetail: BlogDetail;
  notfoundPage: NotfoundPage;
}
