import type { Localized } from "./i18n.types";

export type ProjectId =
  | "job-trackr"
  | "llm-bdd-thesis"
  | "restaurant-app"
  | "dungeon-escape"
  | "platform-runner"
  | "football-monopoly"
  | "ad-searcher"
  | "rubiks-cube-solver";

export type ProjectTier = "featured" | "more";

export interface IProjectLinks {
  github: string;
  live?: string;
  pdf?: Localized<string>;
}

export interface IProjectText {
  tagline: string;
  summary: string;
  highlights: readonly string[];
}

export interface IProject {
  id: ProjectId;
  tier: ProjectTier;
  name: Localized<string>;
  shortName: Localized<string>;
  context: Localized<string>;
  stack: readonly string[];
  links: IProjectLinks;
  text: Localized<IProjectText>;
}
