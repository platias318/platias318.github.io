import { afterEach, describe, expect, it } from "vitest";

import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import i18n, {
  i18nReady,
  LANGUAGE_STORAGE_KEY,
  normalizeLanguage,
} from "./index";

describe("i18n", () => {
  afterEach(async () => {
    await i18n.changeLanguage("en");
  });

  it("registers English and Greek translation bundles", async () => {
    await i18nReady;

    expect(i18n.hasResourceBundle("en", "translation")).toBe(true);
    expect(i18n.hasResourceBundle("el", "translation")).toBe(true);
    expect(i18n.t("Nav.work")).toBe(en.Nav.work);
  });

  it("normalises regional and unsupported browser languages", () => {
    expect(normalizeLanguage("el")).toBe("el");
    expect(normalizeLanguage("el-GR")).toBe("el");
    expect(normalizeLanguage("EN-us")).toBe("en");
    expect(normalizeLanguage("fr-FR")).toBe("en");
    expect(normalizeLanguage(undefined)).toBe("en");
  });

  it("serves Greek copy after changing language", async () => {
    await i18nReady;

    await i18n.changeLanguage("el");

    expect(i18n.resolvedLanguage).toBe("el");
    expect(i18n.t("Nav.work")).toBe(el.Nav.work);
    expect(i18n.t("Project.dialogLabel", { project: "Job Trackr" })).toBe(
      "Λεπτομέρειες έργου: Job Trackr",
    );
  });

  it("keeps the document language, title, description and social meta in sync", async () => {
    await i18nReady;

    const createMeta = (attribute: "name" | "property", value: string) => {
      const meta = document.createElement("meta");
      meta.setAttribute(attribute, value);
      document.head.append(meta);
      return meta;
    };
    const description = createMeta("name", "description");
    const ogTitle = createMeta("property", "og:title");
    const ogDescription = createMeta("property", "og:description");
    const ogLocale = createMeta("property", "og:locale");
    const ogLocaleAlternate = createMeta("property", "og:locale:alternate");
    const twitterTitle = createMeta("name", "twitter:title");
    const twitterDescription = createMeta("name", "twitter:description");
    const metas = [
      description,
      ogTitle,
      ogDescription,
      ogLocale,
      ogLocaleAlternate,
      twitterTitle,
      twitterDescription,
    ];

    await i18n.changeLanguage("el");

    expect(document.documentElement.lang).toBe("el");
    expect(document.title).toBe(el.Meta.title);
    expect(description).toHaveAttribute("content", el.Meta.description);
    expect(ogTitle).toHaveAttribute("content", el.Meta.title);
    expect(ogDescription).toHaveAttribute("content", el.Meta.description);
    expect(ogLocale).toHaveAttribute("content", "el_GR");
    expect(ogLocaleAlternate).toHaveAttribute("content", "en_US");
    expect(twitterTitle).toHaveAttribute("content", el.Meta.title);
    expect(twitterDescription).toHaveAttribute(
      "content",
      el.Meta.description,
    );

    await i18n.changeLanguage("en");

    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe(en.Meta.title);
    expect(description).toHaveAttribute("content", en.Meta.description);
    expect(ogTitle).toHaveAttribute("content", en.Meta.title);
    expect(ogDescription).toHaveAttribute("content", en.Meta.description);
    expect(ogLocale).toHaveAttribute("content", "en_US");
    expect(ogLocaleAlternate).toHaveAttribute("content", "el_GR");
    expect(twitterTitle).toHaveAttribute("content", en.Meta.title);
    expect(twitterDescription).toHaveAttribute(
      "content",
      en.Meta.description,
    );

    metas.forEach((meta) => meta.remove());
  });

  it("persists the selected language in localStorage", async () => {
    await i18nReady;

    await i18n.changeLanguage("el");

    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("el");
  });
});
