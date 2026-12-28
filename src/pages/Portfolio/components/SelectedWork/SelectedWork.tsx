import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { featuredProjects } from "@/data/projects";
import type { ProjectId } from "@/types/project.types";

import { ProjectCard } from "./ProjectCard/ProjectCard";
import { selectedWorkStyles } from "./SelectedWork.styles";

interface ISelectedWorkProps {
  onOpenProject: (projectId: ProjectId) => void;
}

export const SelectedWork = ({ onOpenProject }: ISelectedWorkProps) => {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      id="work"
      aria-labelledby="work-title"
      sx={selectedWorkStyles.section}
    >
      <Container maxWidth="lg" sx={selectedWorkStyles.container}>
        <Box sx={selectedWorkStyles.header}>
          <Box>
            <Typography
              component="p"
              variant="overline"
              sx={selectedWorkStyles.eyebrow}
            >
              {t("Work.eyebrow")}
            </Typography>
            <Typography
              id="work-title"
              component="h2"
              variant="h2"
              sx={selectedWorkStyles.title}
            >
              {t("Work.title")}
            </Typography>
          </Box>
          <Typography
            component="p"
            variant="body1"
            sx={selectedWorkStyles.description}
          >
            {t("Work.description")}
          </Typography>
        </Box>

        <Box sx={selectedWorkStyles.grid}>
          {featuredProjects.map((project) => (
            <ProjectCard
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
