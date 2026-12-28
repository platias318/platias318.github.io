import { type SxProps, type Theme } from "@mui/material";

interface IAdditionalPanelStyles {
  languageList: SxProps<Theme>;
  languageRow: SxProps<Theme>;
  languageName: SxProps<Theme>;
  languageProficiency: SxProps<Theme>;
  description: SxProps<Theme>;
}

export const additionalPanelStyles: IAdditionalPanelStyles = {
  languageList: {
    m: 0,
    mt: 1.25,
    display: "flex",
    flexDirection: "column",
  },
  languageRow: (theme: Theme) => ({
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    alignItems: { xs: "flex-start", sm: "baseline" },
    justifyContent: "space-between",
    columnGap: 3,
    rowGap: 0.25,
    py: 1.5,
    borderTop: `1px solid ${theme.palette.divider}`,
  }),
  languageName: {
    color: "text.primary",
    fontSize: "0.96rem",
    fontWeight: 500,
    lineHeight: 1.6,
  },
  languageProficiency: {
    m: 0,
    color: "text.secondary",
    fontSize: "0.9rem",
    lineHeight: 1.6,
  },
  description: {
    mt: 1.25,
    color: "text.secondary",
    fontSize: "0.96rem",
    lineHeight: 1.7,
  },
};
