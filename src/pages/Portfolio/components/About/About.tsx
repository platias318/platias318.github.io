import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { cvSkillGroups } from "@/data/cv";
import { normalizeLanguage } from "@/i18n";

import { aboutStyles } from "./About.styles";

const SHORT_SKILL_LENGTH = 22;
const NON_BREAKING_SPACE = "\u00A0";

const keepShortSkillTogether = (skill: string) =>
  skill.length <= SHORT_SKILL_LENGTH
    ? skill.replaceAll(" ", NON_BREAKING_SPACE)
    : skill;

export const About = () => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );
  const paragraphs = t("About.paragraphs", { returnObjects: true });
  const stackTitle = t("About.stackTitle");

  return (
    <Box
      component="section"
      id="about"
      aria-labelledby="about-title"
      sx={aboutStyles.section}
    >
      <Container maxWidth="lg" sx={aboutStyles.container}>
        <Box sx={aboutStyles.intro}>
          <Box sx={aboutStyles.heading}>
            <Typography
              component="p"
              variant="overline"
              sx={aboutStyles.eyebrow}
            >
              {t("About.eyebrow")}
            </Typography>
            <Typography
              id="about-title"
              component="h2"
              variant="h2"
              sx={aboutStyles.title}
            >
              {t("About.title")}
            </Typography>
          </Box>

          <Box sx={aboutStyles.paragraphs}>
            {paragraphs.map((paragraph) => (
              <Typography
                key={paragraph}
                component="p"
                variant="body1"
                sx={aboutStyles.paragraph}
              >
                {paragraph}
              </Typography>
            ))}
          </Box>
        </Box>

        <Box
          component="section"
          aria-labelledby="stack-title"
          sx={aboutStyles.stack}
        >
          <Box sx={aboutStyles.stackHeader}>
            <Typography
              id="stack-title"
              component="h3"
              variant="h3"
              sx={aboutStyles.stackTitle}
            >
              {stackTitle}
            </Typography>
            <Typography
              component="p"
              variant="body2"
              sx={aboutStyles.stackDescription}
            >
              {t("About.stackDescription")}
            </Typography>
          </Box>

          <Box sx={aboutStyles.skillGrid}>
            {cvSkillGroups.map((group) => (
              <Box key={group.id} sx={aboutStyles.skillGroup}>
                <Typography
                  component="h4"
                  variant="overline"
                  sx={aboutStyles.skillCategory}
                >
                  {group.category[language]}
                </Typography>
                <Typography
                  component="p"
                  variant="body2"
                  sx={aboutStyles.skillItems}
                >
                  {group.items[language]
                    .map(keepShortSkillTogether)
                    .join(" · ")}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
