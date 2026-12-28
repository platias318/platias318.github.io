import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import MailOutlineRounded from "@mui/icons-material/MailOutlineRounded";
import { Box, Button, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import type { ProjectId } from "@/types/project.types";

import { FeaturedProjectsPanel } from "./FeaturedProjectsPanel/FeaturedProjectsPanel";
import { heroStyles } from "./Hero.styles";

interface IHeroProps {
  onOpenProject: (projectId: ProjectId) => void;
}

const STACK_LINE =
  "React · TypeScript · Node.js · PostgreSQL · Java · C# · Unity";

export const Hero = ({ onOpenProject }: IHeroProps) => {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      id="hero"
      aria-labelledby="hero-headline"
      sx={heroStyles.section}
    >
      <Container maxWidth="lg" sx={heroStyles.container}>
        <Box sx={heroStyles.grid}>
          <Box sx={heroStyles.copy}>
            <Box sx={heroStyles.eyebrowRow}>
              <Box
                component="span"
                aria-hidden="true"
                sx={heroStyles.eyebrowLine}
              />
              <Typography
                component="p"
                variant="overline"
                sx={heroStyles.eyebrow}
              >
                {t("Hero.eyebrow")}
              </Typography>
            </Box>

            <Typography
              id="hero-headline"
              component="h1"
              variant="h1"
              sx={heroStyles.headline}
            >
              {t("Hero.headline")}
            </Typography>

            <Typography
              component="p"
              variant="body1"
              sx={heroStyles.intro}
            >
              {t("Hero.intro")}
            </Typography>

            <Box sx={heroStyles.actions}>
              <Button
                component="a"
                href="#work"
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForwardRounded />}
                sx={heroStyles.primaryAction}
              >
                {t("Hero.viewWork")}
              </Button>
              <Button
                component="a"
                href="#contact"
                variant="outlined"
                size="large"
                startIcon={<MailOutlineRounded />}
                sx={heroStyles.secondaryAction}
              >
                {t("Hero.getInTouch")}
              </Button>
            </Box>

            <Typography
              component="p"
              variant="caption"
              sx={heroStyles.stackLine}
            >
              {STACK_LINE}
            </Typography>
          </Box>

          <FeaturedProjectsPanel onOpenProject={onOpenProject} />
        </Box>
      </Container>
    </Box>
  );
};
