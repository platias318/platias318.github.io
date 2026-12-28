import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";
import type { Language } from "@/types/i18n.types";

export const SUPPORTED_LANGUAGES: readonly Language[] = ["en", "el"];

export const DEFAULT_LANGUAGE: Language = "en";

export const LANGUAGE_STORAGE_KEY = "portfolio-language";

export const normalizeLanguage = (
  language: string | null | undefined,
): Language => {
  return language?.toLowerCase().startsWith("el") ? "el" : DEFAULT_LANGUAGE;
};

const OG_LOCALES: Record<Language, { current: string; alternate: string }> = {
  en: { current: "en_US", alternate: "el_GR" },
  el: { current: "el_GR", alternate: "en_US" },
};

const setMetaContent = (selector: string, content: string) => {
  document.querySelectorAll(selector).forEach((meta) => {
    meta.setAttribute("content", content);
  });
};

export const applyDocumentLanguage = (language: string) => {
  const lng = normalizeLanguage(language);

  if (typeof document === "undefined") {
    return;
  }

  const title = i18n.t("Meta.title", { lng });
  const description = i18n.t("Meta.description", { lng });
  const ogLocale = OG_LOCALES[lng];

  document.documentElement.lang = lng;
  document.title = title;

  setMetaContent('meta[name="description"]', description);
  setMetaContent(
    'meta[property="og:title"], meta[name="twitter:title"]',
    title,
  );
  setMetaContent(
    'meta[property="og:description"], meta[name="twitter:description"]',
    description,
  );
  setMetaContent('meta[property="og:locale"]', ogLocale.current);
  setMetaContent('meta[property="og:locale:alternate"]', ogLocale.alternate);
};

const initialization = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      el: { translation: el },
    },
    supportedLngs: [...SUPPORTED_LANGUAGES],
    fallbackLng: DEFAULT_LANGUAGE,
    load: "languageOnly",
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      convertDetectedLanguage: (language) => normalizeLanguage(language),
    },
    interpolation: {
      escapeValue: false,
    },
  });

i18n.on("languageChanged", applyDocumentLanguage);

export const i18nReady = initialization.then(() => {
  applyDocumentLanguage(i18n.resolvedLanguage ?? i18n.language);
});

export default i18n;
