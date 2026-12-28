import { type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY } from "@/theme/theme";

interface ICvPanelStyles {
  root: SxProps<Theme>;
  title: SxProps<Theme>;
  body: SxProps<Theme>;
  label: SxProps<Theme>;
  bulletList: SxProps<Theme>;
  bullet: SxProps<Theme>;
}

export const cvPanelStyles: ICvPanelStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: { xs: 2.5, md: 3 },
  },
  title: {
    color: "text.primary",
    fontSize: { xs: "1.35rem", md: "1.6rem" },
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1.25,
  },
  body: {
    maxWidth: 860,
    color: "text.secondary",
    fontSize: { xs: "0.96rem", md: "1rem" },
    lineHeight: 1.8,
  },
  label: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.13em",
    lineHeight: 1.6,
  },
  bulletList: {
    m: 0,
    p: 0,
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: 1.25,
  },
  bullet: (theme: Theme) => ({
    position: "relative",
    pl: 2.25,
    color: theme.palette.text.secondary,
    fontSize: "0.95rem",
    lineHeight: 1.7,
    "&::before": {
      content: '""',
      position: "absolute",
      left: 4,
      top: "0.68em",
      width: 5,
      height: 5,
      borderRadius: "50%",
      backgroundColor: theme.palette.primary.main,
    },
  }),
};
