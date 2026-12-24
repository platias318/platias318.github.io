import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IProjectDialogStyles {
  visuallyHidden: SxProps<Theme>;
  paper: SxProps<Theme>;
  header: SxProps<Theme>;
  headerGrid: SxProps<Theme>;
  headerTop: SxProps<Theme>;
  context: SxProps<Theme>;
  closeButton: SxProps<Theme>;
  title: SxProps<Theme>;
  tagline: SxProps<Theme>;
  body: SxProps<Theme>;
  summary: SxProps<Theme>;
  section: SxProps<Theme>;
  sectionLabel: SxProps<Theme>;
  chips: SxProps<Theme>;
  chip: SxProps<Theme>;
  highlights: SxProps<Theme>;
  highlight: SxProps<Theme>;
  highlightIndex: SxProps<Theme>;
  highlightText: SxProps<Theme>;
  actions: SxProps<Theme>;
  actionButton: SxProps<Theme>;
  liveButton: SxProps<Theme>;
}

export const projectDialogStyles: IProjectDialogStyles = {
  visuallyHidden: {
    position: "absolute",
    width: "1px",
    height: "1px",
    p: 0,
    m: "-1px",
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    border: 0,
  },
  paper: (theme: Theme) => ({
    backgroundColor: SURFACES.ink900,
    backgroundImage: "none",
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: "16px",
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehavior: "contain",
    scrollbarWidth: "thin",
    scrollbarColor: `${alpha(theme.palette.secondary.main, 0.3)} transparent`,
    boxShadow: `0 32px 80px ${alpha(SURFACES.ink950, 0.72)}`,
    "& > *": {
      flexShrink: 0,
    },
    "&::-webkit-scrollbar": {
      width: 8,
    },
    "&::-webkit-scrollbar-track": {
      background: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: alpha(theme.palette.secondary.main, 0.28),
      borderRadius: 8,
    },
  }),
  header: (theme: Theme) => ({
    position: "relative",
    overflow: "hidden",
    px: { xs: 2.5, sm: 4 },
    pt: { xs: 2.25, sm: 3.25 },
    pb: { xs: 2.5, sm: 3.25 },
    borderBottom: `1px solid ${theme.palette.divider}`,
    background: `radial-gradient(circle at 88% 8%, ${alpha(theme.palette.secondary.main, 0.16)} 0%, transparent 44%), linear-gradient(140deg, ${SURFACES.ink800} 0%, ${SURFACES.ink900} 72%)`,
  }),
  headerGrid: (theme: Theme) => ({
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    backgroundImage: `linear-gradient(${alpha(theme.palette.secondary.main, 0.07)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(theme.palette.secondary.main, 0.07)} 1px, transparent 1px)`,
    backgroundSize: "26px 26px",
    maskImage:
      "radial-gradient(ellipse 90% 100% at 85% 15%, #000 0%, transparent 76%)",
    WebkitMaskImage:
      "radial-gradient(ellipse 90% 100% at 85% 15%, #000 0%, transparent 76%)",
  }),
  headerTop: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 2,
    mb: 1.5,
  },
  context: {
    mt: 0.75,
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
    position: "relative",
    zIndex: 1,
    color: "text.primary",
    fontSize: { xs: "clamp(1.45rem, 5vw, 1.9rem)", sm: "2.1rem" },
    lineHeight: 1.15,
    letterSpacing: "-0.025em",
    mb: 1.25,
    textWrap: "balance",
  },
  tagline: {
    position: "relative",
    zIndex: 1,
    color: "text.secondary",
    fontSize: { xs: "0.95rem", sm: "1.02rem" },
    lineHeight: 1.65,
    maxWidth: 680,
  },
  body: {
    px: { xs: 2.5, sm: 4 },
    pt: { xs: 2.5, sm: 3.25 },
    pb: { xs: 2.25, sm: 2.5 },
    display: "flex",
    flexDirection: "column",
    gap: { xs: 2.5, sm: 3 },
  },
  summary: {
    color: "text.secondary",
    fontSize: "0.97rem",
    lineHeight: 1.75,
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: 1.25,
  },
  sectionLabel: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    fontWeight: 500,
    letterSpacing: "0.14em",
    lineHeight: 1.6,
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: 1,
  },
  chip: (theme: Theme) => ({
    height: 26,
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    letterSpacing: "0.01em",
    color: theme.palette.text.primary,
    borderColor: theme.palette.divider,
    backgroundColor: alpha(SURFACES.ink800, 0.65),
  }),
  highlights: {
    m: 0,
    p: 0,
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: 1.25,
  },
  highlight: {
    display: "flex",
    alignItems: "flex-start",
    gap: 1.25,
  },
  highlightIndex: {
    flexShrink: 0,
    minWidth: 21,
    color: "primary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.04em",
    lineHeight: "1.9",
  },
  highlightText: {
    color: "text.secondary",
    lineHeight: 1.65,
  },
  actions: {
    px: { xs: 2.5, sm: 4 },
    pb: { xs: 2.5, sm: 3.5 },
    pt: 0.5,
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 1.25,
  },
  actionButton: {
    width: { xs: "100%", sm: "auto" },
    minHeight: 42,
  },
  liveButton: (theme: Theme) => ({
    width: { xs: "100%", sm: "auto" },
    minHeight: 42,
    boxShadow: `0 10px 26px ${alpha(theme.palette.primary.main, 0.2)}`,
  }),
};
