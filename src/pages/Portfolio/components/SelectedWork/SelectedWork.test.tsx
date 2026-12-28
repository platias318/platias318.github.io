import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { featuredProjects } from "@/data/projects";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { SelectedWork } from "./SelectedWork";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("SelectedWork", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the section heading, description and a card for each featured project", () => {
    render(<SelectedWork onOpenProject={vi.fn()} />);

    const region = screen.getByRole("region", { name: en.Work.title });

    expect(region).toHaveAttribute("id", "work");
    expect(within(region).getByText(en.Work.eyebrow)).toBeInTheDocument();
    expect(within(region).getByText(en.Work.description)).toBeInTheDocument();

    const cards = within(region).getAllByRole("article");

    expect(cards).toHaveLength(featuredProjects.length);

    featuredProjects.forEach((project, index) => {
      const card = cards[index];
      const content = project.text.en;

      expect(
        within(card).getByRole("heading", {
          level: 3,
          name: project.name.en,
        }),
      ).toBeInTheDocument();
      expect(within(card).getByText(project.context.en)).toBeInTheDocument();
      expect(within(card).getByText(content.tagline)).toBeInTheDocument();
      expect(
        within(card).getByText(project.stack.join(" · ")),
      ).toBeInTheDocument();
      expect(
        within(card).getByText(en.Project.viewDetails),
      ).toBeInTheDocument();
      expect(
        within(card).getByRole("button", {
          name: en.Work.openProject.replace("{{project}}", project.name.en),
        }),
      ).toBeInTheDocument();
    });
  });

  it("opens the selected project when a card is clicked", async () => {
    const user = userEvent.setup();
    const onOpenProject = vi.fn();
    const thesis = featuredProjects[1];

    render(<SelectedWork onOpenProject={onOpenProject} />);

    await user.click(
      screen.getByRole("button", {
        name: en.Work.openProject.replace("{{project}}", thesis.name.en),
      }),
    );

    expect(onOpenProject).toHaveBeenCalledTimes(1);
    expect(onOpenProject).toHaveBeenCalledWith(thesis.id);
  });

  it("renders the Greek section and project copy when Greek is selected", async () => {
    await i18n.changeLanguage("el");
    render(<SelectedWork onOpenProject={vi.fn()} />);

    const region = screen.getByRole("region", { name: el.Work.title });

    expect(within(region).getByText(el.Work.eyebrow)).toBeInTheDocument();
    expect(within(region).getByText(el.Work.description)).toBeInTheDocument();

    const cards = within(region).getAllByRole("article");

    expect(cards).toHaveLength(featuredProjects.length);

    featuredProjects.forEach((project, index) => {
      const card = cards[index];

      expect(
        within(card).getByRole("heading", {
          level: 3,
          name: project.name.el,
        }),
      ).toBeInTheDocument();
      expect(within(card).getByText(project.context.el)).toBeInTheDocument();
      expect(
        within(card).getByText(project.text.el.tagline),
      ).toBeInTheDocument();
      expect(
        within(card).getByText(el.Project.viewDetails),
      ).toBeInTheDocument();
      expect(
        within(card).getByRole("button", {
          name: el.Work.openProject.replace("{{project}}", project.name.el),
        }),
      ).toBeInTheDocument();
    });
  });
});
