import { alpha, Box, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";

import { featuredProjects } from "@/data/projects";
import { normalizeLanguage } from "@/i18n";
import type { ProjectId } from "@/types/project.types";

import { projectTopologyStyles } from "./ProjectTopology.styles";

interface IProjectTopologyProps {
  onOpenProject: (projectId: ProjectId) => void;
}

const TRACES = [
  "M247.5 207.5 L202 162 L202 104",
  "M312.5 207.5 L358 162 L358 104",
  "M247.5 272.5 L202 318 L202 376",
  "M312.5 272.5 L358 318 L358 376",
] as const;

const TRACE_DOTS = [
  [202, 162],
  [358, 162],
  [202, 318],
  [358, 318],
] as const;

export const ProjectTopology = ({ onOpenProject }: IProjectTopologyProps) => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const language = normalizeLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  );

  return (
    <Box
      role="group"
      aria-label={t("Hero.topologyTitle")}
      sx={projectTopologyStyles.root}
    >
      <Box sx={projectTopologyStyles.header}>
        <Box sx={projectTopologyStyles.headingGroup}>
          <Typography
            component="h2"
            variant="overline"
            sx={projectTopologyStyles.title}
          >
            {t("Hero.topologyTitle")}
          </Typography>
          <Typography
            component="p"
            variant="body2"
            sx={projectTopologyStyles.caption}
          >
            {t("Hero.topologyCaption")}
          </Typography>
        </Box>
        <Box aria-hidden="true" sx={projectTopologyStyles.headerDots}>
          {Array.from({ length: 4 }, (_, index) => (
            <Box key={index} sx={projectTopologyStyles.dot} />
          ))}
        </Box>
      </Box>

      <Box sx={projectTopologyStyles.diagram}>
        <Box
          component="svg"
          viewBox="0 0 560 480"
          fill="none"
          aria-hidden="true"
          focusable="false"
          preserveAspectRatio="xMidYMid meet"
          sx={projectTopologyStyles.traceLayer}
        >
          <g
            stroke={alpha(theme.palette.secondary.main, 0.16)}
            strokeWidth={1}
          >
            <path d="M280 18V462" strokeDasharray="3 8" />
            <path d="M18 240H542" strokeDasharray="3 8" />
            <circle cx="280" cy="240" r="88" />
            <circle
              cx="280"
              cy="240"
              r="118"
              strokeDasharray="2 9"
            />
          </g>

          <g
            stroke={alpha(theme.palette.secondary.main, 0.5)}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {TRACES.map((trace) => (
              <path key={trace} d={trace} />
            ))}
          </g>

          <g
            className="topology-pulse"
            stroke={theme.palette.primary.main}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeDasharray="2 14"
            opacity={0.8}
          >
            {TRACES.map((trace) => (
              <path key={trace} d={trace} />
            ))}
          </g>

          <g fill={theme.palette.primary.main}>
            {TRACE_DOTS.map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={3} />
            ))}
          </g>
        </Box>

        <Box sx={projectTopologyStyles.hub}>
          <Box component="span" sx={projectTopologyStyles.hubGlyph}>
            {t("Hero.topologyCenter")}
          </Box>
        </Box>

        <Box sx={projectTopologyStyles.nodes}>
          {featuredProjects.map((project, index) => {
            const fullName = project.name[language];

            return (
              <Box
                key={project.id}
                component="button"
                type="button"
                aria-label={t("Hero.topologyOpenProject", {
                  project: fullName,
                })}
                onClick={() => onOpenProject(project.id)}
                sx={projectTopologyStyles.node}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={projectTopologyStyles.nodeIndex}
                >
                  {String(index + 1).padStart(2, "0")}
                </Box>
                <Box component="span" sx={projectTopologyStyles.nodeStack}>
                  {project.stack.slice(0, 2).join(" · ")}
                </Box>
                <Box component="span" sx={projectTopologyStyles.nodeName}>
                  {project.shortName[language]}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box sx={projectTopologyStyles.footer}>
        <Box
          component="span"
          aria-hidden="true"
          sx={projectTopologyStyles.hintDot}
        />
        <Typography
          component="p"
          variant="caption"
          sx={projectTopologyStyles.hint}
        >
          {t("Hero.topologyHint")}
        </Typography>
      </Box>
    </Box>
  );
};
