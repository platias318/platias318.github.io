import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IHeroStyles {
  section: SxProps<Theme>;
  container: SxProps<Theme>;
  grid: SxProps<Theme>;
  copy: SxProps<Theme>;
  eyebrowRow: SxProps<Theme>;
  eyebrowLine: SxProps<Theme>;
  eyebrow: SxProps<Theme>;
  headline: SxProps<Theme>;
  intro: SxProps<Theme>;
  actions: SxProps<Theme>;
  primaryAction: SxProps<Theme>;
  secondaryAction: SxProps<Theme>;
  stackLine: SxProps<Theme>;
}

export const heroStyles: IHeroStyles = {
  section: (theme: Theme) => ({
    position: "relative",
    overflow: "hidden",
    borderBottom: `1px solid ${theme.palette.divider}`,
    background: `radial-gradient(circle at 82% 22%, ${alpha(theme.palette.secondary.main, 0.11)} 0%, transparent 38%), radial-gradient(circle at 4% 88%, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 34%), linear-gradient(180deg, ${SURFACES.ink950} 0%, #091120 55%, ${SURFACES.ink950} 100%)`,
    "&::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      backgroundImage: `linear-gradient(${alpha(theme.palette.secondary.main, 0.07)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(theme.palette.secondary.main, 0.07)} 1px, transparent 1px)`,
      backgroundSize: { xs: "28px 28px", md: "42px 42px" },
      maskImage:
        "radial-gradient(ellipse 88% 96% at 62% 36%, #000 18%, transparent 78%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 88% 96% at 62% 36%, #000 18%, transparent 78%)",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      insetInline: 0,
      bottom: 0,
      height: "1px",
      background: `linear-gradient(90deg, transparent 0%, ${alpha(theme.palette.primary.main, 0.55)} 22%, transparent 45%, transparent 58%, ${alpha(theme.palette.secondary.main, 0.55)} 82%, transparent 100%)`,
      opacity: 0.7,
      pointerEvents: "none",
    },
  }),
  container: {
    position: "relative",
    zIndex: 1,
    px: { xs: 2, sm: 3, md: 4 },
    pt: { xs: 6, sm: 7, md: 9, lg: 10 },
    pb: { xs: 6, sm: 7, md: 8, lg: 9 },
  },
  grid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      lg: "minmax(0, 1.08fr) minmax(0, 0.92fr)",
    },
    alignItems: "center",
    gap: { xs: 6, md: 7, lg: 6 },
  },
  copy: {
    maxWidth: { xs: 680, lg: 620 },
  },
  eyebrowRow: {
    display: "flex",
    alignItems: "center",
    gap: 1.25,
    mb: 2.5,
  },
  eyebrowLine: (theme: Theme) => ({
    width: 34,
    height: "1px",
    flexShrink: 0,
    background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${alpha(theme.palette.primary.main, 0.2)} 100%)`,
    boxShadow: `0 0 12px ${alpha(theme.palette.primary.main, 0.45)}`,
  }),
  eyebrow: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.72rem",
    fontWeight: 500,
    letterSpacing: "0.15em",
    lineHeight: 1.6,
  },
  headline: {
    color: "text.primary",
    fontSize: {
      xs: "clamp(2rem, 9.2vw, 3.2rem)",
      sm: "clamp(2.8rem, 6.2vw, 4rem)",
      lg: "clamp(3rem, 4.35vw, 4.35rem)",
    },
    lineHeight: 1.04,
    letterSpacing: "-0.04em",
    textWrap: "balance",
    mb: 2.5,
  },
  intro: {
    color: "text.secondary",
    fontSize: { xs: "1rem", md: "1.06rem" },
    lineHeight: 1.75,
    maxWidth: 570,
    mb: 3.5,
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 1.25,
    mb: 3.5,
  },
  primaryAction: (theme: Theme) => ({
    minHeight: 48,
    px: 2.75,
    fontSize: "0.95rem",
    boxShadow: `0 12px 30px ${alpha(theme.palette.primary.main, 0.22)}`,
    "& .MuiButton-endIcon": {
      ml: 1,
      transition: "transform 180ms ease",
    },
    "&:hover .MuiButton-endIcon": {
      transform: "translateX(3px)",
    },
  }),
  secondaryAction: (theme: Theme) => ({
    minHeight: 48,
    px: 2.5,
    fontSize: "0.95rem",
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
  stackLine: (theme: Theme) => ({
    maxWidth: 540,
    pt: 2.25,
    borderTop: `1px solid ${alpha(theme.palette.divider, 0.75)}`,
    color: alpha(theme.palette.text.secondary, 0.72),
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    lineHeight: 1.7,
    textTransform: "uppercase",
  }),
};
