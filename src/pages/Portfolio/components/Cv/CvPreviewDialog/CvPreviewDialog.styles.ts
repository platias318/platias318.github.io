import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface ICvPreviewDialogStyles {
  paper: SxProps<Theme>;
  header: SxProps<Theme>;
  headerTop: SxProps<Theme>;
  eyebrow: SxProps<Theme>;
  closeButton: SxProps<Theme>;
  title: SxProps<Theme>;
  description: SxProps<Theme>;
  body: SxProps<Theme>;
  frame: SxProps<Theme>;
  iframe: SxProps<Theme>;
  notes: SxProps<Theme>;
  noteText: SxProps<Theme>;
  fallbackNote: SxProps<Theme>;
  fallbackIcon: SxProps<Theme>;
  actions: SxProps<Theme>;
  downloadButton: SxProps<Theme>;
  openButton: SxProps<Theme>;
}

export const cvPreviewDialogStyles: ICvPreviewDialogStyles = {
  paper: (theme: Theme) => ({
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: { xs: "calc(100dvh - 24px)", sm: "min(88dvh, 860px)" },
    m: { xs: 1.5, sm: 4 },
    overflowX: "hidden",
    overflowY: "auto",
    backgroundColor: SURFACES.ink900,
    backgroundImage: "none",
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: "16px",
    boxShadow: `0 32px 80px ${alpha(SURFACES.ink950, 0.72)}`,
  }),
  header: (theme: Theme) => ({
    flexShrink: 0,
    px: { xs: 2.25, sm: 3 },
    pt: { xs: 1.75, sm: 2.25 },
    pb: { xs: 2, sm: 2.25 },
    borderBottom: `1px solid ${theme.palette.divider}`,
    background: `linear-gradient(140deg, ${SURFACES.ink800} 0%, ${SURFACES.ink900} 74%)`,
  }),
  headerTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    mb: 1,
  },
  eyebrow: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    fontWeight: 500,
    letterSpacing: "0.12em",
    lineHeight: 1.6,
  },
  closeButton: (theme: Theme) => ({
    width: 38,
    height: 38,
    flexShrink: 0,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: alpha(SURFACES.ink900, 0.55),
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.55),
      backgroundColor: alpha(theme.palette.primary.main, 0.08),
    },
  }),
  title: {
    color: "text.primary",
    fontSize: { xs: "clamp(1.35rem, 5vw, 1.7rem)", sm: "1.85rem" },
    lineHeight: 1.2,
    letterSpacing: "-0.025em",
    textWrap: "balance",
  },
  description: {
    mt: 0.75,
    maxWidth: 660,
    color: "text.secondary",
    fontSize: { xs: "0.92rem", sm: "0.97rem" },
    lineHeight: 1.65,
  },
  body: {
    flex: "1 1 auto",
    minHeight: 0,
    display: "flex",
    flexDirection: "column",
    gap: 1.25,
    px: { xs: 2.25, sm: 3 },
    py: { xs: 2, sm: 2.5 },
    backgroundColor: SURFACES.ink950,
  },
  frame: (theme: Theme) => ({
    flex: "1 1 auto",
    minHeight: 240,
    overflow: "hidden",
    borderRadius: "10px",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink800,
  }),
  iframe: {
    display: "block",
    width: "100%",
    height: "100%",
    border: 0,
  },
  notes: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "6px 20px",
  },
  noteText: (theme: Theme) => ({
    color: alpha(theme.palette.text.secondary, 0.8),
    fontSize: "0.76rem",
    lineHeight: 1.55,
  }),
  fallbackNote: {
    display: "inline-flex",
    alignItems: "flex-start",
    gap: 0.75,
    minWidth: 0,
  },
  fallbackIcon: (theme: Theme) => ({
    flexShrink: 0,
    mt: "1px",
    fontSize: "0.95rem",
    color: alpha(theme.palette.text.secondary, 0.8),
  }),
  actions: (theme: Theme) => ({
    flexShrink: 0,
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    justifyContent: "flex-end",
    gap: 1.25,
    px: { xs: 2.25, sm: 3 },
    py: { xs: 2, sm: 2.25 },
    borderTop: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink900,
  }),
  downloadButton: (theme: Theme) => ({
    minHeight: 46,
    px: 2.25,
    fontSize: "0.92rem",
    width: { xs: "100%", sm: "auto" },
    boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, 0.16)}`,
  }),
  openButton: (theme: Theme) => ({
    minHeight: 46,
    px: 2.25,
    fontSize: "0.92rem",
    width: { xs: "100%", sm: "auto" },
    color: theme.palette.text.primary,
    borderColor: alpha(theme.palette.secondary.main, 0.28),
    "& .MuiButton-endIcon": {
      ml: 1,
      color: theme.palette.secondary.main,
    },
    "&:hover": {
      borderColor: alpha(theme.palette.secondary.main, 0.65),
      backgroundColor: alpha(theme.palette.secondary.main, 0.07),
    },
  }),
};
