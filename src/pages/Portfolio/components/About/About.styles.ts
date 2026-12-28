import { type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IAboutStyles {
  section: SxProps<Theme>;
  container: SxProps<Theme>;
  intro: SxProps<Theme>;
  heading: SxProps<Theme>;
  eyebrow: SxProps<Theme>;
  title: SxProps<Theme>;
  paragraphs: SxProps<Theme>;
  paragraph: SxProps<Theme>;
  stack: SxProps<Theme>;
  stackHeader: SxProps<Theme>;
  stackTitle: SxProps<Theme>;
  stackDescription: SxProps<Theme>;
  skillGrid: SxProps<Theme>;
  skillGroup: SxProps<Theme>;
  skillCategory: SxProps<Theme>;
  skillItems: SxProps<Theme>;
}

export const aboutStyles: IAboutStyles = {
  section: (theme: Theme) => ({
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink900,
    scrollMarginTop: "84px",
  }),
  container: {
    px: { xs: 2, sm: 3, md: 4 },
    py: { xs: 7, md: 9 },
  },
  intro: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      md: "minmax(0, 0.95fr) minmax(0, 1.05fr)",
    },
    alignItems: "start",
    gap: { xs: 2.5, md: 4 },
  },
  heading: {
    maxWidth: 520,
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
  paragraphs: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    maxWidth: 600,
  },
  paragraph: {
    color: "text.secondary",
    fontSize: { xs: "0.98rem", md: "1.02rem" },
    lineHeight: 1.8,
  },
  stack: (theme: Theme) => ({
    mt: { xs: 6, md: 8 },
    pt: { xs: 4.5, md: 5.5 },
    borderTop: `1px solid ${theme.palette.divider}`,
  }),
  stackHeader: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      md: "minmax(0, 0.95fr) minmax(0, 1.05fr)",
    },
    alignItems: { xs: "start", md: "end" },
    gap: { xs: 1.25, md: 4 },
    mb: { xs: 3.5, md: 4.5 },
  },
  stackTitle: {
    color: "text.primary",
    fontSize: { xs: "1.55rem", md: "clamp(1.75rem, 2.3vw, 2.05rem)" },
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1.2,
  },
  stackDescription: {
    color: "text.secondary",
    fontSize: "0.96rem",
    lineHeight: 1.7,
    maxWidth: 520,
    justifySelf: { md: "end" },
  },
  skillGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      sm: "repeat(2, minmax(0, 1fr))",
      md: "repeat(3, minmax(0, 1fr))",
    },
    gap: { xs: 2.5, sm: "28px 32px", md: "32px 40px" },
  },
  skillGroup: (theme: Theme) => ({
    minWidth: 0,
    pt: 2,
    borderTop: `1px solid ${theme.palette.divider}`,
  }),
  skillCategory: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.13em",
    lineHeight: 1.6,
  },
  skillItems: {
    mt: 1,
    color: "text.secondary",
    fontSize: "0.92rem",
    lineHeight: 1.85,
  },
};
