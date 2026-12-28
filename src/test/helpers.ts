import { getProjectById } from "@/data/projects";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import type { IProject, ProjectId } from "@/types/project.types";

export const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

export const requireProject = (id: ProjectId): IProject => {
  const project = getProjectById(id);

  if (!project) {
    throw new Error(`Missing project: ${id}`);
  }

  return project;
};
