import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { siteConfig, toPublicUrl } from "@/config/site";
import { getProjectById } from "@/data/projects";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import en from "@/locales/en/translation.json";
import type { IProject, ProjectId } from "@/types/project.types";

import { PortfolioPage } from "./PortfolioPage";

const requireProject = (id: ProjectId): IProject => {
  const project = getProjectById(id);

  if (!project) {
    throw new Error(`Missing project: ${id}`);
  }

  return project;
};

const jobTrackr = requireProject("job-trackr");

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

describe("PortfolioPage", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the header, hero, projects, about, cv, contact, main landmark and footer", () => {
    render(<PortfolioPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: en.Hero.headline }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: en.Work.title }),
    ).toHaveAttribute("id", "work");
    expect(
      screen.getByRole("region", { name: en.MoreProjects.title }),
    ).toHaveAttribute("id", "more-projects");
    expect(
      screen.getByRole("region", { name: en.About.title }),
    ).toHaveAttribute("id", "about");
    expect(
      screen.getByRole("region", { name: en.CV.title }),
    ).toHaveAttribute("id", "cv");
    expect(
      screen.getByRole("region", { name: en.Contact.title }),
    ).toHaveAttribute("id", "contact");
    expect(
      screen.getByRole("main", { name: "Portfolio" }),
    ).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("provides a skip link to the main content and a top anchor for the brand", () => {
    const { container } = render(<PortfolioPage />);
    const skipLink = screen.getByRole("link", {
      name: en.Nav.skipToContent,
    });

    expect(skipLink).toHaveAttribute("href", "#main-content");
    expect(container.querySelector("#top")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en.Nav.home })).toHaveAttribute(
      "href",
      "#top",
    );
  });

  it("opens project details from the hero featured projects and closes them", async () => {
    const user = userEvent.setup();

    render(<PortfolioPage />);

    const featured = screen.getByRole("group", {
      name: en.Hero.featuredTitle,
    });

    await user.click(
      within(featured).getByRole("button", {
        name: en.Hero.featuredOpenProject.replace("{{project}}", "Job Trackr"),
      }),
    );

    const dialogName = en.Project.dialogLabel.replace(
      "{{project}}",
      "Job Trackr",
    );
    const dialog = await screen.findByRole("dialog", {
      name: dialogName,
    });

    expect(
      within(dialog).getByText(jobTrackr.text.en.summary),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: en.Project.closeDialog }),
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: dialogName }),
      ).not.toBeInTheDocument();
    });
  });

  it("opens project details from a selected work card", async () => {
    const user = userEvent.setup();
    const thesis = requireProject("llm-bdd-thesis");

    render(<PortfolioPage />);

    const work = screen.getByRole("region", { name: en.Work.title });

    await user.click(
      within(work).getByRole("button", {
        name: en.Work.openProject.replace("{{project}}", thesis.name.en),
      }),
    );

    const dialogName = en.Project.dialogLabel.replace(
      "{{project}}",
      thesis.name.en,
    );
    const dialog = await screen.findByRole("dialog", {
      name: dialogName,
    });

    expect(
      within(dialog).getByText(thesis.text.en.summary),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: dialogName }),
      ).not.toBeInTheDocument();
    });
  });

  it("opens the CV PDF preview from the CV section and closes it with Escape", async () => {
    const user = userEvent.setup();

    render(<PortfolioPage />);

    const cv = screen.getByRole("region", { name: en.CV.title });

    await user.click(
      within(cv).getByRole("button", { name: en.CV.previewPdf }),
    );

    const dialog = await screen.findByRole("dialog", {
      name: en.CV.pdfDialogTitle,
    });

    expect(within(dialog).getByTitle(en.CV.pdfIframeTitle)).toHaveAttribute(
      "src",
      toPublicUrl(siteConfig.cv.path),
    );

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: en.CV.pdfDialogTitle }),
      ).not.toBeInTheDocument();
    });
  });

  it("opens project details from an additional project row", async () => {
    const user = userEvent.setup();
    const adSearcher = requireProject("ad-searcher");

    render(<PortfolioPage />);

    const more = screen.getByRole("region", { name: en.MoreProjects.title });

    await user.click(
      within(more).getByRole("button", {
        name: en.Work.openProject.replace("{{project}}", adSearcher.name.en),
      }),
    );

    const dialogName = en.Project.dialogLabel.replace(
      "{{project}}",
      adSearcher.name.en,
    );
    const dialog = await screen.findByRole("dialog", {
      name: dialogName,
    });

    expect(
      within(dialog).getByText(adSearcher.text.en.summary),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: en.Project.closeDialog }),
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: dialogName }),
      ).not.toBeInTheDocument();
    });
  });
});
