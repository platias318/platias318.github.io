import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { LanguageToggle } from "./LanguageToggle";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("LanguageToggle", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("switches between English and Greek and persists the choice", async () => {
    const user = userEvent.setup();
    render(<LanguageToggle />);

    const toGreek = screen.getByRole("button", {
      name: en.Nav.switchToGreek,
    });

    expect(toGreek).toHaveTextContent("EN");

    await user.click(toGreek);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: el.Nav.switchToEnglish }),
      ).toHaveTextContent("ΕΛ");
    });

    expect(i18n.resolvedLanguage).toBe("el");
    expect(document.documentElement.lang).toBe("el");
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("el");

    await user.click(
      screen.getByRole("button", { name: el.Nav.switchToEnglish }),
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: en.Nav.switchToGreek }),
      ).toHaveTextContent("EN");
    });

    expect(i18n.resolvedLanguage).toBe("en");
    expect(document.documentElement.lang).toBe("en");
  });
});
