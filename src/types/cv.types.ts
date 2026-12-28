import type { Localized } from "./i18n.types";

export type CvTabId =
  | "overview"
  | "experience"
  | "education"
  | "skills"
  | "additional";

export interface ICvExperience {
  id: string;
  company: string;
  url: string;
  role: Localized<string>;
  period: Localized<string>;
  highlights: Localized<readonly string[]>;
}

export interface ICvEducation {
  id: string;
  institution: Localized<string>;
  url: string;
  degree: Localized<string>;
  period: Localized<string>;
  grade: Localized<string>;
  details: Localized<readonly string[]>;
}

export interface ICvSkillGroup {
  id: string;
  category: Localized<string>;
  items: Localized<readonly string[]>;
}

export interface ICvLanguageEntry {
  id: string;
  language: Localized<string>;
  proficiency: Localized<string>;
}

export interface ICvAdditionalEntry {
  id: string;
  title: Localized<string>;
  description: Localized<string>;
}
