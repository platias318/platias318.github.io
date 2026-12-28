import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IProjectCardStyles {
  card: SxProps<Theme>;
  context: SxProps<Theme>;
  title: SxProps<Theme>;
  tagline: SxProps<Theme>;
  footer: SxProps<Theme>;
  stack: SxProps<Theme>;
  details: SxProps<Theme>;
  detailsArrow: SxProps<Theme>;
  overlayButton: SxProps<Theme>;
}

export const projectCardStyles: IProjectCardStyles = {
  card: (theme: Theme) => ({
    position: "relative",
    display: "flex",
    flexDirection: "column",
    height: "100%",
    p: { xs: 2.5, sm: 3 },
    borderRadius: "16px",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink900,
    transition: "border-color 160ms ease, background-color 160ms ease",
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.5),
      backgroundColor: alpha(SURFACES.ink800, 0.55),
    },
    "&:focus-within": {
      borderColor: theme.palette.secondary.main,
      outline: `2px solid ${theme.palette.secondary.main}`,
      outlineOffset: 2,
    },
    "&:hover [data-card-cta], &:focus-within [data-card-cta]": {
      color: theme.palette.primary.main,
      "& svg": {
        transform: "translateX(3px)",
      },
    },
  }),
  context: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.13em",
    lineHeight: 1.6,
  },
  title: {
    mt: 1.5,
    color: "text.primary",
    fontSize: { xs: "1.35rem", md: "1.5rem" },
    fontWeight: 600,
    lineHeight: 1.25,
    letterSpacing: "-0.015em",
    textWrap: "balance",
  },
  tagline: {
    mt: 1.25,
    mb: 2.75,
    flexGrow: 1,
    color: "text.secondary",
    fontSize: "0.96rem",
    lineHeight: 1.7,
  },
  footer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 1.5,
  },
  stack: (theme: Theme) => ({
    color: alpha(theme.palette.text.secondary, 0.82),
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.05em",
    lineHeight: 1.8,
  }),
  details: {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.75,
    color: "secondary.main",
    fontSize: "0.875rem",
    fontWeight: 600,
    lineHeight: 1.4,
    transition: "color 160ms ease",
  },
  detailsArrow: {
    fontSize: 18,
    transition: "transform 160ms ease",
  },
  overlayButton: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    p: 0,
    m: 0,
    border: 0,
    borderRadius: "16px",
    backgroundColor: "transparent",
    cursor: "pointer",
    "&:focus-visible": {
      outline: "none",
    },
  },
};
