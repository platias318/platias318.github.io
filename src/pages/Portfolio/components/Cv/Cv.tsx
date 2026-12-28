import DownloadRounded from "@mui/icons-material/DownloadRounded";
import LaunchRounded from "@mui/icons-material/LaunchRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";
import { Box, Button, Container, Tab, Tabs, Typography } from "@mui/material";
import { type ComponentType, type SyntheticEvent, useState } from "react";
import { useTranslation } from "react-i18next";

import { siteConfig, toPublicUrl } from "@/config/site";
import type { CvTabId } from "@/types/cv.types";

import { cvStyles } from "./Cv.styles";
import { CvPreviewDialog } from "./CvPreviewDialog/CvPreviewDialog";
import { AdditionalPanel } from "./panels/AdditionalPanel/AdditionalPanel";
import { EducationPanel } from "./panels/EducationPanel/EducationPanel";
import { ExperiencePanel } from "./panels/ExperiencePanel/ExperiencePanel";
import { OverviewPanel } from "./panels/OverviewPanel/OverviewPanel";
import { SkillsPanel } from "./panels/SkillsPanel/SkillsPanel";

const CV_TABS = [
  { id: "overview", labelKey: "CV.tabs.overview" },
  { id: "experience", labelKey: "CV.tabs.experience" },
  { id: "education", labelKey: "CV.tabs.education" },
  { id: "skills", labelKey: "CV.tabs.skills" },
  { id: "additional", labelKey: "CV.tabs.additional" },
] as const;

const CV_PANELS: Record<CvTabId, ComponentType> = {
  overview: OverviewPanel,
  experience: ExperiencePanel,
  education: EducationPanel,
  skills: SkillsPanel,
  additional: AdditionalPanel,
};

export const Cv = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<CvTabId>("overview");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const ActivePanel = CV_PANELS[activeTab];
  const cvHref = toPublicUrl(siteConfig.cv.path);

  const handleTabChange = (_event: SyntheticEvent, value: CvTabId) => {
    setActiveTab(value);
  };

  const handleOpenPreview = () => {
    setIsPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
  };

  return (
    <Box
      component="section"
      id="cv"
      aria-labelledby="cv-title"
      sx={cvStyles.section}
    >
      <Container maxWidth="lg" sx={cvStyles.container}>
        <Box sx={cvStyles.header}>
          <Box sx={cvStyles.heading}>
            <Typography
              component="p"
              variant="overline"
              sx={cvStyles.eyebrow}
            >
              {t("CV.eyebrow")}
            </Typography>
            <Typography
              id="cv-title"
              component="h2"
              variant="h2"
              sx={cvStyles.title}
            >
              {t("CV.title")}
            </Typography>
          </Box>

          <Box sx={cvStyles.aside}>
            <Typography
              component="p"
              variant="body1"
              sx={cvStyles.description}
            >
              {t("CV.description")}
            </Typography>
            <Box sx={cvStyles.actions}>
              <Button
                component="a"
                href={cvHref}
                download={siteConfig.cv.downloadFileName}
                variant="contained"
                color="primary"
                startIcon={<DownloadRounded />}
                sx={cvStyles.downloadButton}
              >
                {t("CV.downloadPdf")}
              </Button>
              <Button
                type="button"
                onClick={handleOpenPreview}
                variant="outlined"
                startIcon={<VisibilityRounded />}
                sx={cvStyles.previewButton}
              >
                {t("CV.previewPdf")}
              </Button>
              <Button
                component="a"
                href={cvHref}
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<LaunchRounded />}
                sx={cvStyles.openButton}
              >
                {t("CV.openInNewTab")}
              </Button>
            </Box>
          </Box>
        </Box>

        <Box sx={cvStyles.panel}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label={t("CV.tabsLabel")}
            sx={cvStyles.tabs}
          >
            {CV_TABS.map((tab) => (
              <Tab
                key={tab.id}
                value={tab.id}
                id={`cv-tab-${tab.id}`}
                aria-controls={`cv-panel-${tab.id}`}
                label={t(tab.labelKey)}
                sx={cvStyles.tab}
              />
            ))}
          </Tabs>
          <Box
            role="tabpanel"
            id={`cv-panel-${activeTab}`}
            aria-labelledby={`cv-tab-${activeTab}`}
            tabIndex={0}
            sx={cvStyles.tabPanel}
          >
            <ActivePanel />
          </Box>
        </Box>
      </Container>
      <CvPreviewDialog open={isPreviewOpen} onClose={handleClosePreview} />
    </Box>
  );
};
