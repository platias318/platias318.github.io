import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IProjectRowStyles {
  item: SxProps<Theme>;
  button: SxProps<Theme>;
  copy: SxProps<Theme>;
  name: SxProps<Theme>;
  context: SxProps<Theme>;
  stack: SxProps<Theme>;
  arrow: SxProps<Theme>;
}

export const projectRowStyles: IProjectRowStyles = {
  item: (theme: Theme) => ({
    "& + &": {
      borderTop: `1px solid ${theme.palette.divider}`,
    },
  }),
  button: (theme: Theme) => ({
    appearance: "none",
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr) auto",
      md: "minmax(0, 1.05fr) minmax(0, 0.95fr) auto",
    },
    alignItems: "center",
    columnGap: { xs: 1.5, md: 3 },
    rowGap: 1,
    width: "100%",
    p: { xs: "20px 20px", sm: "22px 28px" },
    border: 0,
    color: theme.palette.text.primary,
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    backgroundColor: "transparent",
    transition: "background-color 160ms ease",
    "&:hover": {
      backgroundColor: alpha(SURFACES.ink800, 0.6),
    },
    "&:hover svg, &:focus-visible svg": {
      color: theme.palette.primary.main,
      transform: "translateX(3px)",
    },
    "&:focus-visible": {
      outline: `2px solid ${theme.palette.secondary.main}`,
      outlineOffset: "-3px",
    },
  }),
  copy: {
    minWidth: 0,
  },
  name: {
    display: "block",
    color: "text.primary",
    fontSize: { xs: "1.05rem", md: "1.15rem" },
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1.35,
  },
  context: {
    display: "block",
    mt: 0.5,
    color: "text.secondary",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.64rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    lineHeight: 1.6,
    textTransform: "uppercase",
  },
  stack: (theme: Theme) => ({
    gridColumn: { xs: "1 / -1", md: "auto" },
    color: alpha(theme.palette.text.secondary, 0.82),
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.04em",
    lineHeight: 1.8,
  }),
  arrow: (theme: Theme) => ({
    gridColumn: { xs: "2", md: "auto" },
    gridRow: { xs: "1", md: "auto" },
    alignSelf: "center",
    justifySelf: "end",
    color: alpha(theme.palette.text.secondary, 0.85),
    fontSize: 20,
    transition: "color 160ms ease, transform 160ms ease",
  }),
};
