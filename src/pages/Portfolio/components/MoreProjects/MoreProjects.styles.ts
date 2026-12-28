import { type SxProps, type Theme } from "@mui/material";

import { SURFACES } from "@/theme/theme";

interface IMoreProjectsStyles {
  section: SxProps<Theme>;
  container: SxProps<Theme>;
  header: SxProps<Theme>;
  eyebrow: SxProps<Theme>;
  title: SxProps<Theme>;
  description: SxProps<Theme>;
  list: SxProps<Theme>;
}

export const moreProjectsStyles: IMoreProjectsStyles = {
  section: (theme: Theme) => ({
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink950,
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
    maxWidth: 520,
    justifySelf: { md: "end" },
  },
  list: (theme: Theme) => ({
    m: 0,
    p: 0,
    listStyle: "none",
    overflow: "hidden",
    borderRadius: "16px",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: SURFACES.ink900,
  }),
};
