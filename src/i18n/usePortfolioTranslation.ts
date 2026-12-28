import { useTranslation } from "react-i18next";

import { normalizeLanguage } from "@/i18n";

export const usePortfolioTranslation = () => {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);

  return { t, i18n, language };
};
