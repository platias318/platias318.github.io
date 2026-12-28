import { Box } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { getProjectById } from "@/data/projects";
import type { ProjectId } from "@/types/project.types";

import { About } from "./components/About/About";
import { Contact } from "./components/Contact/Contact";
import { Cv } from "./components/Cv/Cv";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { MoreProjects } from "./components/MoreProjects/MoreProjects";
import { ProjectDialog } from "./components/ProjectDialog/ProjectDialog";
import { SelectedWork } from "./components/SelectedWork/SelectedWork";
import { portfolioPageStyles } from "./PortfolioPage.styles";

export const PortfolioPage = () => {
  const { t } = useTranslation();
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(
    null,
  );

  const activeProject = activeProjectId
    ? (getProjectById(activeProjectId) ?? null)
    : null;

  const handleOpenProject = (projectId: ProjectId) => {
    setActiveProjectId(projectId);
  };

  const handleCloseProject = () => {
    setActiveProjectId(null);
  };

  return (
    <Box id="top" sx={portfolioPageStyles.root}>
      <Box
        component="a"
        href="#main-content"
        sx={portfolioPageStyles.skipLink}
      >
        {t("Nav.skipToContent")}
      </Box>
      <Header />
      <Box
        component="main"
        id="main-content"
        tabIndex={-1}
        aria-label="Portfolio"
        sx={portfolioPageStyles.main}
      >
        <Hero onOpenProject={handleOpenProject} />
        <SelectedWork onOpenProject={handleOpenProject} />
        <MoreProjects onOpenProject={handleOpenProject} />
        <About />
        <Cv />
        <Contact />
      </Box>
      <Footer />
      <ProjectDialog project={activeProject} onClose={handleCloseProject} />
    </Box>
  );
};
