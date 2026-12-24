import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IBrandMarkStyles {
  root: SxProps<Theme>;
  initials: SxProps<Theme>;
}

export const brandMarkStyles: IBrandMarkStyles = {
  root: (theme: Theme) => ({
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: 38,
    height: 38,
    flexShrink: 0,
    borderRadius: "10px",
    border: `1px solid ${alpha(theme.palette.primary.main, 0.55)}`,
    background: `linear-gradient(145deg, ${alpha(theme.palette.primary.main, 0.16)} 0%, ${SURFACES.ink800} 52%, ${SURFACES.ink900} 100%)`,
    boxShadow: `inset 0 0 0 1px ${alpha(SURFACES.ink950, 0.6)}`,
    overflow: "hidden",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 5,
      right: 5,
      width: 5,
      height: 5,
      borderTop: `1px solid ${theme.palette.secondary.main}`,
      borderRight: `1px solid ${theme.palette.secondary.main}`,
      opacity: 0.8,
    },
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 5,
      left: 5,
      width: 5,
      height: 5,
      borderBottom: `1px solid ${theme.palette.secondary.main}`,
      borderLeft: `1px solid ${theme.palette.secondary.main}`,
      opacity: 0.55,
    },
  }),
  initials: {
    color: "primary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.86rem",
    fontWeight: 700,
    letterSpacing: "0.02em",
    lineHeight: 1,
  },
};
