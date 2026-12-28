import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IFeaturedProjectsPanelStyles {
  root: SxProps<Theme>;
  heading: SxProps<Theme>;
  title: SxProps<Theme>;
  hint: SxProps<Theme>;
  list: SxProps<Theme>;
  item: SxProps<Theme>;
  itemCopy: SxProps<Theme>;
  itemStack: SxProps<Theme>;
  itemName: SxProps<Theme>;
  itemArrow: SxProps<Theme>;
}

export const featuredProjectsPanelStyles: IFeaturedProjectsPanelStyles = {
  root: (theme: Theme) => ({
    width: "100%",
    maxWidth: 540,
    mx: "auto",
    p: { xs: 2.25, sm: 3 },
    borderRadius: "16px",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink900,
  }),
  heading: {
    mb: 2.25,
  },
  title: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    fontWeight: 500,
    letterSpacing: "0.15em",
    lineHeight: 1.6,
  },
  hint: {
    mt: 0.75,
    color: "text.secondary",
    fontSize: "0.86rem",
    lineHeight: 1.55,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 1.25,
  },
  item: (theme: Theme) => ({
    appearance: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    width: "100%",
    minHeight: 72,
    p: "14px 16px",
    borderRadius: "12px",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: alpha(SURFACES.ink800, 0.45),
    color: theme.palette.text.primary,
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    transition: "border-color 160ms ease, background-color 160ms ease",
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.55),
      backgroundColor: alpha(SURFACES.ink800, 0.85),
    },
    "&:focus-visible": {
      outline: `2px solid ${theme.palette.secondary.main}`,
      outlineOffset: 2,
    },
  }),
  itemCopy: {
    display: "flex",
    flexDirection: "column",
    gap: 0.25,
    minWidth: 0,
  },
  itemStack: {
    color: "text.secondary",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.62rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    lineHeight: 1.5,
    textTransform: "uppercase",
  },
  itemName: {
    color: "text.primary",
    fontSize: "0.98rem",
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1.35,
  },
  itemArrow: (theme: Theme) => ({
    flexShrink: 0,
    color: theme.palette.text.secondary,
    fontSize: 18,
    transition: "color 160ms ease, transform 160ms ease",
    "button:hover > &": {
      color: theme.palette.primary.main,
      transform: "translateX(2px)",
    },
  }),
};
