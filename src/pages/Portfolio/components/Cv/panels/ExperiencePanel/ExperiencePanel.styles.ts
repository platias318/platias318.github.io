import { type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY } from "@/theme/theme";

interface IExperiencePanelStyles {
  entry: SxProps<Theme>;
  entryHeader: SxProps<Theme>;
  company: SxProps<Theme>;
  role: SxProps<Theme>;
  period: SxProps<Theme>;
}

export const experiencePanelStyles: IExperiencePanelStyles = {
  entry: (theme: Theme) => ({
    display: "flex",
    flexDirection: "column",
    gap: 2.25,
    pt: 2.5,
    borderTop: `1px solid ${theme.palette.divider}`,
  }),
  entryHeader: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 1.25,
  },
  company: {
    color: "text.primary",
    fontSize: { xs: "1.15rem", md: "1.3rem" },
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1.3,
  },
  role: {
    mt: 0.5,
    color: "text.secondary",
    fontSize: "0.95rem",
    lineHeight: 1.5,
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
};
