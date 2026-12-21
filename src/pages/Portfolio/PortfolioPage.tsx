import { Box } from "@mui/material";

import { portfolioPageStyles } from "./PortfolioPage.styles";

export const PortfolioPage = () => {
  return (
    <Box
      component="main"
      aria-label="Portfolio"
      sx={portfolioPageStyles.root}
    />
  );
};
