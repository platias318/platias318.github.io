import { Box, Link, Typography } from "@mui/material";

import { cvEducation } from "@/data/cv";
import { usePortfolioTranslation } from "@/i18n/usePortfolioTranslation";

import { cvPanelStyles } from "../CvPanels.styles";
import { educationPanelStyles } from "./EducationPanel.styles";

export const EducationPanel = () => {
  const { t, language } = usePortfolioTranslation();

  return (
    <Box sx={cvPanelStyles.root}>
      <Typography component="h3" variant="h3" sx={cvPanelStyles.title}>
        {t("CV.educationTitle")}
      </Typography>

      {cvEducation.map((entry) => (
        <Box
          key={entry.id}
          component="article"
          sx={educationPanelStyles.entry}
        >
          <Box sx={educationPanelStyles.entryHeader}>
            <Box>
              <Typography
                component="h4"
                variant="h4"
                sx={educationPanelStyles.institution}
              >
                <Link
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="inherit"
                  underline="always"
                  aria-label={t("Contact.opensInNewTab", {
                    label: entry.institution[language],
                  })}
                >
                  {entry.institution[language]}
                </Link>
              </Typography>
              <Typography
                component="p"
                variant="body2"
                sx={educationPanelStyles.degree}
              >
                {entry.degree[language]}
              </Typography>
            </Box>
            <Box sx={educationPanelStyles.meta}>
              <Typography
                component="p"
                variant="overline"
                sx={educationPanelStyles.period}
              >
                {entry.period[language]}
              </Typography>
              <Typography
                component="p"
                variant="body2"
                sx={educationPanelStyles.grade}
              >
                {entry.grade[language]}
              </Typography>
            </Box>
          </Box>

          <Box component="ul" sx={cvPanelStyles.bulletList}>
            {entry.details[language].map((detail) => (
              <Box key={detail} component="li" sx={cvPanelStyles.bullet}>
                {detail}
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
};
