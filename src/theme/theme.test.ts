import { describe, expect, it } from "vitest";

import { portfolioTheme, SURFACES } from "./theme";

describe("portfolioTheme", () => {
  it("uses the dark ink, amber and cyan palette", () => {
    expect(portfolioTheme.palette.mode).toBe("dark");
    expect(portfolioTheme.palette.background.default).toBe(SURFACES.ink950);
    expect(portfolioTheme.palette.background.paper).toBe(SURFACES.ink900);
    expect(portfolioTheme.palette.primary.main).toBe("#F4B860");
    expect(portfolioTheme.palette.secondary.main).toBe("#7DD3E8");
  });

  it("uses IBM Plex Sans for UI text and JetBrains Mono for technical labels", () => {
    expect(portfolioTheme.typography.fontFamily).toContain("IBM Plex Sans");
    expect(portfolioTheme.typography.overline?.fontFamily).toContain(
      "JetBrains Mono",
    );
  });
});
