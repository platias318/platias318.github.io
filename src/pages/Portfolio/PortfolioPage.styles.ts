import { alpha, type SxProps, type Theme } from "@mui/material";

interface IPortfolioPageStyles {
  root: SxProps<Theme>;
  skipLink: SxProps<Theme>;
  main: SxProps<Theme>;
}

export const portfolioPageStyles: IPortfolioPageStyles = {
  root: {
    minHeight: "100dvh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "background.default",
    color: "text.primary",
  },
  skipLink: (theme: Theme) => ({
    position: "fixed",
    top: 12,
    left: 12,
    zIndex: theme.zIndex.modal + 1,
    px: 2,
    py: 1.25,
    borderRadius: "10px",
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontSize: "0.9rem",
    fontWeight: 600,
    textDecoration: "none",
    boxShadow: `0 12px 32px ${alpha(theme.palette.background.default, 0.55)}`,
    transform: "translateY(calc(-100% - 24px))",
    opacity: 0,
    pointerEvents: "none",
    transition: "transform 160ms ease, opacity 160ms ease",
    "&:focus-visible": {
      transform: "translateY(0)",
      opacity: 1,
      pointerEvents: "auto",
    },
  }),
  main: {
    flex: 1,
    minWidth: 0,
    outline: "none",
  },
};
