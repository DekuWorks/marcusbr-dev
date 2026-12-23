import { describe, expect, it } from "vitest";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

describe("toAbsoluteUrl", () => {
  it("returns absolute URLs unchanged", () => {
    expect(toAbsoluteUrl("https://example.com/path")).toBe(
      "https://example.com/path",
    );
  });

  it("prefixes root-relative paths with the site URL", () => {
    expect(toAbsoluteUrl("/marcus-brown.jpg")).toBe(
      "https://marcusbr.dev/marcus-brown.jpg",
    );
  });

  it("normalizes paths without a leading slash", () => {
    expect(toAbsoluteUrl("resume.pdf")).toBe(
      "https://marcusbr.dev/resume.pdf",
    );
  });
});

describe("structured data helpers", () => {
  it("builds organisation data for DekuWorks LLC", () => {
    expect(buildOrganizationJsonLd().name).toBe("DekuWorks LLC");
  });

  it("builds breadcrumb positions from visible labels", () => {
    const data = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/portfolio/" },
    ]);
    expect(data.itemListElement).toHaveLength(2);
    expect(data.itemListElement[1]?.name).toBe("Portfolio");
  });
});
