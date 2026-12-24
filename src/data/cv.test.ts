import { describe, expect, it } from "vitest";

import type { Localized } from "@/types/i18n.types";

import {
  cvAdditional,
  cvEducation,
  cvExperience,
  cvLanguages,
  cvSkillGroups,
  cvSummary,
} from "./cv";

const expectBilingualText = (value: Localized<string>, label: string) => {
  expect(value.en.trim(), `${label}.en`).not.toBe("");
  expect(value.el.trim(), `${label}.el`).not.toBe("");
};

const expectBilingualList = (
  value: Localized<readonly string[]>,
  label: string,
) => {
  expect(value.en.length, label).toBeGreaterThan(0);
  expect(value.el.length, label).toBe(value.en.length);

  for (const item of [...value.en, ...value.el]) {
    expect(item.trim(), label).not.toBe("");
  }
};

describe("CV data", () => {
  it("summarises the profile in both languages", () => {
    expectBilingualText(cvSummary, "cvSummary");
    expect(cvSummary.en).toContain("TeamViewer");
    expect(cvSummary.en).toContain("Job Trackr");
    expect(cvSummary.el).toContain("TeamViewer");
    expect(cvSummary.el).toContain("Job Trackr");
    expect(cvSummary.el).toContain("web remote connectivity client");
    expect(cvSummary.el).toContain("κάνει deploy");
    expect(cvSummary.el).toContain("αυτόματων ελέγχων αποδοχής λογισμικού");
  });

  it("records the TeamViewer internship with all six highlights", () => {
    expect(cvExperience).toHaveLength(1);

    const [internship] = cvExperience;

    expect(internship.company).toBe("TeamViewer");
    expect(internship.role.en).toBe("Software Engineer Intern");
    expect(internship.role.el).toBe("Software Engineer Intern");
    expectBilingualText(internship.role, "role");
    expectBilingualText(internship.period, "period");
    expect(internship.period.en).toContain("Dec 2024");
    expect(internship.period.en).toContain("Dec 2025");
    expect(internship.period.el).toContain("Δεκ 2024");
    expect(internship.period.el).toContain("Δεκ 2025");
    expect(internship.highlights.en).toHaveLength(6);
    expect(internship.highlights.el).toHaveLength(6);
    expectBilingualList(internship.highlights, "experience highlights");

    const greekHighlights = internship.highlights.el.join(" ");

    expect(internship.highlights.el[0]).toContain(
      "web remote connectivity client",
    );
    expect(internship.highlights.el[2]).toContain(
      "διεπαφών React/TypeScript",
    );
    expect(greekHighlights).toContain("refactoring");
    expect(greekHighlights).toContain("clipboard sharing");
    expect(greekHighlights).toContain("remote session workflows");
    expect(greekHighlights).toContain("remote session");
    expect(greekHighlights).toContain("Migration");
  });

  it("records the AUEB degree, grade and thesis", () => {
    expect(cvEducation).toHaveLength(1);

    const [degree] = cvEducation;

    expect(degree.institution.en).toContain(
      "Athens University of Economics and Business",
    );
    expect(degree.institution.el).toContain("Οικονομικό Πανεπιστήμιο Αθηνών");
    expect(degree.degree.en).toBe("BSc in Computer Science");
    expect(degree.degree.el).toBe("Πτυχίο Πληροφορικής");
    expectBilingualText(degree.degree, "degree");
    expect(degree.period.en).toBe("2020 – 2024");
    expect(degree.period.el).toBe("2020 – 2024");
    expect(degree.grade.en).toContain("8.9/10");
    expect(degree.grade.el).toContain("8.9/10");
    expectBilingualList(degree.details, "education details");
    expect(degree.details.en[0]).toContain("Acceptance Testing");
    expect(degree.details.el[0]).toContain(
      "αυτόματων ελέγχων αποδοχής λογισμικού",
    );
  });

  it("keeps all six CV skill groups bilingual and aligned", () => {
    expect(cvSkillGroups.map((group) => group.id)).toEqual([
      "languages",
      "frontend",
      "backend-data",
      "testing-tools",
      "ai-llm",
      "ways-of-working",
    ]);

    for (const group of cvSkillGroups) {
      expect(group.category.el, group.id).toBe(group.category.en);
      expectBilingualText(group.category, `${group.id}.category`);
      expectBilingualList(group.items, `${group.id}.items`);
    }

    const itemsByGroup = Object.fromEntries(
      cvSkillGroups.map((group) => [group.id, group.items.en]),
    );

    expect(itemsByGroup.languages).toEqual(
      expect.arrayContaining(["JavaScript", "TypeScript", "Java", "C++", "SQL"]),
    );
    expect(itemsByGroup.frontend).toEqual(
      expect.arrayContaining(["React", "Redux Toolkit", "Material UI", "Fluent UI"]),
    );
    expect(itemsByGroup["backend-data"]).toEqual(
      expect.arrayContaining(["Node.js", "Express", "REST APIs", "PostgreSQL", "OAuth 2.0"]),
    );
    expect(itemsByGroup["testing-tools"]).toEqual(
      expect.arrayContaining(["JUnit", "Cucumber", "Git", "Jira", "Vercel", "Postman"]),
    );
    expect(itemsByGroup["ai-llm"].join(" ")).toContain("OpenCode Agent");
    expect(
      cvSkillGroups.find((group) => group.id === "ai-llm")?.items.el,
    ).toContain("Αξιολόγηση LLMs");
    expect(itemsByGroup["ways-of-working"]).toEqual(
      expect.arrayContaining(["Agile/Scrum", "BDD", "Code reviews"]),
    );
  });

  it("records languages and military service in both languages", () => {
    expect(cvLanguages.map((entry) => entry.id)).toEqual(["greek", "english"]);

    for (const language of cvLanguages) {
      expectBilingualText(language.language, `${language.id}.language`);
      expectBilingualText(language.proficiency, `${language.id}.proficiency`);
    }

    expect(cvLanguages[0].proficiency.en).toBe("Native");
    expect(cvLanguages[0].proficiency.el).toBe("Μητρική");
    expect(cvLanguages[1].proficiency.en).toContain("C2");
    expect(cvLanguages[1].proficiency.en).toContain(
      "Michigan Certificate of Proficiency (2018)",
    );

    expect(cvAdditional).toHaveLength(1);

    const [militaryService] = cvAdditional;

    expectBilingualText(militaryService.title, "militaryService.title");
    expectBilingualText(militaryService.description, "militaryService.description");
    expect(militaryService.description.en).toContain("Hellenic Army");
    expect(militaryService.description.en).toContain("Feb 2026");
    expect(militaryService.description.en).toContain("Oct 2026");
    expect(militaryService.description.el).toContain("Ελληνικός Στρατός");
  });
});
