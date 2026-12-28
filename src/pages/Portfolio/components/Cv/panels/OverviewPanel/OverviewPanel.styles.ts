import { type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY } from "@/theme/theme";

interface IOverviewPanelStyles {
  facts: SxProps<Theme>;
  factGrid: SxProps<Theme>;
  fact: SxProps<Theme>;
  factLabel: SxProps<Theme>;
  factValue: SxProps<Theme>;
}

export const overviewPanelStyles: IOverviewPanelStyles = {
  facts: {
    mt: 0.5,
  },
  factGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      sm: "repeat(2, minmax(0, 1fr))",
    },
    gap: "20px 36px",
    mt: 1.75,
  },
  fact: (theme: Theme) => ({
    minWidth: 0,
    pt: 1.75,
    borderTop: `1px solid ${theme.palette.divider}`,
  }),
  factLabel: {
    color: "text.secondary",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.64rem",
    fontWeight: 500,
    letterSpacing: "0.1em",
    lineHeight: 1.6,
  },
  factValue: {
    m: 0,
    mt: 0.75,
    color: "text.primary",
    fontSize: "0.95rem",
    lineHeight: 1.55,
  },
};
