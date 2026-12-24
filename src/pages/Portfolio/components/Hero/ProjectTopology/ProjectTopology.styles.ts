import { alpha, type SxProps, type Theme } from "@mui/material";

import { MONO_FONT_FAMILY, SURFACES } from "@/theme/theme";

interface IProjectTopologyStyles {
  root: SxProps<Theme>;
  header: SxProps<Theme>;
  headingGroup: SxProps<Theme>;
  title: SxProps<Theme>;
  caption: SxProps<Theme>;
  headerDots: SxProps<Theme>;
  dot: SxProps<Theme>;
  diagram: SxProps<Theme>;
  traceLayer: SxProps<Theme>;
  hub: SxProps<Theme>;
  hubGlyph: SxProps<Theme>;
  nodes: SxProps<Theme>;
  node: SxProps<Theme>;
  nodeIndex: SxProps<Theme>;
  nodeStack: SxProps<Theme>;
  nodeName: SxProps<Theme>;
  footer: SxProps<Theme>;
  hintDot: SxProps<Theme>;
  hint: SxProps<Theme>;
}

export const projectTopologyStyles: IProjectTopologyStyles = {
  root: (theme: Theme) => ({
    position: "relative",
    overflow: "hidden",
    width: "100%",
    maxWidth: 560,
    mx: "auto",
    p: { xs: 2, sm: 2.5, md: 2.75 },
    borderRadius: "18px",
    border: `1px solid ${alpha(theme.palette.divider, 0.95)}`,
    background: `linear-gradient(155deg, ${alpha(SURFACES.ink900, 0.97)} 0%, ${alpha(SURFACES.ink950, 0.98)} 100%)`,
    boxShadow: `0 28px 70px ${alpha(SURFACES.ink950, 0.55)}, inset 0 1px 0 ${alpha("#FFFFFF", 0.04)}`,
    "&::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      backgroundImage: `linear-gradient(${alpha(theme.palette.secondary.main, 0.055)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(theme.palette.secondary.main, 0.055)} 1px, transparent 1px)`,
      backgroundSize: "24px 24px",
      maskImage:
        "radial-gradient(ellipse 92% 88% at 50% 46%, #000 12%, transparent 82%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 92% 88% at 50% 46%, #000 12%, transparent 82%)",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      insetInline: 0,
      top: "-1px",
      height: "1px",
      background: `linear-gradient(90deg, transparent 0%, ${alpha(theme.palette.primary.main, 0.7)} 28%, ${alpha(theme.palette.secondary.main, 0.65)} 72%, transparent 100%)`,
      opacity: 0.75,
      pointerEvents: "none",
    },
  }),
  header: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 2,
    mb: { xs: 2, md: 1.5 },
  },
  headingGroup: {
    minWidth: 0,
  },
  title: {
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.66rem",
    fontWeight: 500,
    letterSpacing: "0.15em",
    lineHeight: 1.6,
  },
  caption: {
    mt: 0.75,
    color: "text.secondary",
    fontSize: "0.86rem",
    lineHeight: 1.5,
    maxWidth: 330,
  },
  headerDots: {
    display: "flex",
    alignItems: "center",
    gap: 0.75,
    pt: 0.75,
    flexShrink: 0,
  },
  dot: (theme: Theme) => ({
    width: 6,
    height: 6,
    borderRadius: "50%",
    backgroundColor: alpha(theme.palette.secondary.main, 0.45),
    "&:nth-of-type(1)": {
      backgroundColor: theme.palette.primary.main,
    },
    "&:nth-of-type(3)": {
      backgroundColor: alpha(theme.palette.secondary.main, 0.7),
    },
  }),
  diagram: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: { xs: 2, md: 0 },
    width: "100%",
    mb: { xs: 2, md: 1 },
    aspectRatio: { md: "560 / 480" },
  },
  traceLayer: {
    position: "absolute",
    inset: 0,
    zIndex: 0,
    display: { xs: "none", md: "block" },
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    "& .topology-pulse path": {
      animation: "topologyFlow 3.8s linear infinite",
    },
    "@keyframes topologyFlow": {
      from: { strokeDashoffset: 0 },
      to: { strokeDashoffset: -32 },
    },
    "@media (prefers-reduced-motion: reduce)": {
      "& .topology-pulse path": {
        animation: "none",
      },
    },
  },
  hub: (theme: Theme) => ({
    position: { xs: "relative", md: "absolute" },
    top: { md: "50%" },
    left: { md: "50%" },
    transform: { md: "translate(-50%, -50%)" },
    zIndex: 2,
    alignSelf: "center",
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    width: { xs: 70, md: 92 },
    height: { xs: 70, md: 92 },
    borderRadius: "50%",
    border: `1px solid ${alpha(theme.palette.primary.main, 0.55)}`,
    background: `radial-gradient(circle at 35% 28%, ${SURFACES.ink800} 0%, ${SURFACES.ink900} 45%, ${SURFACES.ink950} 100%)`,
    boxShadow: `0 0 0 6px ${alpha(theme.palette.primary.main, 0.05)}, 0 0 42px ${alpha(theme.palette.secondary.main, 0.16)}, inset 0 1px 0 ${alpha("#FFFFFF", 0.08)}`,
    "&::before": {
      content: '""',
      position: "absolute",
      inset: -11,
      borderRadius: "50%",
      border: `1px dashed ${alpha(theme.palette.secondary.main, 0.32)}`,
      animation: "topologyOrbit 40s linear infinite",
    },
    "@keyframes topologyOrbit": {
      from: { transform: "rotate(0deg)" },
      to: { transform: "rotate(360deg)" },
    },
    "@media (prefers-reduced-motion: reduce)": {
      "&::before": {
        animation: "none",
      },
    },
  }),
  hubGlyph: {
    color: "primary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: { xs: "1rem", md: "1.3rem" },
    fontWeight: 700,
    letterSpacing: "0.04em",
    lineHeight: 1,
  },
  nodes: {
    position: { md: "absolute" },
    inset: { md: "2.5% 0" },
    zIndex: 1,
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gridTemplateRows: { md: "auto auto" },
    alignContent: { md: "space-between" },
    gap: { xs: 1.25, sm: 1.5, md: 0 },
    columnGap: { md: 2 },
    width: "100%",
    "& > button:nth-of-type(odd)": { justifySelf: { md: "start" } },
    "& > button:nth-of-type(even)": { justifySelf: { md: "end" } },
  },
  node: (theme: Theme) => ({
    position: "relative",
    appearance: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 0.5,
    width: "100%",
    minHeight: 88,
    p: "12px 14px",
    pr: "26px",
    borderRadius: "12px",
    border: `1px solid ${alpha(theme.palette.divider, 0.95)}`,
    background: `linear-gradient(150deg, ${alpha(SURFACES.ink800, 0.92)} 0%, ${alpha(SURFACES.ink900, 0.96)} 100%)`,
    color: theme.palette.text.primary,
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    boxShadow: `0 10px 24px ${alpha(SURFACES.ink950, 0.35)}, inset 0 1px 0 ${alpha("#FFFFFF", 0.04)}`,
    transition:
      "transform 180ms ease, border-color 180ms ease, background 180ms ease, box-shadow 180ms ease, color 180ms ease",
    "&:hover": {
      borderColor: alpha(theme.palette.primary.main, 0.7),
      background: `linear-gradient(150deg, ${alpha(theme.palette.primary.main, 0.12)} 0%, ${alpha(SURFACES.ink800, 0.96)} 55%, ${alpha(SURFACES.ink900, 0.98)} 100%)`,
      color: theme.palette.primary.light,
      transform: "translateY(-2px)",
      boxShadow: `0 16px 32px ${alpha(SURFACES.ink950, 0.5)}, 0 0 0 1px ${alpha(theme.palette.primary.main, 0.12)}`,
    },
    "&:active": {
      transform: "translateY(0)",
    },
  }),
  nodeIndex: (theme: Theme) => ({
    position: "absolute",
    top: 8,
    right: 10,
    color: alpha(theme.palette.secondary.main, 0.65),
    fontFamily: MONO_FONT_FAMILY,
    fontSize: "0.56rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    lineHeight: 1,
  }),
  nodeStack: {
    maxWidth: "100%",
    color: "secondary.main",
    fontFamily: MONO_FONT_FAMILY,
    fontSize: { xs: "0.55rem", sm: "0.6rem" },
    fontWeight: 500,
    letterSpacing: "0.09em",
    lineHeight: 1.45,
    textTransform: "uppercase",
  },
  nodeName: {
    maxWidth: "100%",
    color: "inherit",
    fontSize: { xs: "0.85rem", sm: "0.92rem" },
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: 1.32,
    textWrap: "balance",
  },
  footer: (theme: Theme) => ({
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "flex-start",
    gap: 1,
    pt: 1.5,
    borderTop: `1px solid ${alpha(theme.palette.divider, 0.7)}`,
  }),
  hintDot: (theme: Theme) => ({
    mt: "5px",
    width: 6,
    height: 6,
    flexShrink: 0,
    borderRadius: "50%",
    backgroundColor: theme.palette.primary.main,
    boxShadow: `0 0 12px ${alpha(theme.palette.primary.main, 0.7)}`,
  }),
  hint: (theme: Theme) => ({
    color: alpha(theme.palette.text.secondary, 0.92),
    fontSize: "0.76rem",
    lineHeight: 1.5,
  }),
};
