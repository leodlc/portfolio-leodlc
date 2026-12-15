export const LANGUAGES = ['es', 'en'] as const;

export type Language = (typeof LANGUAGES)[number];

export type ExperienceId = 'tandicorp' | 'securityData' | 'uhshops';

export type ProjectId = 'signLanguage' | 'springerArticle' | 'rutaMovil';

export type SkillGroupId = 'python' | 'java' | 'dotnet' | 'cloud' | 'databases' | 'tools' | 'other';

export type SectionId = 'about' | 'experience' | 'projects' | 'skills' | 'education' | 'contact';

export interface Stat {
  value: string;
  label: string;
}

export interface ExperienceEntry {
  id: ExperienceId;
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectEntry {
  id: ProjectId;
  title: string;
  description: string;
}

/**
 * Shape every locale must implement. Typing each dictionary as `Translations`
 * makes a missing or extra key a compile-time error.
 */
export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: Record<SectionId, string> & {
    ariaLabel: string;
  };
  languageToggle: {
    label: string;
    ariaLabel: string;
  };
  hero: {
    greeting: string;
    role: string;
    summary: string;
    photoAlt: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    stats: Stat[];
  };
  experience: {
    title: string;
    techLabel: string;
    items: ExperienceEntry[];
  };
  projects: {
    title: string;
    linkLabel: string;
    items: ProjectEntry[];
  };
  skills: {
    title: string;
    groups: Record<SkillGroupId, string>;
  };
  education: {
    title: string;
    degree: string;
    institution: string;
    location: string;
    date: string;
    languagesTitle: string;
    languages: string[];
    softSkillsTitle: string;
    softSkills: string[];
  };
  contact: {
    title: string;
    body: string;
    emailCta: string;
  };
  footer: {
    builtWith: string;
  };
}
