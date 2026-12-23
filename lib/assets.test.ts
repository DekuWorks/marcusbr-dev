import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ASSET_REGISTRY } from "@/lib/assets";
import { KEPT_PROJECT_IDS } from "@/lib/projects";

describe("asset registry", () => {
  it("includes every kept project icon", () => {
    for (const id of KEPT_PROJECT_IDS) {
      expect(ASSET_REGISTRY.some((asset) => asset.entityId === id)).toBe(true);
    }
  });

  it("points verified local assets at files that exist", () => {
    for (const asset of ASSET_REGISTRY) {
      if (asset.verificationStatus !== "verified-local") continue;
      const filePath = path.join(
        process.cwd(),
        "public",
        asset.localPath.replace(/^\//, ""),
      );
      expect(existsSync(filePath), asset.localPath).toBe(true);
    }
  });

  it("keeps required metadata fields populated", () => {
    for (const asset of ASSET_REGISTRY) {
      expect(asset.entityId).toBeTruthy();
      expect(asset.entityName).toBeTruthy();
      expect(asset.localPath.startsWith("/")).toBe(true);
      expect(asset.width).toBeGreaterThan(0);
      expect(asset.height).toBeGreaterThan(0);
      expect(asset.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
