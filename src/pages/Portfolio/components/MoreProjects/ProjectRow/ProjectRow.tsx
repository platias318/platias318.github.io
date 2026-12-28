import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import { normalizeLanguage } from "@/i18n";
import type { IProject, ProjectId } from "@/types/project.types";

import { projectRowStyles } from "./ProjectRow.styles";

interface IProjectRowProps {
  project: IProject;
  onOpenProject: (projectId: ProjectId) => void;
}

export const ProjectRow = ({ project, onOpenProject }: IProjectRowProps) => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );
  const name = project.name[language];

  return (
    <Box component="li" sx={projectRowStyles.item}>
      <Box
        component="button"
        type="button"
        aria-label={t("Work.openProject", { project: name })}
        onClick={() => onOpenProject(project.id)}
        sx={projectRowStyles.button}
      >
        <Box component="span" sx={projectRowStyles.copy}>
          <Box component="span" sx={projectRowStyles.name}>
            {name}
          </Box>
          <Box component="span" sx={projectRowStyles.context}>
            {project.context[language]}
          </Box>
        </Box>
        <Box component="span" sx={projectRowStyles.stack}>
          {project.stack.join(" · ")}
        </Box>
        <ArrowForwardRounded
          aria-hidden="true"
          sx={projectRowStyles.arrow}
        />
      </Box>
    </Box>
  );
};
