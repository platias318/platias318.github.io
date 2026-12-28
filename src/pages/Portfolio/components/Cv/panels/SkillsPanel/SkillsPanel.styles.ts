import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface ISkillsPanelStyles {
  groups: SxProps<Theme>;
  group: SxProps<Theme>;
  chips: SxProps<Theme>;
  chip: SxProps<Theme>;
}

export const skillsPanelStyles: ISkillsPanelStyles = {
  groups: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      md: "repeat(2, minmax(0, 1fr))",
    },
    gap: { xs: 2.5, md: "28px 40px" },
  },
  group: (theme: Theme) => ({
    minWidth: 0,
    pt: 2,
    borderTop: `1px solid ${theme.palette.divider}`,
  }),
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: 1,
    mt: 1.5,
  },
  chip: (theme: Theme) => ({
    height: "auto",
    minHeight: 28,
    maxWidth: "100%",
    py: 0.25,
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.7rem",
    letterSpacing: "0.01em",
    color: theme.palette.text.primary,
    borderColor: theme.palette.divider,
    backgroundColor: alpha(SURFACES.ink800, 0.65),
    "& .MuiChip-label": {
      px: 1.25,
      lineHeight: 1.5,
      overflow: "visible",
      textOverflow: "clip",
      whiteSpace: "normal",
    },
  }),
};
