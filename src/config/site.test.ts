import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { siteConfig, toPublicUrl } from "./site";

const ORIGINAL_CV_SHA256 =
  "412f0a23e2f9d9ba67e35d0c056844a6c1c2ca3043fecf6577ae9e80b4959cd1";

describe("siteConfig", () => {
  it("holds the approved identity and contact details", () => {
    expect(siteConfig.name).toBe("Konstantinos Platias");
    expect(siteConfig.url).toBe("https://platias318.github.io");
    expect(siteConfig.email).toBe("platiaskostas318@gmail.com");
    expect(siteConfig.phone.display).toBe("+30 698 226 2680");
    expect(siteConfig.phone.href).toBe("tel:+306982262680");
    expect(siteConfig.github).toBe("https://github.com/platias318");
    expect(siteConfig.linkedin).toBe(
      "https://www.linkedin.com/in/konstantinos-platias-310a65252/",
    );
  });

  it("resolves public asset paths against the deployment base", () => {
    expect(toPublicUrl("/cv/Konstantinos-Platias-CV.pdf")).toBe(
      "/cv/Konstantinos-Platias-CV.pdf",
    );
    expect(toPublicUrl("cv/Konstantinos-Platias-CV.pdf")).toBe(
      "/cv/Konstantinos-Platias-CV.pdf",
    );
  });
});

describe("hosted CV PDF", () => {
  const pdfPath = resolve(
    process.cwd(),
    "public",
    siteConfig.cv.path.replace(/^\/+/, ""),
  );

  it("is a non-empty PDF file", () => {
    expect(statSync(pdfPath).size).toBeGreaterThan(100_000);
    expect(readFileSync(pdfPath).subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("is the original CV PDF copied without changes", () => {
    const hash = createHash("sha256")
      .update(readFileSync(pdfPath))
      .digest("hex");

    expect(hash).toBe(ORIGINAL_CV_SHA256);
  });
});
