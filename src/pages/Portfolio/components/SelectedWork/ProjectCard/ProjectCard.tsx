import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { normalizeLanguage } from "@/i18n";
import type { IProject, ProjectId } from "@/types/project.types";

import { projectCardStyles } from "./ProjectCard.styles";

interface IProjectCardProps {
  project: IProject;
  onOpenProject: (projectId: ProjectId) => void;
}

export const ProjectCard = ({ project, onOpenProject }: IProjectCardProps) => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );
  const name = project.name[language];
  const content = project.text[language];

  return (
    <Box component="article" sx={projectCardStyles.card}>
      <Typography
        component="p"
        variant="overline"
        sx={projectCardStyles.context}
      >
        {project.context[language]}
      </Typography>
      <Typography component="h3" variant="h4" sx={projectCardStyles.title}>
        {name}
      </Typography>
      <Typography component="p" variant="body2" sx={projectCardStyles.tagline}>
        {content.tagline}
      </Typography>

      <Box sx={projectCardStyles.footer}>
        <Typography component="p" variant="caption" sx={projectCardStyles.stack}>
          {project.stack.join(" · ")}
        </Typography>
        <Box component="span" data-card-cta sx={projectCardStyles.details}>
          {t("Project.viewDetails")}
          <ArrowForwardRounded
            aria-hidden="true"
            sx={projectCardStyles.detailsArrow}
          />
        </Box>
      </Box>

      <Box
        component="button"
        type="button"
        aria-label={t("Work.openProject", { project: name })}
        onClick={() => onOpenProject(project.id)}
        sx={projectCardStyles.overlayButton}
      />
    </Box>
  );
};
