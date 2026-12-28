import { type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IFooterStyles {
  root: SxProps<Theme>;
  container: SxProps<Theme>;
  bar: SxProps<Theme>;
  meta: SxProps<Theme>;
  right: SxProps<Theme>;
  builtWith: SxProps<Theme>;
  sourceLink: SxProps<Theme>;
}

export const footerStyles: IFooterStyles = {
  root: (theme: Theme) => ({
    mt: "auto",
    borderTop: `1px solid ${theme.palette.divider}`,
    background: SURFACES.ink950,
  }),
  container: {
    px: { xs: 2, sm: 3, md: 4 },
    py: { xs: 3, sm: 3.5 },
  },
  bar: {
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
    gap: { xs: 1.5, sm: 2 },
  },
  meta: {
    color: "text.secondary",
    fontSize: "0.8rem",
    lineHeight: 1.6,
  },
  right: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: { xs: 1.25, sm: 2.25 },
  },
  builtWith: {
    color: "text.secondary",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    letterSpacing: "0.02em",
    lineHeight: 1.6,
  },
  sourceLink: (theme: Theme) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 0.75,
    color: theme.palette.text.secondary,
    fontSize: "0.8rem",
    fontWeight: 500,
    textDecoration: "none",
    transition: "color 160ms ease",
    "&:hover": {
      color: theme.palette.secondary.main,
    },
    "& svg": {
      fontSize: 16,
    },
  }),
};
