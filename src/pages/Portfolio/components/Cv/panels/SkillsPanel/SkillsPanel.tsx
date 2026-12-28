import { Box, Chip, Typography } from "@mui/material";

import { cvSkillGroups } from "@/data/cv";
import { usePortfolioTranslation } from "@/i18n/usePortfolioTranslation";

import { cvPanelStyles } from "../CvPanels.styles";
import { skillsPanelStyles } from "./SkillsPanel.styles";

export const SkillsPanel = () => {
  const { t, language } = usePortfolioTranslation();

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
