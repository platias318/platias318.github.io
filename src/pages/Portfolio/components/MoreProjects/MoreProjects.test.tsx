import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { featuredProjects, moreProjects } from "@/data/projects";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { MoreProjects } from "./MoreProjects";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("MoreProjects", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the section heading, description and a row for each additional project", () => {
    render(<MoreProjects onOpenProject={vi.fn()} />);

    const region = screen.getByRole("region", { name: en.MoreProjects.title });

    expect(region).toHaveAttribute("id", "more-projects");
    expect(within(region).getByText(en.MoreProjects.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByText(en.MoreProjects.description),
    ).toBeInTheDocument();

    const rows = within(region).getAllByRole("listitem");

    expect(rows).toHaveLength(moreProjects.length);

    moreProjects.forEach((project, index) => {
      const row = rows[index];

      expect(within(row).getByText(project.name.en)).toBeInTheDocument();
      expect(within(row).getByText(project.context.en)).toBeInTheDocument();
      expect(
        within(row).getByText(project.stack.join(" · ")),
      ).toBeInTheDocument();
      expect(
        within(row).getByRole("button", {
          name: en.Work.openProject.replace("{{project}}", project.name.en),
        }),
      ).toBeInTheDocument();
    });

    for (const project of featuredProjects) {
      expect(
        within(region).queryByRole("button", {
          name: en.Work.openProject.replace("{{project}}", project.name.en),
        }),
      ).not.toBeInTheDocument();
    }
  });

  it("opens the selected project when a row is clicked", async () => {
    const user = userEvent.setup();
    const onOpenProject = vi.fn();
    const rubiksCube = moreProjects[3];

    render(<MoreProjects onOpenProject={onOpenProject} />);

    await user.click(
      screen.getByRole("button", {
        name: en.Work.openProject.replace("{{project}}", rubiksCube.name.en),
      }),
    );

    expect(onOpenProject).toHaveBeenCalledTimes(1);
    expect(onOpenProject).toHaveBeenCalledWith(rubiksCube.id);
  });

  it("renders the Greek section and project copy when Greek is selected", async () => {
    await i18n.changeLanguage("el");
    render(<MoreProjects onOpenProject={vi.fn()} />);

    const region = screen.getByRole("region", { name: el.MoreProjects.title });

    expect(within(region).getByText(el.MoreProjects.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByText(el.MoreProjects.description),
    ).toBeInTheDocument();

    const rows = within(region).getAllByRole("listitem");

    expect(rows).toHaveLength(moreProjects.length);

    moreProjects.forEach((project, index) => {
      const row = rows[index];

      expect(within(row).getByText(project.name.el)).toBeInTheDocument();
      expect(within(row).getByText(project.context.el)).toBeInTheDocument();
      expect(
        within(row).getByRole("button", {
          name: el.Work.openProject.replace("{{project}}", project.name.el),
        }),
      ).toBeInTheDocument();
    });
  });
});
