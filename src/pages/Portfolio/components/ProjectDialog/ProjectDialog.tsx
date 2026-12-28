import CloseRounded from "@mui/icons-material/CloseRounded";
import DownloadRounded from "@mui/icons-material/DownloadRounded";
import GitHub from "@mui/icons-material/GitHub";
import LaunchRounded from "@mui/icons-material/LaunchRounded";
import {
  Box,
  Button,
  Chip,
  Dialog,
  IconButton,
  Typography,
} from "@mui/material";

import { toPublicUrl } from "@/config/site";
import { usePortfolioTranslation } from "@/i18n/usePortfolioTranslation";
import type { IProject } from "@/types/project.types";

import { projectDialogStyles } from "./ProjectDialog.styles";

interface IProjectDialogProps {
  project: IProject | null;
  onClose: () => void;
}

const LABEL_ID = "project-dialog-label";
const DESCRIPTION_ID = "project-dialog-description";

export const ProjectDialog = ({ project, onClose }: IProjectDialogProps) => {
  const { t, language } = usePortfolioTranslation();

  const name = project?.name[language] ?? "";
  const content = project?.text[language];

  return (
    <Dialog
      open={Boolean(project)}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      aria-labelledby={LABEL_ID}
      aria-describedby={DESCRIPTION_ID}
      slotProps={{ paper: { sx: projectDialogStyles.paper } }}
    >
      {project && content ? (
        <>
          <Box
            component="span"
            id={LABEL_ID}
            sx={projectDialogStyles.visuallyHidden}
          >
            {t("Project.dialogLabel", { project: name })}
          </Box>
          <Box sx={projectDialogStyles.header}>
            <Box aria-hidden="true" sx={projectDialogStyles.headerGrid} />
            <Box sx={projectDialogStyles.headerTop}>
              <Typography
                component="p"
                variant="overline"
                sx={projectDialogStyles.context}
              >
                {project.context[language]}
              </Typography>
              <IconButton
                type="button"
                aria-label={t("Project.closeDialog")}
                onClick={onClose}
                sx={projectDialogStyles.closeButton}
              >
                <CloseRounded />
              </IconButton>
            </Box>
            <Typography
              component="h2"
              variant="h3"
              sx={projectDialogStyles.title}
            >
              {name}
            </Typography>
            <Typography
              component="p"
              variant="body1"
              sx={projectDialogStyles.tagline}
            >
              {content.tagline}
            </Typography>
          </Box>

          <Box sx={projectDialogStyles.body}>
            <Typography
              id={DESCRIPTION_ID}
              component="p"
              variant="body1"
              sx={projectDialogStyles.summary}
            >
              {content.summary}
            </Typography>

            <Box sx={projectDialogStyles.section}>
              <Typography
                component="h3"
                variant="overline"
                sx={projectDialogStyles.sectionLabel}
              >
                {t("Project.stackLabel")}
              </Typography>
              <Box sx={projectDialogStyles.chips}>
                {project.stack.map((technology) => (
                  <Chip
                    key={technology}
                    label={technology}
                    size="small"
                    variant="outlined"
                    sx={projectDialogStyles.chip}
                  />
                ))}
              </Box>
            </Box>

            <Box sx={projectDialogStyles.section}>
              <Typography
                component="h3"
                variant="overline"
                sx={projectDialogStyles.sectionLabel}
              >
                {t("Project.highlightsLabel")}
              </Typography>
              <Box component="ul" sx={projectDialogStyles.highlights}>
                {content.highlights.map((highlight, index) => (
                  <Box
                    component="li"
                    key={highlight}
                    sx={projectDialogStyles.highlight}
                  >
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={projectDialogStyles.highlightIndex}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Box>
                    <Typography
                      component="span"
                      variant="body2"
                      sx={projectDialogStyles.highlightText}
                    >
                      {highlight}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          <Box sx={projectDialogStyles.actions}>
            <Button
              component="a"
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              startIcon={<GitHub />}
              aria-label={t("Project.openGithub", { project: name })}
              sx={projectDialogStyles.actionButton}
            >
              {t("Project.viewOnGithub")}
            </Button>
            {project.links.pdf ? (
              <>
                <Button
                  component="a"
                  href={toPublicUrl(project.links.pdf[language])}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  endIcon={<LaunchRounded />}
                  aria-label={t("Contact.opensInNewTab", {
                    label: t("Project.readPdf"),
                  })}
                  sx={projectDialogStyles.actionButton}
                >
                  {t("Project.readPdf")}
                </Button>
                <Button
                  component="a"
                  href={toPublicUrl(project.links.pdf[language])}
                  download
                  variant="contained"
                  color="primary"
                  startIcon={<DownloadRounded />}
                  sx={projectDialogStyles.liveButton}
                >
                  {t("Project.downloadPdf")}
                </Button>
              </>
            ) : null}
            {project.links.live ? (
              <Button
                component="a"
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                color="primary"
                endIcon={<LaunchRounded />}
                aria-label={t("Project.openLiveDemo", { project: name })}
                sx={projectDialogStyles.liveButton}
              >
                {t("Project.liveDemo")}
              </Button>
            ) : null}
          </Box>
        </>
      ) : null}
    </Dialog>
  );
};
