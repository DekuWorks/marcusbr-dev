import { describe, expect, it } from "vitest";
import { getSitemapPaths, isRetiredPublicPath } from "@/lib/publicRoutes";
import { RETIRED_PROJECTS } from "@/lib/projects";

describe("public routes", () => {
  it("lists kept public routes and omits retired project URLs", () => {
    const paths = getSitemapPaths();
    expect(paths).toContain("/");
    expect(paths).toContain("/portfolio/");
    expect(paths).toContain("/future-plans/");
    expect(paths).toContain("/innovation/");
    expect(paths).toContain("/command/");
    expect(paths).toContain("/projects/nexgrail/");
    expect(paths).toContain("/projects/241admin/");
    for (const retired of RETIRED_PROJECTS) {
      expect(paths).not.toContain(retired.path);
      expect(isRetiredPublicPath(retired.path)).toBe(true);
    }
  });
});
