import { describe, expect, it } from "vitest";
import { getPortfolioProjects } from "@/lib/projects";
import { queryPortfolio } from "@/lib/portfolioQuery";

describe("queryPortfolio", () => {
  const projects = getPortfolioProjects();

  it("filters by search text", () => {
    const results = queryPortfolio(projects, { search: "nexgrail" });
    expect(results.map((project) => project.id)).toEqual(["nexgrail"]);
  });

  it("filters by public safety category", () => {
    const results = queryPortfolio(projects, { category: "public-safety" });
    expect(results.map((project) => project.id).sort()).toEqual([
      "241admin",
      "241runners",
    ]);
  });

  it("sorts alphabetically by default", () => {
    const results = queryPortfolio(projects);
    const names = results.map((project) => project.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
