import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Box } from "@mui/material";

import { usePortfolioTranslation } from "@/i18n/usePortfolioTranslation";
import type { IProject, ProjectId } from "@/types/project.types";

import { projectRowStyles } from "./ProjectRow.styles";

interface IProjectRowProps {
  project: IProject;
  onOpenProject: (projectId: ProjectId) => void;
}

export const ProjectRow = ({ project, onOpenProject }: IProjectRowProps) => {
  const { t, language } = usePortfolioTranslation();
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
