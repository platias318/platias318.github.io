import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { cvAdditional, cvLanguages } from "@/data/cv";
import { normalizeLanguage } from "@/i18n";

import { cvPanelStyles } from "../CvPanels.styles";
import { additionalPanelStyles } from "./AdditionalPanel.styles";

export const AdditionalPanel = () => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );

  return (
    <Box sx={cvPanelStyles.root}>
      <Typography component="h3" variant="h3" sx={cvPanelStyles.title}>
        {t("CV.additionalTitle")}
      </Typography>

      <Box>
        <Typography component="h4" variant="overline" sx={cvPanelStyles.label}>
          {t("CV.languagesLabel")}
        </Typography>
        <Box component="dl" sx={additionalPanelStyles.languageList}>
          {cvLanguages.map((entry) => (
            <Box key={entry.id} sx={additionalPanelStyles.languageRow}>
              <Typography
                component="dt"
                variant="body2"
                sx={additionalPanelStyles.languageName}
              >
                {entry.language[language]}
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                sx={additionalPanelStyles.languageProficiency}
              >
                {entry.proficiency[language]}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box>
        <Typography component="h4" variant="overline" sx={cvPanelStyles.label}>
          {t("CV.militaryLabel")}
        </Typography>
        {cvAdditional.map((entry) => (
          <Typography
            key={entry.id}
            component="p"
            variant="body2"
            sx={additionalPanelStyles.description}
          >
            {entry.description[language]}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};
