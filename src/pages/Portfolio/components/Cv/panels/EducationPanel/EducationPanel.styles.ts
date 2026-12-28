import { type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY } from "@/theme/theme";

interface IEducationPanelStyles {
  entry: SxProps<Theme>;
  entryHeader: SxProps<Theme>;
  institution: SxProps<Theme>;
  degree: SxProps<Theme>;
  meta: SxProps<Theme>;
  period: SxProps<Theme>;
  grade: SxProps<Theme>;
}

export const educationPanelStyles: IEducationPanelStyles = {
  entry: (theme: Theme) => ({
    display: "flex",
    flexDirection: "column",
    gap: 2,
    pt: 2.5,
    borderTop: `1px solid ${theme.palette.divider}`,
  }),
  entryHeader: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 1.5,
  },
  institution: {
    color: "text.primary",
    fontSize: { xs: "1.15rem", md: "1.3rem" },
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1.35,
    textWrap: "balance",
  },
  degree: {
    mt: 0.5,
    color: "text.secondary",
    fontSize: "0.95rem",
    lineHeight: 1.5,
  },
  meta: {
    display: "flex",
    flexDirection: "column",
    alignItems: { xs: "flex-start", sm: "flex-end" },
    gap: 0.5,
    textAlign: { xs: "left", sm: "right" },
  },
  period: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    lineHeight: 1.7,
    whiteSpace: "nowrap",
  },
  grade: {
    color: "text.primary",
    fontSize: "0.88rem",
    fontWeight: 500,
    lineHeight: 1.5,
  },
};
