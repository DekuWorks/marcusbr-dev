import { describe, expect, it } from "vitest";
import {
  FEATURED_PROJECTS,
  KEPT_PROJECT_IDS,
  RETIRED_PROJECTS,
  getFeaturedProjects,
  getPortfolioProjects,
  getProjectById,
} from "@/lib/projects";

describe("public project registry", () => {
  it("keeps the approved public projects", () => {
    expect(FEATURED_PROJECTS.map((project) => project.id).sort()).toEqual(
      [...KEPT_PROJECT_IDS].sort(),
    );
    expect(getPortfolioProjects()).toHaveLength(10);
  });

  it("removes retired projects from public registries", () => {
    for (const retired of RETIRED_PROJECTS) {
      expect(getProjectById(retired.id)).toBeUndefined();
      expect(getFeaturedProjects().some((project) => project.id === retired.id)).toBe(
        false,
      );
    }
  });

  it("does not relate kept projects to retired IDs", () => {
    for (const project of FEATURED_PROJECTS) {
      for (const relatedId of project.relatedProjectIds ?? []) {
        expect(getProjectById(relatedId)).toBeDefined();
      }
    }
  });
});
