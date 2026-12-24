import { type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IFooterStyles {
  root: SxProps<Theme>;
  container: SxProps<Theme>;
  top: SxProps<Theme>;
  brand: SxProps<Theme>;
  brandText: SxProps<Theme>;
  brandName: SxProps<Theme>;
  tagline: SxProps<Theme>;
  links: SxProps<Theme>;
  link: SxProps<Theme>;
  divider: SxProps<Theme>;
  bottom: SxProps<Theme>;
  meta: SxProps<Theme>;
  builtWith: SxProps<Theme>;
}

export const footerStyles: IFooterStyles = {
  root: (theme: Theme) => ({
    position: "relative",
    mt: "auto",
    borderTop: `1px solid ${theme.palette.divider}`,
    background: `linear-gradient(180deg, ${SURFACES.ink950} 0%, ${SURFACES.ink900} 100%)`,
    "&::before": {
      content: '""',
      position: "absolute",
      insetInline: 0,
      top: "-1px",
      height: "1px",
      background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, transparent 28%, transparent 72%, ${theme.palette.secondary.main} 100%)`,
      opacity: 0.55,
      pointerEvents: "none",
    },
  }),
  container: {
    px: { xs: 2, sm: 3, md: 4 },
    py: { xs: 5, md: 6 },
  },
  top: {
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    alignItems: { xs: "flex-start", md: "center" },
    justifyContent: "space-between",
    gap: 3,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    minWidth: 0,
  },
  brandText: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  brandName: {
    color: "text.primary",
    fontSize: "1rem",
    fontWeight: 600,
    lineHeight: 1.3,
  },
  tagline: {
    color: "text.secondary",
    mt: 0.25,
  },
  links: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: { xs: 2, sm: 2.5 },
  },
  link: (theme: Theme) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 0.75,
    color: theme.palette.text.secondary,
    fontSize: "0.875rem",
    fontWeight: 500,
    textDecoration: "none",
    transition: "color 160ms ease",
    "&:hover": {
      color: theme.palette.secondary.main,
    },
    "& svg": {
      fontSize: 17,
    },
  }),
  divider: {
    my: { xs: 3, md: 4 },
  },
  bottom: {
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
    gap: 1.5,
  },
  meta: {
    color: "text.secondary",
    fontSize: "0.8rem",
  },
  builtWith: {
    color: "text.secondary",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.7rem",
    letterSpacing: "0.02em",
    textAlign: { xs: "left", sm: "right" },
  },
};
