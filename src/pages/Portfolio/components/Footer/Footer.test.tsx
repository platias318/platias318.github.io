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

  it("renders a slim footer with copyright, built-with note and source link", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");

    expect(
      within(footer).getByText(
        `© ${new Date().getFullYear()} ${en.Footer.copyright}`,
      ),
    ).toBeInTheDocument();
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

    expect(within(footer).getAllByRole("link")).toHaveLength(1);
    expect(footer.querySelector('a[href="#top"]')).not.toBeInTheDocument();
  });

  it("renders the Greek footer copy when Greek is selected", async () => {
    await i18n.changeLanguage("el");
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");

    expect(
      within(footer).getByText(
        `© ${new Date().getFullYear()} ${el.Footer.copyright}`,
      ),
    ).toBeInTheDocument();
    expect(within(footer).getByText(el.Footer.builtWith)).toBeInTheDocument();
    expect(
      within(footer).getByRole("link", {
        name: el.Contact.opensInNewTab.replace(
          "{{label}}",
          el.Footer.sourceCode,
        ),
      }),
    ).toHaveAttribute("href", siteConfig.repository);
  });
});
