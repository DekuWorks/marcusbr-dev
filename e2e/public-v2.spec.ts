import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("homepage shows V2 hero, verified metrics, and omits retired projects", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Engineering the Future." })).toBeVisible();
  await expect(page.locator("#metrics").getByText("Public projects")).toBeVisible();
  await expect(page.locator("#metrics").getByText("10", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "241 Admin" })).toHaveCount(0);
  await expect(page.getByText("Pull Syndicate")).toHaveCount(0);
  await expect(page.getByText("The Legend of Waya")).toHaveCount(0);
});

test("portfolio includes 241 Admin and filters public safety", async ({ page }) => {
  await page.goto("/portfolio/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "241 Admin" })).toBeVisible();
  const category = page.getByLabel("Category");
  await expect(category).toBeEnabled();
  await category.selectOption("public-safety");
  await category.dispatchEvent("input");
  await category.dispatchEvent("change");
  await expect(page.getByRole("heading", { name: "NexGrail" })).toHaveCount(0);
  await expect(page.getByText("2 public projects")).toBeVisible();
  await expect(page.getByRole("heading", { name: "241 Admin" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "241 Runners Awareness" })).toBeVisible();
});

test("retired project URLs render a retirement page", async ({ page }) => {
  const response = await page.goto("/projects/pull-syndicate/", {
    waitUntil: "domcontentloaded",
  });
  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole("heading", { name: "Pull Syndicate" })).toBeVisible();
  await expect(page.getByText("no longer listed")).toBeVisible();
});

test("command centre is a public gate with no private dashboard", async ({ page }) => {
  await page.goto("/command/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Command Center" })).toBeVisible();
  await expect(page.getByText("does not load operational records")).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in" })).toBeEnabled();
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("status")).toBeVisible();
  await expect(page.getByRole("status")).toContainText("not available on this public static site");
});

test("homepage has no serious axe violations", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const results = await new AxeBuilder({ page })
    .disableRules(["color-contrast"])
    .analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
});
