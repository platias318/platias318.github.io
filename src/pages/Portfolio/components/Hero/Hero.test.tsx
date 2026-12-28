import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { featuredProjects } from "@/data/projects";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { Hero } from "./Hero";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("Hero", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the hero copy, CTAs and four featured project nodes", () => {
    render(<Hero onOpenProject={vi.fn()} />);

    const region = screen.getByRole("region", {
      name: en.Hero.headline,
    });

    expect(
      within(region).getByRole("heading", {
        level: 1,
        name: en.Hero.headline,
      }),
    ).toBeInTheDocument();
    expect(within(region).getByText(en.Hero.intro)).toBeInTheDocument();
    expect(
      within(region).getByRole("link", { name: en.Hero.viewWork }),
    ).toHaveAttribute("href", "#work");
    expect(
      within(region).getByRole("link", { name: en.Hero.getInTouch }),
    ).toHaveAttribute("href", "#contact");

    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: en.Hero.featuredTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(region).getByText(en.Hero.featuredHint),
    ).toBeInTheDocument();

    const buttons = within(region).getAllByRole("button");

    expect(buttons).toHaveLength(featuredProjects.length);
    expect(buttons.map((button) => button.getAttribute("aria-label"))).toEqual(
      featuredProjects.map((project) =>
        en.Hero.featuredOpenProject.replace("{{project}}", project.name.en),
      ),
    );

    for (const project of featuredProjects) {
      expect(
        within(region).getByText(project.shortName.en),
      ).toBeInTheDocument();
    }
  });

  it("opens the selected project from the featured projects panel", async () => {
    const user = userEvent.setup();
    const onOpenProject = vi.fn();
    const thesis = featuredProjects[1];

    render(<Hero onOpenProject={onOpenProject} />);

    await user.click(
      screen.getByRole("button", {
        name: en.Hero.featuredOpenProject.replace(
          "{{project}}",
          thesis.name.en,
        ),
      }),
    );

    expect(onOpenProject).toHaveBeenCalledTimes(1);
    expect(onOpenProject).toHaveBeenCalledWith(thesis.id);
  });

  it("renders the Greek hero and featured project labels", async () => {
    await i18n.changeLanguage("el");
    render(<Hero onOpenProject={vi.fn()} />);

    const region = screen.getByRole("region", {
      name: el.Hero.headline,
    });

    expect(
      within(region).getByRole("heading", {
        level: 1,
        name: el.Hero.headline,
      }),
    ).toBeInTheDocument();
    expect(
      within(region).getByRole("link", { name: el.Hero.viewWork }),
    ).toBeInTheDocument();
    expect(
      within(region).getByRole("link", { name: el.Hero.getInTouch }),
    ).toBeInTheDocument();
    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: el.Hero.featuredTitle,
      }),
    ).toBeInTheDocument();
    expect(within(region).getByText(el.Hero.featuredHint)).toBeInTheDocument();

    const buttons = within(region).getAllByRole("button");

    expect(buttons.map((button) => button.getAttribute("aria-label"))).toEqual(
      featuredProjects.map((project) =>
        el.Hero.featuredOpenProject.replace("{{project}}", project.name.el),
      ),
    );

    for (const project of featuredProjects) {
      expect(
        within(region).getByText(project.shortName.el),
      ).toBeInTheDocument();
    }
  });
});
