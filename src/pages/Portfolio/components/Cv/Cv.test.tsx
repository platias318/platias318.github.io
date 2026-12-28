import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { siteConfig, toPublicUrl } from "@/config/site";
import {
  cvAdditional,
  cvEducation,
  cvExperience,
  cvLanguages,
  cvSkillGroups,
  cvSummary,
} from "@/data/cv";
import i18n, { LANGUAGE_STORAGE_KEY } from "@/i18n";
import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

import { Cv } from "./Cv";

const resetLanguage = async () => {
  await i18n.changeLanguage("en");
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
};

const cvHref = toPublicUrl(siteConfig.cv.path);

describe("Cv", () => {
  beforeEach(resetLanguage);
  afterEach(resetLanguage);

  it("renders the header, PDF actions and the overview tab by default", () => {
    render(<Cv />);

    const region = screen.getByRole("region", { name: en.CV.title });

    expect(region).toHaveAttribute("id", "cv");
    expect(within(region).getByText(en.CV.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: en.CV.title,
      }),
    ).toBeInTheDocument();
    expect(within(region).getByText(en.CV.description)).toBeInTheDocument();

    const previewButton = within(region).getByRole("button", {
      name: en.CV.previewPdf,
    });

    expect(previewButton).toHaveAttribute("type", "button");

    const downloadLink = within(region).getByRole("link", {
      name: en.CV.downloadPdf,
    });

    expect(downloadLink).toHaveAttribute("href", cvHref);
    expect(downloadLink).toHaveAttribute(
      "download",
      siteConfig.cv.downloadFileName,
    );

    const openLink = within(region).getByRole("link", {
      name: en.CV.openInNewTab,
    });

    expect(openLink).toHaveAttribute("href", cvHref);
    expect(openLink).toHaveAttribute("target", "_blank");
    expect(openLink).toHaveAttribute("rel", "noopener noreferrer");

    const tablist = within(region).getByRole("tablist", {
      name: en.CV.tabsLabel,
    });
    const tabs = within(tablist).getAllByRole("tab");

    expect(tabs.map((tab) => tab.textContent)).toEqual([
      en.CV.tabs.overview,
      en.CV.tabs.experience,
      en.CV.tabs.education,
      en.CV.tabs.skills,
      en.CV.tabs.additional,
    ]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[0]).toHaveAttribute("id", "cv-tab-overview");
    expect(tabs[0]).toHaveAttribute("aria-controls", "cv-panel-overview");

    const panel = within(region).getByRole("tabpanel", {
      name: en.CV.tabs.overview,
    });

    expect(panel).toHaveAttribute("id", "cv-panel-overview");
    expect(
      within(panel).getByRole("heading", {
        level: 3,
        name: en.CV.overviewTitle,
      }),
    ).toBeInTheDocument();
    expect(within(panel).getByText(cvSummary.en)).toBeInTheDocument();
    expect(
      within(panel).getByRole("heading", {
        level: 4,
        name: en.CV.profileHighlightsLabel,
      }),
    ).toBeInTheDocument();

    const facts = [
      [en.CV.profileExperienceLabel, en.CV.profileExperienceValue],
      [en.CV.profileEducationLabel, en.CV.profileEducationValue],
      [en.CV.profileFocusLabel, en.CV.profileFocusValue],
      [en.CV.profileLocationLabel, en.CV.profileLocationValue],
    ];

    for (const [label, value] of facts) {
      expect(within(panel).getByText(label)).toBeInTheDocument();
      expect(within(panel).getByText(value)).toBeInTheDocument();
    }
  });

  it("opens the PDF preview dialog from the header and closes it again", async () => {
    const user = userEvent.setup();

    render(<Cv />);

    const region = screen.getByRole("region", { name: en.CV.title });
    const previewButton = within(region).getByRole("button", {
      name: en.CV.previewPdf,
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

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
    ).toHaveAttribute("href", cvHref);
    expect(
      within(dialog).getByRole("link", { name: en.CV.openInNewTab }),
    ).toHaveAttribute("href", cvHref);

    await user.click(
      within(dialog).getByRole("button", { name: en.CV.closePreview }),
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: en.CV.pdfDialogTitle }),
      ).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(previewButton).toHaveFocus();
    });

    await user.click(previewButton);

    expect(
      await screen.findByRole("dialog", { name: en.CV.pdfDialogTitle }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: en.CV.pdfDialogTitle }),
      ).not.toBeInTheDocument();
    });
  });

  it("switches between the experience, education, skills and additional tabs", async () => {
    const user = userEvent.setup();

    render(<Cv />);

    await user.click(screen.getByRole("tab", { name: en.CV.tabs.experience }));

    const experiencePanel = screen.getByRole("tabpanel", {
      name: en.CV.tabs.experience,
    });

    expect(
      screen.getByRole("tab", { name: en.CV.tabs.experience }),
    ).toHaveAttribute("aria-selected", "true");
    expect(experiencePanel).toHaveAttribute("id", "cv-panel-experience");
    expect(
      within(experiencePanel).getByRole("heading", {
        level: 3,
        name: en.CV.experienceTitle,
      }),
    ).toBeInTheDocument();

    const [experience] = cvExperience;

    expect(
      within(experiencePanel).getByRole("heading", {
        level: 4,
        name: experience.company,
      }),
    ).toBeInTheDocument();
    expect(
      within(experiencePanel).getByText(experience.role.en),
    ).toBeInTheDocument();
    expect(
      within(experiencePanel).getByText(experience.period.en),
    ).toBeInTheDocument();

    const experienceHighlights = within(experiencePanel).getAllByRole(
      "listitem",
    );

    expect(experienceHighlights.map((item) => item.textContent)).toEqual(
      experience.highlights.en,
    );

    await user.click(screen.getByRole("tab", { name: en.CV.tabs.education }));

    const educationPanel = screen.getByRole("tabpanel", {
      name: en.CV.tabs.education,
    });

    expect(
      within(educationPanel).getByRole("heading", {
        level: 3,
        name: en.CV.educationTitle,
      }),
    ).toBeInTheDocument();

    const [education] = cvEducation;

    expect(
      within(educationPanel).getByRole("heading", {
        level: 4,
        name: education.institution.en,
      }),
    ).toBeInTheDocument();
    expect(
      within(educationPanel).getByText(education.degree.en),
    ).toBeInTheDocument();
    expect(
      within(educationPanel).getByText(education.period.en),
    ).toBeInTheDocument();
    expect(
      within(educationPanel).getByText(education.grade.en),
    ).toBeInTheDocument();

    for (const detail of education.details.en) {
      expect(within(educationPanel).getByText(detail)).toBeInTheDocument();
    }

    await user.click(screen.getByRole("tab", { name: en.CV.tabs.skills }));

    const skillsPanel = screen.getByRole("tabpanel", {
      name: en.CV.tabs.skills,
    });

    expect(
      within(skillsPanel).getByRole("heading", {
        level: 3,
        name: en.CV.skillsTitle,
      }),
    ).toBeInTheDocument();

    const skillHeadings = within(skillsPanel).getAllByRole("heading", {
      level: 4,
    });

    expect(skillHeadings.map((heading) => heading.textContent)).toEqual(
      cvSkillGroups.map((group) => group.category.en),
    );

    for (const group of cvSkillGroups) {
      for (const item of group.items.en) {
        expect(within(skillsPanel).getByText(item)).toBeInTheDocument();
      }
    }

    await user.click(screen.getByRole("tab", { name: en.CV.tabs.additional }));

    const additionalPanel = screen.getByRole("tabpanel", {
      name: en.CV.tabs.additional,
    });

    expect(
      within(additionalPanel).getByRole("heading", {
        level: 3,
        name: en.CV.additionalTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(additionalPanel).getByRole("heading", {
        level: 4,
        name: en.CV.languagesLabel,
      }),
    ).toBeInTheDocument();
    expect(
      within(additionalPanel).getByRole("heading", {
        level: 4,
        name: en.CV.militaryLabel,
      }),
    ).toBeInTheDocument();

    for (const language of cvLanguages) {
      expect(
        within(additionalPanel).getByText(language.language.en),
      ).toBeInTheDocument();
      expect(
        within(additionalPanel).getByText(language.proficiency.en),
      ).toBeInTheDocument();
    }

    for (const entry of cvAdditional) {
      expect(
        within(additionalPanel).getByText(entry.description.en),
      ).toBeInTheDocument();
    }
  });

  it("renders the Greek CV copy, tabs and panels when Greek is selected", async () => {
    const user = userEvent.setup();

    await i18n.changeLanguage("el");
    render(<Cv />);

    const region = screen.getByRole("region", { name: el.CV.title });

    expect(within(region).getByText(el.CV.eyebrow)).toBeInTheDocument();
    expect(
      within(region).getByRole("heading", { level: 2, name: el.CV.title }),
    ).toBeInTheDocument();
    expect(within(region).getByText(el.CV.description)).toBeInTheDocument();
    expect(
      within(region).getByRole("button", { name: el.CV.previewPdf }),
    ).toBeInTheDocument();
    expect(
      within(region).getByRole("link", { name: el.CV.downloadPdf }),
    ).toHaveAttribute("href", cvHref);
    expect(
      within(region).getByRole("link", { name: el.CV.openInNewTab }),
    ).toHaveAttribute("href", cvHref);

    const tabs = within(region).getAllByRole("tab");

    expect(tabs.map((tab) => tab.textContent)).toEqual([
      el.CV.tabs.overview,
      el.CV.tabs.experience,
      el.CV.tabs.education,
      el.CV.tabs.skills,
      el.CV.tabs.additional,
    ]);

    const overviewPanel = within(region).getByRole("tabpanel", {
      name: el.CV.tabs.overview,
    });

    expect(
      within(overviewPanel).getByRole("heading", {
        level: 3,
        name: el.CV.overviewTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(overviewPanel).getByText(cvSummary.el),
    ).toBeInTheDocument();
    expect(
      within(overviewPanel).getByText(el.CV.profileEducationValue),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: el.CV.tabs.experience }));

    const experiencePanel = screen.getByRole("tabpanel", {
      name: el.CV.tabs.experience,
    });

    expect(
      within(experiencePanel).getByRole("heading", {
        level: 3,
        name: el.CV.experienceTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(experiencePanel).getByText("Δεκ 2024 – Δεκ 2025"),
    ).toBeInTheDocument();

    for (const highlight of cvExperience[0].highlights.el) {
      expect(
        within(experiencePanel).getByText(highlight),
      ).toBeInTheDocument();
    }

    await user.click(screen.getByRole("tab", { name: el.CV.tabs.education }));

    const educationPanel = screen.getByRole("tabpanel", {
      name: el.CV.tabs.education,
    });

    expect(
      within(educationPanel).getByText("Πτυχίο Πληροφορικής"),
    ).toBeInTheDocument();
    expect(
      within(educationPanel).getByText("8.9/10 (Άριστα)"),
    ).toBeInTheDocument();
    expect(
      within(educationPanel).getByText(cvEducation[0].details.el[0]),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: el.CV.tabs.skills }));

    const skillsPanel = screen.getByRole("tabpanel", {
      name: el.CV.tabs.skills,
    });

    expect(
      within(skillsPanel).getByRole("heading", {
        level: 3,
        name: el.CV.skillsTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(skillsPanel).getByText("Αξιολόγηση LLMs"),
    ).toBeInTheDocument();
    expect(
      within(skillsPanel).getByText("AI-assisted development"),
    ).toBeInTheDocument();
    expect(
      within(skillsPanel).getByText(
        "Prompt engineering (OpenCode Agent – Claude Code Docs)",
      ),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: el.CV.tabs.additional }));

    const additionalPanel = screen.getByRole("tabpanel", {
      name: el.CV.tabs.additional,
    });

    expect(
      within(additionalPanel).getByRole("heading", {
        level: 3,
        name: el.CV.additionalTitle,
      }),
    ).toBeInTheDocument();
    expect(
      within(additionalPanel).getByText("Ελληνικά"),
    ).toBeInTheDocument();
    expect(
      within(additionalPanel).getByText("Μητρική"),
    ).toBeInTheDocument();
    expect(
      within(additionalPanel).getByText(cvAdditional[0].description.el),
    ).toBeInTheDocument();
  });
});
