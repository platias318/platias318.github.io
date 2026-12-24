import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { portfolioPageStyles } from "./PortfolioPage.styles";

export const PortfolioPage = () => {
  const { t } = useTranslation();

  return (
    <Box id="top" sx={portfolioPageStyles.root}>
      <Box
        component="a"
        href="#main-content"
        sx={portfolioPageStyles.skipLink}
      >
        {t("Nav.skipToContent")}
      </Box>
      <Header />
      <Box
        component="main"
        id="main-content"
        tabIndex={-1}
        aria-label="Portfolio"
        sx={portfolioPageStyles.main}
      />
      <Footer />
    </Box>
  );
};
