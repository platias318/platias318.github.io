import { Box, Chip, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { cvSkillGroups } from "@/data/cv";
import { normalizeLanguage } from "@/i18n";

import { cvPanelStyles } from "../CvPanels.styles";
import { skillsPanelStyles } from "./SkillsPanel.styles";

export const SkillsPanel = () => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );

  return (
    <Box sx={cvPanelStyles.root}>
      <Typography component="h3" variant="h3" sx={cvPanelStyles.title}>
        {t("CV.skillsTitle")}
      </Typography>

      <Box sx={skillsPanelStyles.groups}>
        {cvSkillGroups.map((group) => (
          <Box key={group.id} sx={skillsPanelStyles.group}>
            <Typography
              component="h4"
              variant="overline"
              sx={cvPanelStyles.label}
            >
              {group.category[language]}
            </Typography>
            <Box sx={skillsPanelStyles.chips}>
              {group.items[language].map((item) => (
                <Chip
                  key={item}
                  label={item}
                  size="small"
                  variant="outlined"
                  sx={skillsPanelStyles.chip}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
