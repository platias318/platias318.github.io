import { describe, expect, it } from "vitest";

import el from "@/locales/el/translation.json";
import en from "@/locales/en/translation.json";

type FlatLeaves = Record<string, readonly string[]>;

const flatten = (node: unknown, prefix = ""): FlatLeaves => {
  if (typeof node === "string") {
    return { [prefix]: [node] };
  }

  if (Array.isArray(node)) {
    return { [prefix]: node.map(String) };
  }

  return Object.entries(node as Record<string, unknown>).reduce<FlatLeaves>(
    (leaves, [key, child]) => {
      const path = prefix ? `${prefix}.${key}` : key;

      return { ...leaves, ...flatten(child, path) };
    },
    {},
  );
};

const placeholders = (value: string) =>
  [...value.matchAll(/\{\{(\w+)\}\}/g)].map((match) => match[1]).sort();

describe("locale files", () => {
  const enLeaves = flatten(en);
  const elLeaves = flatten(el);

  it("define the same translation keys in English and Greek", () => {
    expect(Object.keys(elLeaves).sort()).toEqual(Object.keys(enLeaves).sort());
  });

  it("contain only non-empty copy", () => {
    for (const [locale, leaves] of [
      ["en", enLeaves],
      ["el", elLeaves],
    ] as const) {
      for (const [key, values] of Object.entries(leaves)) {
        expect(values.length, `${locale}:${key}`).toBeGreaterThan(0);

        for (const value of values) {
          expect(value.trim(), `${locale}:${key}`).not.toBe("");
        }
      }
    }
  });

  it("use the same interpolation placeholders in both languages", () => {
    for (const key of Object.keys(enLeaves)) {
      const enVariables = enLeaves[key].flatMap(placeholders);
      const elVariables = elLeaves[key].flatMap(placeholders);

      expect(elVariables, key).toEqual(enVariables);
    }
  });
});

describe("Greek UI copy", () => {
  it("keeps the chosen English terminology in the hero and about copy", () => {
    expect(el.Hero.headline).toBe(
      "Χτίζω full-stack εφαρμογές από το interface μέχρι το data layer.",
    );
    expect(el.Hero.intro).toContain("web remote connectivity");
    expect(el.Hero.intro).toContain("C++/WebAssembly backend");
    expect(el.Hero.intro).not.toContain("backend logic");

    expect(el.About.title).toBe("Από τις απαιτήσεις στο release.");
    expect(el.About.paragraphs[1]).toContain("interfaces");
    expect(el.About.paragraphs[1]).toContain("tested behaviour");
    expect(el.About.paragraphs[1]).toContain("users");
    expect(el.About.paragraphs[2]).toContain("products");
    expect(el.About.paragraphs[2]).toContain("research");
    expect(el.About.paragraphs[2]).toContain("AI-assisted development");
    expect(el.About.paragraphs[2]).toContain("workflow");
  });

  it("keeps the chosen Greek labels in Work, Project and CV", () => {
    expect(el.Work.title).toBe("Προβεβλημένα έργα");
    expect(el.Work.featuredBadge).toBe("Προβεβλημένο");
    expect(el.About.stackTitle).toBe("Τεχνολογίες & εργαλεία");
    expect(el.Project.highlightsLabel).toBe("Κύρια σημεία");
    expect(el.CV.eyebrow).toBe("Βιογραφικό σημείωμα");
    expect(el.CV.tabs).toEqual({
      overview: "Επισκόπηση",
      experience: "Εμπειρία",
      education: "Εκπαίδευση",
      skills: "Δεξιότητες",
      additional: "Πρόσθετα",
    });
  });

  it("uses the chosen English terms in the PDF and contact copy", () => {
    expect(el.CV.pdfUnsupported).toContain("browser");
    expect(el.CV.pdfUnsupported).toContain("inline");
    expect(el.Contact.title).toBe("Ας μιλήσουμε για software.");
    expect(el.Contact.description).toContain("engineering roles");
  });
});
