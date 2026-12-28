import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { cvSummary } from "@/data/cv";
import { normalizeLanguage } from "@/i18n";

import { cvPanelStyles } from "../CvPanels.styles";
import { overviewPanelStyles } from "./OverviewPanel.styles";

const PROFILE_FACTS = [
  {
    id: "experience",
    labelKey: "CV.profileExperienceLabel",
    valueKey: "CV.profileExperienceValue",
  },
  {
    id: "education",
    labelKey: "CV.profileEducationLabel",
    valueKey: "CV.profileEducationValue",
  },
  {
    id: "focus",
    labelKey: "CV.profileFocusLabel",
    valueKey: "CV.profileFocusValue",
  },
  {
    id: "location",
    labelKey: "CV.profileLocationLabel",
    valueKey: "CV.profileLocationValue",
  },
] as const;

export const OverviewPanel = () => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );

  return (
    <Box sx={cvPanelStyles.root}>
      <Typography component="h3" variant="h3" sx={cvPanelStyles.title}>
        {t("CV.overviewTitle")}
      </Typography>
      <Typography component="p" variant="body1" sx={cvPanelStyles.body}>
        {cvSummary[language]}
      </Typography>

      <Box sx={overviewPanelStyles.facts}>
        <Typography
          component="h4"
          variant="overline"
          sx={cvPanelStyles.label}
        >
          {t("CV.profileHighlightsLabel")}
        </Typography>
        <Box component="dl" sx={overviewPanelStyles.factGrid}>
          {PROFILE_FACTS.map((fact) => (
            <Box key={fact.id} sx={overviewPanelStyles.fact}>
              <Typography
                component="dt"
                variant="overline"
                sx={overviewPanelStyles.factLabel}
              >
                {t(fact.labelKey)}
              </Typography>
              <Typography
                component="dd"
                variant="body2"
                sx={overviewPanelStyles.factValue}
              >
                {t(fact.valueKey)}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
