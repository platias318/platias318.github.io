import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { featuredProjects } from "@/data/projects";
import { normalizeLanguage } from "@/i18n";
import type { ProjectId } from "@/types/project.types";

import { featuredProjectsPanelStyles } from "./FeaturedProjectsPanel.styles";

interface IFeaturedProjectsPanelProps {
  onOpenProject: (projectId: ProjectId) => void;
}

export const FeaturedProjectsPanel = ({
  onOpenProject,
}: IFeaturedProjectsPanelProps) => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );
  const title = t("Hero.featuredTitle");

  return (
    <Box role="group" aria-label={title} sx={featuredProjectsPanelStyles.root}>
      <Box sx={featuredProjectsPanelStyles.heading}>
        <Typography
          component="h2"
          variant="overline"
          sx={featuredProjectsPanelStyles.title}
        >
          {title}
        </Typography>
        <Typography
          component="p"
          variant="body2"
          sx={featuredProjectsPanelStyles.hint}
        >
          {t("Hero.featuredHint")}
        </Typography>
      </Box>

      <Box sx={featuredProjectsPanelStyles.list}>
        {featuredProjects.map((project) => (
          <Box
            key={project.id}
            component="button"
            type="button"
            aria-label={t("Hero.featuredOpenProject", {
              project: project.name[language],
            })}
            onClick={() => onOpenProject(project.id)}
            sx={featuredProjectsPanelStyles.item}
          >
            <Box component="span" sx={featuredProjectsPanelStyles.itemCopy}>
              <Box
                component="span"
                sx={featuredProjectsPanelStyles.itemStack}
              >
                {project.stack.slice(0, 2).join(" · ")}
              </Box>
              <Box component="span" sx={featuredProjectsPanelStyles.itemName}>
                {project.shortName[language]}
              </Box>
            </Box>
            <ArrowForwardRounded
              aria-hidden="true"
              sx={featuredProjectsPanelStyles.itemArrow}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};
