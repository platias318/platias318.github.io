import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IContactStyles {
  section: SxProps<Theme>;
  container: SxProps<Theme>;
  header: SxProps<Theme>;
  eyebrow: SxProps<Theme>;
  title: SxProps<Theme>;
  description: SxProps<Theme>;
  channels: SxProps<Theme>;
  emailCard: SxProps<Theme>;
  emailCopy: SxProps<Theme>;
  emailValue: SxProps<Theme>;
  emailAction: SxProps<Theme>;
  emailActionIcon: SxProps<Theme>;
  externalGrid: SxProps<Theme>;
  channelCard: SxProps<Theme>;
  cardHeader: SxProps<Theme>;
  cardIcon: SxProps<Theme>;
  cardLabel: SxProps<Theme>;
  channelValue: SxProps<Theme>;
  channelAction: SxProps<Theme>;
  channelActionIcon: SxProps<Theme>;
}

export const contactStyles: IContactStyles = {
  section: (theme: Theme) => ({
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink900,
    scrollMarginTop: "84px",
  }),
  container: {
    px: { xs: 2, sm: 3, md: 4 },
    py: { xs: 7, md: 9 },
  },
  header: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      md: "minmax(0, 0.95fr) minmax(0, 1.05fr)",
    },
    alignItems: { xs: "start", md: "end" },
    gap: { xs: 2.5, md: 4 },
    mb: { xs: 4, md: 5 },
  },
  eyebrow: {
    color: "secondary.main",
  },
  title: {
    mt: 1.25,
    color: "text.primary",
    fontSize: {
      xs: "clamp(1.9rem, 8vw, 2.4rem)",
      md: "clamp(2.4rem, 3.4vw, 3rem)",
    },
    lineHeight: 1.08,
    letterSpacing: "-0.03em",
    textWrap: "balance",
  },
  description: {
    color: "text.secondary",
    fontSize: { xs: "0.98rem", md: "1.02rem" },
    lineHeight: 1.7,
    maxWidth: 540,
    justifySelf: { md: "end" },
  },
  channels: {
    display: "flex",
    flexDirection: "column",
    gap: { xs: 2, md: 2.5 },
  },
  emailCard: (theme: Theme) => ({
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    alignItems: { xs: "stretch", sm: "center" },
    justifyContent: "space-between",
    gap: { xs: 2.5, sm: 3, md: 4 },
    p: { xs: 2.5, sm: 3, md: 3.5 },
    borderRadius: "16px",
    border: `1px solid ${alpha(theme.palette.primary.main, 0.34)}`,
    background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.085)} 0%, ${SURFACES.ink950} 52%)`,
    color: "inherit",
    textDecoration: "none",
    transition: "border-color 160ms ease, box-shadow 160ms ease",
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.64),
      boxShadow: `0 18px 44px ${alpha(SURFACES.ink950, 0.5)}`,
    },
    "&:hover [data-contact-pill]": {
      backgroundColor: theme.palette.primary.light,
    },
    "&:hover [data-contact-arrow], &:focus-visible [data-contact-arrow]": {
      transform: "translateX(3px)",
    },
    "&:focus-visible": {
      outline: `2px solid ${theme.palette.secondary.main}`,
      outlineOffset: 2,
    },
    "@media (prefers-reduced-motion: reduce)": {
      "&:hover [data-contact-arrow], &:focus-visible [data-contact-arrow]": {
        transform: "none",
      },
    },
  }),
  emailCopy: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 1.25,
    minWidth: 0,
  },
  emailValue: {
    display: "block",
    color: "text.primary",
    fontSize: { xs: "1.05rem", sm: "1.3rem", lg: "1.45rem" },
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: 1.35,
    overflowWrap: "anywhere",
  },
  emailAction: (theme: Theme) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 1,
    flexShrink: 0,
    alignSelf: { xs: "stretch", sm: "center" },
    minHeight: 46,
    px: 2.5,
    borderRadius: "10px",
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontSize: "0.92rem",
    fontWeight: 600,
    lineHeight: 1,
    boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, 0.16)}`,
    transition: "background-color 160ms ease",
  }),
  emailActionIcon: {
    fontSize: 18,
    transition: "transform 160ms ease",
  },
  externalGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      md: "repeat(2, minmax(0, 1fr))",
    },
    alignItems: "stretch",
    gap: { xs: 2, md: 2.5 },
  },
  channelCard: (theme: Theme) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 1.25,
    height: "100%",
    p: { xs: 2.5, sm: 3, md: 3.25 },
    borderRadius: "16px",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink950,
    color: "inherit",
    textDecoration: "none",
    transition: "border-color 160ms ease, background-color 160ms ease",
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.5),
      backgroundColor: alpha(SURFACES.ink800, 0.55),
    },
    "&:hover [data-contact-action], &:focus-visible [data-contact-action]": {
      color: theme.palette.primary.main,
    },
    "&:hover [data-contact-arrow], &:focus-visible [data-contact-arrow]": {
      transform: "translateX(3px)",
    },
    "&:hover [data-contact-arrow='external'], &:focus-visible [data-contact-arrow='external']":
      {
        transform: "translate(2px, -2px)",
      },
    "&:focus-visible": {
      outline: `2px solid ${theme.palette.secondary.main}`,
      outlineOffset: 2,
    },
    "@media (prefers-reduced-motion: reduce)": {
      "&:hover [data-contact-arrow], &:focus-visible [data-contact-arrow]": {
        transform: "none",
      },
    },
  }),
  cardHeader: {
    display: "inline-flex",
    alignItems: "center",
    gap: 1,
  },
  cardIcon: {
    flexShrink: 0,
    fontSize: 18,
    color: "secondary.main",
  },
  cardLabel: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.68rem",
    fontWeight: 500,
    letterSpacing: "0.13em",
    lineHeight: 1.6,
  },
  channelValue: {
    display: "block",
    color: "text.primary",
    fontSize: { xs: "1.15rem", md: "1.3rem" },
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: 1.35,
    overflowWrap: "anywhere",
  },
  channelAction: (theme: Theme) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 0.75,
    mt: "auto",
    color: theme.palette.secondary.main,
    fontSize: "0.9rem",
    fontWeight: 600,
    lineHeight: 1.4,
    transition: "color 160ms ease",
  }),
  channelActionIcon: {
    fontSize: 18,
    transition: "transform 160ms ease",
  },
};
