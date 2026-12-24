import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IHeaderStyles {
  appBar: SxProps<Theme>;
  toolbar: SxProps<Theme>;
  brand: SxProps<Theme>;
  brandText: SxProps<Theme>;
  brandName: SxProps<Theme>;
  brandRole: SxProps<Theme>;
  desktopNav: SxProps<Theme>;
  navLink: SxProps<Theme>;
  actions: SxProps<Theme>;
  downloadButton: SxProps<Theme>;
  menuButton: SxProps<Theme>;
  drawerPaper: SxProps<Theme>;
  drawerInner: SxProps<Theme>;
  drawerHeader: SxProps<Theme>;
  drawerEyebrow: SxProps<Theme>;
  closeButton: SxProps<Theme>;
  drawerNav: SxProps<Theme>;
  drawerLink: SxProps<Theme>;
  drawerLinkIndex: SxProps<Theme>;
  drawerLinkLabel: SxProps<Theme>;
  drawerLinkIcon: SxProps<Theme>;
  drawerFooter: SxProps<Theme>;
  drawerDownload: SxProps<Theme>;
}

export const headerStyles: IHeaderStyles = {
  appBar: (theme: Theme) => ({
    backgroundColor: alpha(SURFACES.ink950, 0.82),
    backgroundImage: "none",
    backdropFilter: "blur(14px)",
    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
    color: theme.palette.text.primary,
  }),
  toolbar: {
    width: "100%",
    maxWidth: 1200,
    mx: "auto",
    minHeight: { xs: 64, md: 72 },
    px: { xs: 1.5, sm: 2.5, md: 4 },
    display: "flex",
    alignItems: "center",
    gap: { xs: 1, sm: 1.5, md: 2 },
  },
  brand: (theme: Theme) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: { xs: 1, sm: 1.25 },
    mr: "auto",
    minWidth: 0,
    px: 0.25,
    py: 0.25,
    borderRadius: "10px",
    color: theme.palette.text.primary,
    textDecoration: "none",
    transition: "color 180ms ease",
    "&:hover": {
      color: theme.palette.primary.main,
    },
  }),
  brandText: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    minWidth: 0,
    lineHeight: 1,
  },
  brandName: {
    color: "inherit",
    fontSize: { xs: "0.92rem", sm: "1rem" },
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: "-0.015em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
  },
  brandRole: {
    display: { xs: "none", md: "block" },
    mt: 0.35,
    color: "inherit",
    opacity: 0.62,
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.58rem",
    fontWeight: 500,
    letterSpacing: "0.12em",
    lineHeight: 1.4,
    whiteSpace: "nowrap",
  },
  desktopNav: {
    display: { xs: "none", lg: "flex" },
    alignItems: "center",
    gap: 0.25,
  },
  navLink: (theme: Theme) => ({
    px: 1.5,
    py: 0.75,
    borderRadius: "8px",
    color: theme.palette.text.secondary,
    fontSize: "0.9rem",
    fontWeight: 600,
    lineHeight: 1.4,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "color 160ms ease, background-color 160ms ease",
    "&:hover": {
      color: theme.palette.text.primary,
      backgroundColor: alpha(theme.palette.primary.main, 0.07),
    },
  }),
  actions: {
    display: "flex",
    alignItems: "center",
    gap: { xs: 1, sm: 1.25 },
    flexShrink: 0,
    ml: { lg: 0.5 },
  },
  downloadButton: (theme: Theme) => ({
    display: { xs: "none", lg: "inline-flex" },
    height: 38,
    px: 1.75,
    py: 0.5,
    borderColor: alpha(theme.palette.primary.main, 0.45),
    color: theme.palette.primary.main,
    fontSize: "0.875rem",
    whiteSpace: "nowrap",
    "& .MuiButton-startIcon": {
      mr: 0.75,
      ml: 0,
    },
    "&:hover": {
      borderColor: theme.palette.primary.main,
      backgroundColor: alpha(theme.palette.primary.main, 0.1),
      color: theme.palette.primary.light,
    },
  }),
  menuButton: (theme: Theme) => ({
    display: { xs: "inline-flex", lg: "none" },
    width: 40,
    height: 40,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: alpha(SURFACES.ink900, 0.5),
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.5),
      backgroundColor: alpha(theme.palette.primary.main, 0.08),
    },
  }),
  drawerPaper: (theme: Theme) => ({
    width: "min(88vw, 360px)",
    backgroundColor: theme.palette.background.paper,
    backgroundImage: `radial-gradient(circle at 100% 0%, ${alpha(theme.palette.secondary.main, 0.1)}, transparent 42%), linear-gradient(180deg, ${SURFACES.ink900} 0%, ${SURFACES.ink950} 100%)`,
    borderLeft: `1px solid ${theme.palette.divider}`,
  }),
  drawerInner: {
    minHeight: "100%",
    display: "flex",
    flexDirection: "column",
    p: 2.5,
  },
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    mb: 3,
  },
  drawerEyebrow: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    fontWeight: 500,
    letterSpacing: "0.14em",
    lineHeight: 1.5,
  },
  closeButton: (theme: Theme) => ({
    width: 38,
    height: 38,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.5),
      backgroundColor: alpha(theme.palette.primary.main, 0.08),
    },
  }),
  drawerNav: {
    display: "flex",
    flexDirection: "column",
    gap: 0.75,
  },
  drawerLink: (theme: Theme) => ({
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    px: 1.75,
    py: 1.4,
    borderRadius: "10px",
    border: "1px solid transparent",
    color: theme.palette.text.primary,
    textDecoration: "none",
    transition:
      "border-color 160ms ease, background-color 160ms ease, color 160ms ease",
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.32),
      backgroundColor: alpha(theme.palette.primary.main, 0.08),
      color: theme.palette.primary.light,
    },
    "&:hover svg": {
      color: theme.palette.primary.main,
    },
  }),
  drawerLinkIndex: {
    minWidth: 22,
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    lineHeight: 1.2,
  },
  drawerLinkLabel: {
    flex: 1,
    fontSize: "1.02rem",
    fontWeight: 600,
    lineHeight: 1.3,
  },
  drawerLinkIcon: (theme: Theme) => ({
    color: alpha(theme.palette.text.secondary, 0.7),
    transition: "color 160ms ease",
  }),
  drawerFooter: {
    mt: "auto",
    pt: 4,
  },
  drawerDownload: {
    py: 1.15,
  },
};
