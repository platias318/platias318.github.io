import { alpha, type SxProps, type Theme } from "@mui/material";

import { SURFACES } from "@/theme/theme";

interface ICvStyles {
  section: SxProps<Theme>;
  container: SxProps<Theme>;
  header: SxProps<Theme>;
  heading: SxProps<Theme>;
  eyebrow: SxProps<Theme>;
  title: SxProps<Theme>;
  aside: SxProps<Theme>;
  description: SxProps<Theme>;
  actions: SxProps<Theme>;
  downloadButton: SxProps<Theme>;
  previewButton: SxProps<Theme>;
  openButton: SxProps<Theme>;
  panel: SxProps<Theme>;
  tabs: SxProps<Theme>;
  tab: SxProps<Theme>;
  tabPanel: SxProps<Theme>;
}

export const cvStyles: ICvStyles = {
  section: (theme: Theme) => ({
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink950,
    scrollMarginTop: "84px",
  }),
  container: {
    px: { xs: 2, sm: 3, md: 4 },
    py: { xs: 7, md: 9 },
  },
  header: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      md: "minmax(0, 0.95fr) minmax(0, 1.05fr)",
    },
    alignItems: { xs: "start", md: "end" },
    gap: { xs: 2.5, md: 4 },
    mb: { xs: 4, md: 5 },
  },
  heading: {
    maxWidth: 520,
  },
  eyebrow: {
    color: "secondary.main",
  },
  title: {
    mt: 1.25,
    color: "text.primary",
    fontSize: {
      xs: "clamp(1.9rem, 8vw, 2.4rem)",
      md: "clamp(2.4rem, 3.4vw, 3rem)",
    },
    lineHeight: 1.08,
    letterSpacing: "-0.03em",
    textWrap: "balance",
  },
  aside: {
    display: "flex",
    flexDirection: "column",
    gap: 2.25,
    maxWidth: 580,
    justifySelf: { md: "end" },
  },
  description: {
    color: "text.secondary",
    fontSize: { xs: "0.98rem", md: "1.02rem" },
    lineHeight: 1.7,
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: 1.25,
    width: { xs: "100%", sm: "auto" },
  },
  downloadButton: (theme: Theme) => ({
    minHeight: 46,
    px: 2.25,
    fontSize: "0.92rem",
    width: { xs: "100%", sm: "auto" },
    boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, 0.14)}`,
  }),
  previewButton: (theme: Theme) => ({
    minHeight: 46,
    px: 2.25,
    fontSize: "0.92rem",
    width: { xs: "100%", sm: "auto" },
    color: theme.palette.text.primary,
    borderColor: alpha(theme.palette.secondary.main, 0.28),
    "& .MuiButton-startIcon": {
      mr: 1,
      color: theme.palette.secondary.main,
    },
    "&:hover": {
      borderColor: alpha(theme.palette.secondary.main, 0.65),
      backgroundColor: alpha(theme.palette.secondary.main, 0.07),
    },
  }),
  openButton: (theme: Theme) => ({
    minHeight: 46,
    px: { xs: 2.25, sm: 1.25 },
    fontSize: "0.9rem",
    fontWeight: 500,
    width: { xs: "100%", sm: "auto" },
    color: theme.palette.text.secondary,
    "& .MuiButton-endIcon": {
      ml: 0.75,
      color: theme.palette.secondary.main,
    },
    "&:hover": {
      color: theme.palette.text.primary,
      backgroundColor: alpha(theme.palette.secondary.main, 0.07),
    },
  }),
  panel: (theme: Theme) => ({
    overflow: "hidden",
    borderRadius: "16px",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink900,
  }),
  tabs: (theme: Theme) => ({
    minHeight: { xs: 50, sm: 54 },
    px: { xs: 1, sm: 2, md: 3 },
    borderBottom: `1px solid ${theme.palette.divider}`,
    "& .MuiTabs-indicator": {
      height: 2,
      backgroundColor: theme.palette.primary.main,
    },
    "& .MuiTabs-scrollButtons": {
      color: theme.palette.text.secondary,
    },
    "& .MuiTabs-scrollButtons.Mui-disabled": {
      opacity: 0.3,
    },
  }),
  tab: (theme: Theme) => ({
    minHeight: { xs: 50, sm: 54 },
    px: { xs: 1.5, sm: 2 },
    color: theme.palette.text.secondary,
    fontSize: { xs: "0.84rem", sm: "0.9rem" },
    fontWeight: 500,
    letterSpacing: 0,
    textTransform: "none",
    "&.Mui-selected": {
      color: theme.palette.text.primary,
      fontWeight: 600,
    },
  }),
  tabPanel: (theme: Theme) => ({
    px: { xs: 2.5, sm: 3.5, md: 4 },
    py: { xs: 3, sm: 3.5, md: 4 },
    minHeight: { md: 440 },
    "&:focus-visible": {
      outline: `2px solid ${theme.palette.secondary.main}`,
      outlineOffset: "-3px",
    },
  }),
};
