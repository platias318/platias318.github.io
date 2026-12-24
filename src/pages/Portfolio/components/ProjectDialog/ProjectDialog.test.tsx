import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getProjectById } from "@/data/projects";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";
import type { IProject, ProjectId } from "@/types/project.types";

import { ProjectDialog } from "./ProjectDialog";

const requireProject = (id: ProjectId): IProject => {
  const project = getProjectById(id);

  if (!project) {
    throw new Error(`Missing project: ${id}`);
  }

  return project;
};

const jobTrackr = requireProject("job-trackr");
const thesis = requireProject("llm-bdd-thesis");

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("ProjectDialog", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the full project details and links, and closes on request", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(<ProjectDialog project={jobTrackr} onClose={onClose} />);

    const dialog = screen.getByRole("dialog", {
      name: en.Project.dialogLabel.replace("{{project}}", jobTrackr.name.en),
    });

    expect(
      within(dialog).getByRole("heading", {
        level: 2,
        name: jobTrackr.name.en,
      }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(jobTrackr.context.en),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(jobTrackr.text.en.tagline),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(jobTrackr.text.en.summary),
    ).toBeInTheDocument();

    for (const technology of jobTrackr.stack) {
      expect(within(dialog).getByText(technology)).toBeInTheDocument();
    }

    for (const highlight of jobTrackr.text.en.highlights) {
      expect(within(dialog).getByText(highlight)).toBeInTheDocument();
    }

    const githubLink = within(dialog).getByRole("link", {
      name: en.Project.openGithub.replace("{{project}}", jobTrackr.name.en),
    });

    expect(githubLink).toHaveAttribute("href", jobTrackr.links.github);
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

    const liveLink = within(dialog).getByRole("link", {
      name: en.Project.openLiveDemo.replace("{{project}}", jobTrackr.name.en),
    });

    expect(liveLink).toHaveAttribute("href", jobTrackr.links.live);
    expect(liveLink).toHaveAttribute("target", "_blank");
    expect(liveLink).toHaveAttribute("rel", "noopener noreferrer");

    await user.click(
      within(dialog).getByRole("button", { name: en.Project.closeDialog }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("omits the live demo link for projects without one", () => {
    render(<ProjectDialog project={thesis} onClose={vi.fn()} />);

    const dialog = screen.getByRole("dialog", {
      name: en.Project.dialogLabel.replace("{{project}}", thesis.name.en),
    });

    expect(
      within(dialog).getByRole("link", {
        name: en.Project.openGithub.replace("{{project}}", thesis.name.en),
      }),
    ).toHaveAttribute("href", thesis.links.github);
    expect(
      within(dialog).queryByRole("link", {
        name: en.Project.openLiveDemo.replace("{{project}}", thesis.name.en),
      }),
    ).not.toBeInTheDocument();
  });

  it("renders the Greek project details when Greek is selected", async () => {
    await i18n.changeLanguage("el");

    render(<ProjectDialog project={thesis} onClose={vi.fn()} />);

    const dialog = screen.getByRole("dialog", {
      name: el.Project.dialogLabel.replace("{{project}}", thesis.name.el),
    });

    expect(
      within(dialog).getByRole("heading", {
        level: 2,
        name: thesis.name.el,
      }),
    ).toBeInTheDocument();
    expect(within(dialog).getByText(el.Project.stackLabel)).toBeInTheDocument();
    expect(
      within(dialog).getByText(el.Project.highlightsLabel),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(thesis.text.el.summary),
    ).toBeInTheDocument();

    for (const highlight of thesis.text.el.highlights) {
      expect(within(dialog).getByText(highlight)).toBeInTheDocument();
    }

    expect(
      within(dialog).getByRole("link", {
        name: el.Project.openGithub.replace("{{project}}", thesis.name.el),
      }),
    ).toHaveTextContent(el.Project.viewOnGithub);
    expect(
      within(dialog).getByRole("button", { name: el.Project.closeDialog }),
    ).toBeInTheDocument();
  });

  it("stays closed when no project is selected", () => {
    render(<ProjectDialog project={null} onClose={vi.fn()} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
