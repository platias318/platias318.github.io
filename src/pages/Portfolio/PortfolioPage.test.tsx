import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { siteConfig, toPublicUrl } from "@/config/site";
import {
  cvEducation,
  cvExperience,
  cvLanguages,
  cvSkillGroups,
  cvSummary,
} from "@/data/cv";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";
import { requireProject, resetLanguage } from "@/test/helpers";

import { PortfolioPage } from "./PortfolioPage";

const jobTrackr = requireProject("job-trackr");
const cvHref = toPublicUrl(siteConfig.cv.path);

describe("PortfolioPage", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the header, hero, projects, about, cv, contact, main landmark and footer", () => {
    render(<PortfolioPage />);

    const header = screen.getByRole("banner");

    expect(header).toBeInTheDocument();
    expect(
      within(header).getByRole("link", {
        name: en.Nav.downloadCv,
        hidden: true,
      }),
    ).toHaveAttribute("href", cvHref);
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

  it("opens the mobile navigation and closes it after choosing a link", async () => {
    const user = userEvent.setup();

    render(<PortfolioPage />);

    const menuButton = screen.getByRole("button", { name: en.Nav.openMenu });

    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);

    const dialog = await screen.findByRole("dialog", { name: en.Nav.label });

    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    const navigation = within(dialog).getByRole("navigation", {
      name: en.Nav.label,
    });
    const links = within(navigation).getAllByRole("link");

    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "#work",
      "#about",
      "#cv",
      "#contact",
    ]);

    const drawerDownload = within(dialog).getByRole("link", {
      name: en.Nav.downloadCv,
    });

    expect(drawerDownload).toHaveAttribute("href", cvHref);
    expect(drawerDownload).toHaveAttribute(
      "download",
      siteConfig.cv.downloadFileName,
    );

    await user.click(within(dialog).getByRole("link", { name: en.Nav.about }));

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: en.Nav.label }),
      ).not.toBeInTheDocument();
    });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("switches the page language to Greek and persists the choice", async () => {
    const user = userEvent.setup();

    render(<PortfolioPage />);

    await user.click(
      screen.getByRole("button", { name: en.Nav.switchToGreek }),
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: el.Nav.switchToEnglish }),
      ).toHaveTextContent("ΕΛ");
    });

    expect(i18n.resolvedLanguage).toBe("el");
    expect(document.documentElement.lang).toBe("el");
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("el");
    expect(
      screen.getByRole("heading", { level: 1, name: el.Hero.headline }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: el.Work.title }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: el.Nav.switchToEnglish }),
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: en.Nav.switchToGreek }),
      ).toHaveTextContent("EN");
    });
    expect(i18n.resolvedLanguage).toBe("en");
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

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: dialogName }),
      ).not.toBeInTheDocument();
    });
  });

  it("switches between the CV tabs", async () => {
    const user = userEvent.setup();

    render(<PortfolioPage />);

    const cv = screen.getByRole("region", { name: en.CV.title });

    expect(within(cv).getByText(cvSummary.en)).toBeInTheDocument();

    await user.click(
      within(cv).getByRole("tab", { name: en.CV.tabs.experience }),
    );

    const experiencePanel = within(cv).getByRole("tabpanel", {
      name: en.CV.tabs.experience,
    });

    expect(
      within(experiencePanel).getByRole("heading", {
        level: 3,
        name: en.CV.experienceTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(experiencePanel).getByText(cvExperience[0].company),
    ).toBeInTheDocument();

    await user.click(
      within(cv).getByRole("tab", { name: en.CV.tabs.education }),
    );

    const educationPanel = within(cv).getByRole("tabpanel", {
      name: en.CV.tabs.education,
    });

    expect(
      within(educationPanel).getByText(cvEducation[0].degree.en),
    ).toBeInTheDocument();

    await user.click(
      within(cv).getByRole("tab", { name: en.CV.tabs.skills }),
    );

    const skillsPanel = within(cv).getByRole("tabpanel", {
      name: en.CV.tabs.skills,
    });

    expect(
      within(skillsPanel)
        .getAllByRole("heading", { level: 4 })
        .map((heading) => heading.textContent),
    ).toEqual(cvSkillGroups.map((group) => group.category.en));

    await user.click(
      within(cv).getByRole("tab", { name: en.CV.tabs.additional }),
    );

    const additionalPanel = within(cv).getByRole("tabpanel", {
      name: en.CV.tabs.additional,
    });

    expect(
      within(additionalPanel).getByText(cvLanguages[0].language.en),
    ).toBeInTheDocument();
  });

  it("opens the CV PDF preview from the CV section and closes it with Escape", async () => {
    const user = userEvent.setup();

    render(<PortfolioPage />);

    const cv = screen.getByRole("region", { name: en.CV.title });
    const previewButton = within(cv).getByRole("button", {
      name: en.CV.previewPdf,
    });

    await user.click(previewButton);

    const dialog = await screen.findByRole("dialog", {
      name: en.CV.pdfDialogTitle,
    });

    expect(within(dialog).getByTitle(en.CV.pdfIframeTitle)).toHaveAttribute(
      "src",
      cvHref,
    );
    expect(
      within(dialog).getByRole("link", { name: en.CV.downloadPdf }),
    ).toHaveAttribute("download", siteConfig.cv.downloadFileName);
    expect(
      within(dialog).getByRole("link", { name: en.CV.downloadPdf }),
    ).toHaveAttribute("href", cvHref);

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: en.CV.pdfDialogTitle }),
      ).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(previewButton).toHaveFocus();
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
