import CloseRounded from "@mui/icons-material/CloseRounded";
import DownloadRounded from "@mui/icons-material/DownloadRounded";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import LaunchRounded from "@mui/icons-material/LaunchRounded";
import { Box, Button, Dialog, IconButton, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { siteConfig, toPublicUrl } from "@/config/site";

import { cvPreviewDialogStyles } from "./CvPreviewDialog.styles";

interface ICvPreviewDialogProps {
  open: boolean;
  onClose: () => void;
}

const TITLE_ID = "cv-preview-title";
const DESCRIPTION_ID = "cv-preview-description";

export const CvPreviewDialog = ({ open, onClose }: ICvPreviewDialogProps) => {
  const { t } = useTranslation();
  const cvHref = toPublicUrl(siteConfig.cv.path);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      aria-labelledby={TITLE_ID}
      aria-describedby={DESCRIPTION_ID}
      slotProps={{ paper: { sx: cvPreviewDialogStyles.paper } }}
    >
      <Box sx={cvPreviewDialogStyles.header}>
        <Box sx={cvPreviewDialogStyles.headerTop}>
          <Typography
            component="p"
            variant="overline"
            sx={cvPreviewDialogStyles.eyebrow}
          >
            {t("CV.eyebrow")}
          </Typography>
          <IconButton
            type="button"
            aria-label={t("CV.closePreview")}
            onClick={onClose}
            sx={cvPreviewDialogStyles.closeButton}
          >
            <CloseRounded />
          </IconButton>
        </Box>
        <Typography
          id={TITLE_ID}
          component="h2"
          variant="h3"
          sx={cvPreviewDialogStyles.title}
        >
          {t("CV.pdfDialogTitle")}
        </Typography>
        <Typography
          id={DESCRIPTION_ID}
          component="p"
          variant="body1"
          sx={cvPreviewDialogStyles.description}
        >
          {t("CV.pdfDialogDescription")}
        </Typography>
      </Box>

      <Box sx={cvPreviewDialogStyles.body}>
        <Box sx={cvPreviewDialogStyles.frame}>
          <Box
            component="iframe"
            src={cvHref}
            title={t("CV.pdfIframeTitle")}
            sx={cvPreviewDialogStyles.iframe}
          />
        </Box>
        <Box sx={cvPreviewDialogStyles.notes}>
          <Typography
            component="p"
            variant="caption"
            sx={cvPreviewDialogStyles.noteText}
          >
            {t("CV.originalNote")}
          </Typography>
          <Box sx={cvPreviewDialogStyles.fallbackNote}>
            <InfoOutlined
              aria-hidden="true"
              sx={cvPreviewDialogStyles.fallbackIcon}
            />
            <Typography
              component="span"
              variant="caption"
              sx={cvPreviewDialogStyles.noteText}
            >
              {t("CV.pdfUnsupported")}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={cvPreviewDialogStyles.actions}>
        <Button
          component="a"
          href={cvHref}
          download={siteConfig.cv.downloadFileName}
          variant="contained"
          color="primary"
          startIcon={<DownloadRounded />}
          sx={cvPreviewDialogStyles.downloadButton}
        >
          {t("CV.downloadPdf")}
        </Button>
        <Button
          component="a"
          href={cvHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          endIcon={<LaunchRounded />}
          sx={cvPreviewDialogStyles.openButton}
        >
          {t("CV.openInNewTab")}
        </Button>
      </Box>
    </Dialog>
  );
};
