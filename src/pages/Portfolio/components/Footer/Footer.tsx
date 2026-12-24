import ArrowUpwardRounded from "@mui/icons-material/ArrowUpwardRounded";
import GitHub from "@mui/icons-material/GitHub";
import { Box, Container, Divider, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { siteConfig } from "@/config/site";

import { BrandMark } from "../BrandMark/BrandMark";
import { footerStyles } from "./Footer.styles";

const currentYear = new Date().getFullYear();

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <Box component="footer" sx={footerStyles.root}>
      <Container maxWidth="lg" sx={footerStyles.container}>
        <Box sx={footerStyles.top}>
          <Box sx={footerStyles.brand}>
            <BrandMark />
            <Box sx={footerStyles.brandText}>
              <Typography
                component="p"
                variant="subtitle1"
                sx={footerStyles.brandName}
              >
                {t("Footer.copyright")}
              </Typography>
              <Typography
                component="p"
                variant="body2"
                sx={footerStyles.tagline}
              >
                {t("Footer.tagline")}
              </Typography>
            </Box>
          </Box>

          <Box sx={footerStyles.links}>
            <Box
              component="a"
              href={siteConfig.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("Contact.opensInNewTab", {
                label: t("Footer.sourceCode"),
              })}
              sx={footerStyles.link}
            >
              <GitHub fontSize="inherit" />
              {t("Footer.sourceCode")}
            </Box>
            <Box component="a" href="#top" sx={footerStyles.link}>
              <ArrowUpwardRounded fontSize="inherit" />
              {t("Footer.backToTop")}
            </Box>
          </Box>
        </Box>

        <Divider sx={footerStyles.divider} />

        <Box sx={footerStyles.bottom}>
          <Typography component="p" variant="caption" sx={footerStyles.meta}>
            © {currentYear} {t("Footer.copyright")}
          </Typography>
          <Typography
            component="p"
            variant="caption"
            sx={footerStyles.builtWith}
          >
            {t("Footer.builtWith")}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
