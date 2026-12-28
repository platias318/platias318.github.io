import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { cvExperience } from "@/data/cv";
import { normalizeLanguage } from "@/i18n";

import { cvPanelStyles } from "../CvPanels.styles";
import { experiencePanelStyles } from "./ExperiencePanel.styles";

export const ExperiencePanel = () => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );

  return (
    <Box sx={cvPanelStyles.root}>
      <Typography component="h3" variant="h3" sx={cvPanelStyles.title}>
        {t("CV.experienceTitle")}
      </Typography>

      {cvExperience.map((entry) => (
        <Box
          key={entry.id}
          component="article"
          sx={experiencePanelStyles.entry}
        >
          <Box sx={experiencePanelStyles.entryHeader}>
            <Box>
              <Typography
                component="h4"
                variant="h4"
                sx={experiencePanelStyles.company}
              >
                {entry.company}
              </Typography>
              <Typography
                component="p"
                variant="body2"
                sx={experiencePanelStyles.role}
              >
                {entry.role[language]}
              </Typography>
            </Box>
            <Typography
              component="p"
              variant="overline"
              sx={experiencePanelStyles.period}
            >
              {entry.period[language]}
            </Typography>
          </Box>

          <Box component="ul" sx={cvPanelStyles.bulletList}>
            {entry.highlights[language].map((highlight) => (
              <Box
                key={highlight}
                component="li"
                sx={cvPanelStyles.bullet}
              >
                {highlight}
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
};
