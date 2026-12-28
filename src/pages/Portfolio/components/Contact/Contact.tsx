import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import GitHub from "@mui/icons-material/GitHub";
import LinkedIn from "@mui/icons-material/LinkedIn";
import MailOutlineRounded from "@mui/icons-material/MailOutlineRounded";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { siteConfig } from "@/config/site";

import { contactStyles } from "./Contact.styles";

const EXTERNAL_CHANNELS = [
  {
    id: "linkedin",
    href: siteConfig.linkedin,
    labelKey: "Contact.linkedinLabel",
    actionKey: "Contact.connectLinkedin",
    value: siteConfig.name,
    Icon: LinkedIn,
  },
  {
    id: "github",
    href: siteConfig.github,
    labelKey: "Contact.githubLabel",
    actionKey: "Contact.viewGithub",
    value: siteConfig.githubHandle,
    Icon: GitHub,
  },
] as const;

export const Contact = () => {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      id="contact"
      aria-labelledby="contact-title"
      sx={contactStyles.section}
    >
      <Container maxWidth="lg" sx={contactStyles.container}>
        <Box sx={contactStyles.header}>
          <Box>
            <Typography
              component="p"
              variant="overline"
              sx={contactStyles.eyebrow}
            >
              {t("Contact.eyebrow")}
            </Typography>
            <Typography
              id="contact-title"
              component="h2"
              variant="h2"
              sx={contactStyles.title}
            >
              {t("Contact.title")}
            </Typography>
          </Box>
          <Typography
            component="p"
            variant="body1"
            sx={contactStyles.description}
          >
            {t("Contact.description")}
          </Typography>
        </Box>

        <Box sx={contactStyles.channels}>
          <Box
            component="a"
            href={`mailto:${siteConfig.email}`}
            aria-label={`${t("Contact.sendEmail")}: ${siteConfig.email}`}
            sx={contactStyles.emailCard}
          >
            <Box component="span" sx={contactStyles.emailCopy}>
              <Box component="span" sx={contactStyles.cardHeader}>
                <MailOutlineRounded
                  aria-hidden="true"
                  sx={contactStyles.cardIcon}
                />
                <Typography
                  component="span"
                  variant="overline"
                  sx={contactStyles.cardLabel}
                >
                  {t("Contact.emailLabel")}
                </Typography>
              </Box>
              <Typography component="span" sx={contactStyles.emailValue}>
                {siteConfig.email}
              </Typography>
            </Box>
            <Box
              component="span"
              data-contact-pill
              sx={contactStyles.emailAction}
            >
              {t("Contact.sendEmail")}
              <ArrowForwardRounded
                aria-hidden="true"
                data-contact-arrow
                sx={contactStyles.emailActionIcon}
              />
            </Box>
          </Box>

          <Box sx={contactStyles.externalGrid}>
            {EXTERNAL_CHANNELS.map(
              ({ id, href, labelKey, actionKey, value, Icon }) => (
                <Box
                  key={id}
                  component="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("Contact.opensInNewTab", {
                    label: t(actionKey),
                  })}
                  sx={contactStyles.channelCard}
                >
                  <Box component="span" sx={contactStyles.cardHeader}>
                    <Icon aria-hidden="true" sx={contactStyles.cardIcon} />
                    <Typography
                      component="span"
                      variant="overline"
                      sx={contactStyles.cardLabel}
                    >
                      {t(labelKey)}
                    </Typography>
                  </Box>
                  <Typography component="span" sx={contactStyles.channelValue}>
                    {value}
                  </Typography>
                  <Box
                    component="span"
                    data-contact-action
                    sx={contactStyles.channelAction}
                  >
                    {t(actionKey)}
                    <ArrowOutwardRounded
                      aria-hidden="true"
                      data-contact-arrow="external"
                      sx={contactStyles.channelActionIcon}
                    />
                  </Box>
                </Box>
              ),
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
