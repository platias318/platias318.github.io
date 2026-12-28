import GitHub from "@mui/icons-material/GitHub";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { siteConfig } from "@/config/site";

import { footerStyles } from "./Footer.styles";

const currentYear = new Date().getFullYear();

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <Box component="footer" sx={footerStyles.root}>
      <Container maxWidth="lg" sx={footerStyles.container}>
        <Box sx={footerStyles.bar}>
          <Typography component="p" variant="caption" sx={footerStyles.meta}>
            © {currentYear} {t("Footer.copyright")}
          </Typography>

          <Box sx={footerStyles.right}>
            <Typography
              component="p"
              variant="caption"
              sx={footerStyles.builtWith}
            >
              {t("Footer.builtWith")}
            </Typography>
            <Box
              component="a"
              href={siteConfig.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("Contact.opensInNewTab", {
                label: t("Footer.sourceCode"),
              })}
              sx={footerStyles.sourceLink}
            >
              <GitHub fontSize="inherit" />
              {t("Footer.sourceCode")}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
