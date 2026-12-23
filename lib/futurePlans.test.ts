import { describe, expect, it } from "vitest";
import { FUTURE_PLANS } from "@/lib/futurePlans";
import { ROADMAP_YEARS } from "@/lib/roadmap";

describe("future plans and roadmap", () => {
  it("keeps NuitNet and StarMap independent of 241Runners Awareness", () => {
    const nuitnet = FUTURE_PLANS.find((plan) => plan.id === "nuitnet");
    const starmap = FUTURE_PLANS.find((plan) => plan.id === "starmap");
    expect(nuitnet?.researchObjective.toLowerCase()).toContain("241runners");
    expect(starmap?.researchObjective.toLowerCase()).toContain("241runners");
    expect(nuitnet?.synopsis.toLowerCase()).not.toContain("241runners");
    expect(starmap?.synopsis.toLowerCase()).not.toContain("241runners");
  });

  it("marks every roadmap year as planned", () => {
    expect(ROADMAP_YEARS).toHaveLength(6);
    expect(ROADMAP_YEARS.every((year) => year.status === "planned")).toBe(true);
  });
});
