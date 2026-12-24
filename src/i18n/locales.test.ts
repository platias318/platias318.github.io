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
