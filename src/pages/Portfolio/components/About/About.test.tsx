import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { cvSkillGroups } from "@/data/cv";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { About } from "./About";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

const normalizeSpaces = (text: string) => text.replaceAll("\u00A0", " ");

describe("About", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the about copy and the stack grouped by area in English", () => {
    render(<About />);

    const region = screen.getByRole("region", { name: en.About.title });

    expect(region).toHaveAttribute("id", "about");
    expect(within(region).getByText(en.About.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: en.About.title,
      }),
    ).toBeInTheDocument();

    for (const paragraph of en.About.paragraphs) {
      expect(within(region).getByText(paragraph)).toBeInTheDocument();
    }

    const stack = within(region).getByRole("region", {
      name: en.About.stackTitle,
    });

    expect(
      within(stack).getByRole("heading", {
        level: 3,
        name: en.About.stackTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(stack).getByText(en.About.stackDescription),
    ).toBeInTheDocument();

    const categories = within(stack).getAllByRole("heading", { level: 4 });

    expect(categories.map((category) => category.textContent)).toEqual(
      cvSkillGroups.map((group) => group.category.en),
    );

    for (const group of cvSkillGroups) {
      expect(
        within(stack).getByRole("heading", {
          level: 4,
          name: group.category.en,
        }),
      ).toBeInTheDocument();
      expect(
        within(stack).getByText(group.items.en.join(" · "), {
          normalizer: normalizeSpaces,
        }),
      ).toBeInTheDocument();
    }
  });

  it("renders the Greek about copy and the Greek skill items", async () => {
    await i18n.changeLanguage("el");
    render(<About />);

    const region = screen.getByRole("region", { name: el.About.title });

    expect(within(region).getByText(el.About.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: el.About.title,
      }),
    ).toBeInTheDocument();

    for (const paragraph of el.About.paragraphs) {
      expect(within(region).getByText(paragraph)).toBeInTheDocument();
    }

    const stack = within(region).getByRole("region", {
      name: el.About.stackTitle,
    });

    expect(
      within(stack).getByRole("heading", {
        level: 3,
        name: el.About.stackTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(stack).getByText(el.About.stackDescription),
    ).toBeInTheDocument();

    for (const group of cvSkillGroups) {
      expect(
        within(stack).getByText(group.items.el.join(" · "), {
          normalizer: normalizeSpaces,
        }),
      ).toBeInTheDocument();
    }

    expect(
      within(stack).getByText(
        "Αξιολόγηση LLMs · Prompt engineering (OpenCode Agent – Claude Code Docs) · AI-assisted development",
        { normalizer: normalizeSpaces },
      ),
    ).toBeInTheDocument();
  });
});
