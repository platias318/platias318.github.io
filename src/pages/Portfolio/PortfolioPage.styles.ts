import type { SxProps, Theme } from "@mui/material";

interface IPortfolioPageStyles {
  root: SxProps<Theme>;
}

export const portfolioPageStyles: IPortfolioPageStyles = {
  root: {
    minHeight: "100dvh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "background.default",
    color: "text.primary",
  },
};
