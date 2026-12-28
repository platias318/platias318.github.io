import { describe, expect, it } from "vitest";

import type { IProject, ProjectId } from "@/types/project.types";

import {
  featuredProjects,
  getProjectById,
  moreProjects,
  projects,
} from "./projects";

const allProjects: readonly IProject[] = projects;

const EXPECTED_PROJECT_IDS: readonly ProjectId[] = [
  "job-trackr",
  "llm-bdd-thesis",
  "restaurant-app",
  "dungeon-escape",
  "platform-runner",
  "football-monopoly",
  "ad-searcher",
  "rubiks-cube-solver",
];

const EXPECTED_FEATURED: readonly ProjectId[] = [
  "job-trackr",
  "llm-bdd-thesis",
  "restaurant-app",
  "dungeon-escape",
];

describe("project data", () => {
  it("contains exactly the eight planned projects in display order", () => {
    expect(projects).toHaveLength(8);
    expect(projects.map((project) => project.id)).toEqual(
      EXPECTED_PROJECT_IDS,
    );
  });

  it("splits the projects into four featured and four additional ones", () => {
    expect(featuredProjects.map((project) => project.id)).toEqual(
      EXPECTED_FEATURED,
    );
    expect(moreProjects).toHaveLength(4);
    expect(moreProjects.map((project) => project.id)).toEqual(
      EXPECTED_PROJECT_IDS.slice(4),
    );
  });

  it("looks projects up by id", () => {
    expect(getProjectById("job-trackr")?.links.live).toBe(
      "https://www.jobtrackrproject.work",
    );
    expect(getProjectById("dungeon-escape")?.tier).toBe("featured");
    expect(getProjectById("rubiks-cube-solver")?.tier).toBe("more");
  });

  it("only links to the public platias318 GitHub repositories", () => {
    for (const project of allProjects) {
      expect(project.links.github).toMatch(
        /^https:\/\/github\.com\/platias318\/[A-Za-z0-9._-]+$/,
      );

      if (project.links.live) {
        expect(project.links.live).toMatch(/^https:\/\//);
      }
    }
  });

  it("lists a live demo only for Job Trackr", () => {
    const withLiveDemo = allProjects
      .filter((project) => project.links.live)
      .map((project) => project.id);

    expect(withLiveDemo).toEqual(["job-trackr"]);
  });

  it("provides complete, parallel English and Greek copy", () => {
    for (const project of allProjects) {
      const { en, el } = project.text;

      expect(project.name.en.trim(), project.id).not.toBe("");
      expect(project.name.el.trim(), project.id).not.toBe("");
      expect(project.shortName.en.trim(), project.id).not.toBe("");
      expect(project.shortName.el.trim(), project.id).not.toBe("");
      expect(project.context.en.trim(), project.id).not.toBe("");
      expect(project.context.el.trim(), project.id).not.toBe("");

      expect(en.tagline.trim(), project.id).not.toBe("");
      expect(el.tagline.trim(), project.id).not.toBe("");
      expect(en.summary.trim(), project.id).not.toBe("");
      expect(el.summary.trim(), project.id).not.toBe("");

      expect(en.highlights.length, project.id).toBeGreaterThanOrEqual(3);
      expect(el.highlights.length, project.id).toBe(en.highlights.length);

      for (const highlight of [...en.highlights, ...el.highlights]) {
        expect(highlight.trim(), project.id).not.toBe("");
      }

      expect(project.stack.length, project.id).toBeGreaterThanOrEqual(2);

      for (const technology of project.stack) {
        expect(technology.trim(), project.id).not.toBe("");
      }
    }
  });

  it("uses the chosen English terminology in the Greek copy", () => {
    const jobTrackr = getProjectById("job-trackr");
    const thesis = getProjectById("llm-bdd-thesis");
    const restaurant = getProjectById("restaurant-app");
    const dungeon = getProjectById("dungeon-escape");
    const platformRunner = getProjectById("platform-runner");
    const adSearcher = getProjectById("ad-searcher");
    const rubiks = getProjectById("rubiks-cube-solver");

    expect(jobTrackr?.text.el.tagline).toContain("web εφαρμογή");
    expect(jobTrackr?.text.el.highlights[0]).toContain("deployment");
    expect(jobTrackr?.text.el.highlights[2]).toContain("hosting");

    expect(thesis?.name.el).toBe(
      "LLMs για Αυτοματοποιημένους Ελέγχους Αποδοχής Λογισμικού",
    );
    expect(thesis?.text.el.summary).toContain("πείραμα τεσσάρων φάσεων");
    expect(thesis?.text.el.summary).toContain("ελέγχων αποδοχής");
    expect(thesis?.text.el.highlights.join(" ")).not.toContain("τετραφασ");

    expect(restaurant?.text.el.summary).toContain("e-wallet");
    expect(restaurant?.text.el.summary).toContain("coverage reports");
    expect(restaurant?.text.el.highlights[2]).toContain("coverage reports");

    expect(dungeon?.text.el.tagline).toContain("stages");
    expect(dungeon?.text.el.tagline).toContain("riddles");
    expect(dungeon?.text.el.highlights[2]).toContain("Windows build");

    expect(platformRunner?.context.el).toBe(
      "Μάθημα Computer Graphics · 2-person team · Contributor",
    );
    expect(platformRunner?.text.el.tagline).toContain("enemies");
    expect(platformRunner?.text.el.tagline).toContain("traps");
    expect(platformRunner?.text.el.highlights[3]).toContain("characters");

    expect(adSearcher?.text.el.summary).toContain("vanilla JavaScript");
    expect(adSearcher?.text.el.summary).toContain("requests");
    expect(adSearcher?.text.el.highlights[0]).toContain("interface");
    expect(adSearcher?.text.el.highlights[2]).toContain("Rendering");

    expect(rubiks?.name.el).toBe("Rubik's Cube Solver");
    expect(rubiks?.context.el).toContain("Heuristic search");
    expect(rubiks?.text.el.summary).toContain("states");
    expect(rubiks?.text.el.summary).toContain("moves");
    expect(rubiks?.text.el.summary).toContain("heuristics");
    expect(rubiks?.text.el.highlights[0]).toContain("random scrambling");
    expect(rubiks?.text.el.highlights[2]).toContain("solved sides");
    expect(rubiks?.text.el.highlights[3]).toContain("classes");
  });

  it("credits Platform Runner as a two-person project with my contribution", () => {
    const platformRunner = getProjectById("platform-runner");

    expect(platformRunner?.context.en).toContain("2-person team");
    expect(platformRunner?.context.en).toContain("Contributor");
    expect(platformRunner?.text.en.summary).toContain(
      "I contributed as one of the two team members.",
    );
    expect(platformRunner?.text.el.summary).toContain(
      "Η δική μου συμβολή ήταν ως ένας από τους δύο συντελεστές της ομάδας.",
    );
  });

  it("does not include any project outside the approved lineup", () => {
    const serialised = JSON.stringify({
      projects,
      featuredProjects,
      moreProjects,
    }).toLowerCase();

    expect(serialised).not.toContain("galla");
  });
});
