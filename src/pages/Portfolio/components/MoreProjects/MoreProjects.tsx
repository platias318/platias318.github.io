import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { moreProjects } from "@/data/projects";
import type { ProjectId } from "@/types/project.types";

import { moreProjectsStyles } from "./MoreProjects.styles";
import { ProjectRow } from "./ProjectRow/ProjectRow";

interface IMoreProjectsProps {
  onOpenProject: (projectId: ProjectId) => void;
}

export const MoreProjects = ({ onOpenProject }: IMoreProjectsProps) => {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      id="more-projects"
      aria-labelledby="more-projects-title"
      sx={moreProjectsStyles.section}
    >
      <Container maxWidth="lg" sx={moreProjectsStyles.container}>
        <Box sx={moreProjectsStyles.header}>
          <Box>
            <Typography
              component="p"
              variant="overline"
              sx={moreProjectsStyles.eyebrow}
            >
              {t("MoreProjects.eyebrow")}
            </Typography>
            <Typography
              id="more-projects-title"
              component="h2"
              variant="h2"
              sx={moreProjectsStyles.title}
            >
              {t("MoreProjects.title")}
            </Typography>
          </Box>
          <Typography
            component="p"
            variant="body1"
            sx={moreProjectsStyles.description}
          >
            {t("MoreProjects.description")}
          </Typography>
        </Box>

        <Box component="ul" sx={moreProjectsStyles.list}>
          {moreProjects.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              onOpenProject={onOpenProject}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
};
