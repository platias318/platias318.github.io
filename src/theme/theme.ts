import { alpha, createTheme } from "@mui/material/styles";

export const SURFACES = {
  ink950: "#070C16",
  ink900: "#0C1424",
  ink800: "#13203A",
  line: "#243553",
} as const;

export const FONT_FAMILY =
  '"IBM Plex Sans Variable", "IBM Plex Sans", "Segoe UI", system-ui, -apple-system, sans-serif';

export const MONO_FONT_FAMILY =
  '"JetBrains Mono Variable", "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const portfolioTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#F4B860",
      light: "#FFD28A",
      dark: "#C98A32",
      contrastText: SURFACES.ink950,
    },
    secondary: {
      main: "#7DD3E8",
      light: "#A8E5F3",
      dark: "#4FAFC4",
      contrastText: SURFACES.ink950,
    },
    background: {
      default: SURFACES.ink950,
      paper: SURFACES.ink900,
    },
    text: {
      primary: "#EEF3F8",
      secondary: "#9FB0C6",
      disabled: "#62748A",
    },
    divider: SURFACES.line,
    error: {
      main: "#F87171",
    },
    warning: {
      main: "#F4B860",
    },
    info: {
      main: "#7DD3E8",
    },
    success: {
      main: "#7BD88F",
    },
    action: {
      hover: alpha("#F4B860", 0.08),
      selected: alpha("#F4B860", 0.14),
      focus: alpha("#7DD3E8", 0.24),
    },
  },
  typography: {
    fontFamily: FONT_FAMILY,
    h1: {
      fontWeight: 700,
      fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)",
      lineHeight: 1.02,
      letterSpacing: "-0.04em",
    },
    h2: {
      fontWeight: 700,
      fontSize: "clamp(2rem, 4vw, 3.25rem)",
      lineHeight: 1.08,
      letterSpacing: "-0.03em",
    },
    h3: {
      fontWeight: 600,
      fontSize: "clamp(1.5rem, 2.6vw, 2.125rem)",
      lineHeight: 1.18,
      letterSpacing: "-0.02em",
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: 1.25,
      letterSpacing: "-0.015em",
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.2rem",
      lineHeight: 1.35,
    },
    h6: {
      fontWeight: 600,
      fontSize: "1rem",
      lineHeight: 1.4,
    },
    subtitle1: {
      fontWeight: 500,
      fontSize: "1.05rem",
      lineHeight: 1.5,
    },
    subtitle2: {
      fontWeight: 600,
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.7,
    },
    body2: {
      fontSize: "0.925rem",
      lineHeight: 1.65,
    },
    button: {
      fontWeight: 600,
      letterSpacing: 0,
      textTransform: "none",
    },
    overline: {
      fontFamily: MONO_FONT_FAMILY,
      fontWeight: 500,
      fontSize: "0.72rem",
      lineHeight: 1.6,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
    },
    caption: {
      fontSize: "0.8rem",
      lineHeight: 1.5,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        html: {
          scrollBehavior: "smooth",
          backgroundColor: theme.palette.background.default,
          colorScheme: "dark",
          "@media (prefers-reduced-motion: reduce)": {
            scrollBehavior: "auto",
          },
        },
        body: {
          margin: 0,
          minWidth: 320,
          backgroundColor: theme.palette.background.default,
          color: theme.palette.text.primary,
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
        "::selection": {
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
        },
        ":focus-visible": {
          outline: `2px solid ${theme.palette.secondary.main}`,
          outlineOffset: 3,
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
            scrollBehavior: "auto !important",
          },
        },
      }),
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 10,
          paddingInline: 18,
          paddingBlock: 9,
        },
        containedPrimary: {
          color: SURFACES.ink950,
          "&:hover": {
            backgroundColor: "#FFD28A",
          },
        },
        containedSecondary: {
          color: SURFACES.ink950,
        },
        outlined: {
          borderColor: SURFACES.line,
          "&:hover": {
            borderColor: "#F4B860",
            backgroundColor: alpha("#F4B860", 0.06),
          },
        },
        text: {
          "&:hover": {
            backgroundColor: alpha("#F4B860", 0.08),
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderColor: SURFACES.line,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderColor: SURFACES.line,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 8,
        },
        outlined: {
          borderColor: SURFACES.line,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: SURFACES.line,
        },
      },
    },
    MuiLink: {
      defaultProps: {
        underline: "hover",
      },
      styleOverrides: {
        root: {
          color: "#7DD3E8",
          textUnderlineOffset: "3px",
          "&:hover": {
            color: "#A8E5F3",
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: SURFACES.ink800,
          color: "#EEF3F8",
          border: `1px solid ${SURFACES.line}`,
          fontSize: "0.75rem",
          fontWeight: 500,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: "none",
          backgroundColor: SURFACES.ink900,
          border: `1px solid ${SURFACES.line}`,
          borderRadius: 14,
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: alpha(SURFACES.ink950, 0.78),
          backdropFilter: "blur(6px)",
        },
      },
    },
  },
});
