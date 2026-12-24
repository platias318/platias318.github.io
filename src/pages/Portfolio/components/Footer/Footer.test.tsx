import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { Footer } from "./Footer";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("Footer", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the identity, source link and back-to-top link", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");

    expect(
      within(footer).getByText(
        `© ${new Date().getFullYear()} ${siteConfig.name}`,
      ),
    ).toBeInTheDocument();
    expect(within(footer).getByText(siteConfig.name)).toBeInTheDocument();
    expect(within(footer).getByText(en.Footer.tagline)).toBeInTheDocument();
    expect(within(footer).getByText(en.Footer.builtWith)).toBeInTheDocument();

    const sourceLink = within(footer).getByRole("link", {
      name: en.Contact.opensInNewTab.replace(
        "{{label}}",
        en.Footer.sourceCode,
      ),
    });

    expect(sourceLink).toHaveAttribute("href", siteConfig.repository);
    expect(sourceLink).toHaveAttribute("target", "_blank");
    expect(sourceLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(
      within(footer).getByRole("link", { name: en.Footer.backToTop }),
    ).toHaveAttribute("href", "#top");
  });

  it("renders the Greek footer copy when Greek is selected", async () => {
    await i18n.changeLanguage("el");
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");

    expect(within(footer).getByText(el.Footer.tagline)).toBeInTheDocument();
    expect(within(footer).getByText(el.Footer.builtWith)).toBeInTheDocument();
    expect(
      within(footer).getByRole("link", { name: el.Footer.backToTop }),
    ).toHaveAttribute("href", "#top");
  });
});
