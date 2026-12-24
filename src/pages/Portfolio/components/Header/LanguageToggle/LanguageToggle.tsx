import TranslateRounded from "@mui/icons-material/TranslateRounded";
import { Button, Tooltip } from "@mui/material";
import { useTranslation } from "react-i18next";

import { normalizeLanguage } from "@/i18n";
import type { Language } from "@/types/i18n.types";

import { languageToggleStyles } from "./LanguageToggle.styles";

const NEXT_LANGUAGE: Record<Language, Language> = {
  en: "el",
  el: "en",
};

const LANGUAGE_CODE_LABEL: Record<Language, string> = {
  en: "EN",
  el: "ΕΛ",
};

export const LanguageToggle = () => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);
  const nextLanguage = NEXT_LANGUAGE[language];
  const nextLabel =
    nextLanguage === "el"
      ? t("Nav.switchToGreek")
      : t("Nav.switchToEnglish");

  const handleToggle = () => {
    void i18n.changeLanguage(nextLanguage);
  };

  return (
    <Tooltip title={nextLabel}>
      <Button
        type="button"
        variant="outlined"
        size="small"
        aria-label={nextLabel}
        onClick={handleToggle}
        startIcon={<TranslateRounded sx={{ fontSize: 17 }} />}
        sx={languageToggleStyles.root}
      >
        {LANGUAGE_CODE_LABEL[language]}
      </Button>
    </Tooltip>
  );
};
