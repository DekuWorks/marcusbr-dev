import { describe, expect, it } from "vitest";
import { getVerifiedMetrics } from "@/lib/metrics";
import { getPortfolioProjects } from "@/lib/projects";

describe("verified metrics", () => {
  it("counts public projects from the cleaned registry", () => {
    const metrics = getVerifiedMetrics();
    const projects = metrics.find((metric) => metric.id === "projects");
    expect(projects?.value).toBe(String(getPortfolioProjects().length));
    expect(projects?.value).toBe("10");
    expect(metrics.some((metric) => metric.value === "11")).toBe(false);
  });
});
