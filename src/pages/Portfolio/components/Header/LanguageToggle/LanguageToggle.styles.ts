import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY } from "@/theme/theme";

interface ILanguageToggleStyles {
  root: SxProps<Theme>;
}

export const languageToggleStyles: ILanguageToggleStyles = {
  root: (theme: Theme) => ({
    minWidth: 0,
    height: 38,
    px: { xs: 1.25, sm: 1.5 },
    py: 0.5,
    borderColor: theme.palette.divider,
    color: theme.palette.text.primary,
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.06em",
    lineHeight: 1,
    "& .MuiButton-startIcon": {
      mr: { xs: 0.5, sm: 0.75 },
      ml: 0,
      color: theme.palette.secondary.main,
    },
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.6),
      backgroundColor: alpha(theme.palette.primary.main, 0.08),
    },
  }),
};
