import { expect, test } from "@playwright/test";

test("standalone landing switches language and opens briefs with the keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/vi/studio/");

  await expect(page.locator("body")).toHaveClass("studio");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "việc bạn cần làm",
  );
  const samples = page.locator("#briefs summary img");
  await expect(samples).toHaveCount(4);
  for (const sample of await samples.all()) {
    await sample.scrollIntoViewIfNeeded();
    await expect(sample).toHaveAttribute("alt", "");
    await expect
      .poll(() =>
        sample.evaluate((image) => (image as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
  }

  const first = page.locator("#briefs details").first();
  const second = page.locator("#briefs details").nth(1);
  await expect(first).not.toHaveAttribute("open");
  await first.locator("summary").click();
  await expect(first).toHaveAttribute("open", "");
  await second.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(second).toHaveAttribute("open", "");
  await expect(first).not.toHaveAttribute("open");
  await expect(
    second.getByRole("link", { name: "Codex · Codebase Onboarding" }),
  ).toHaveAttribute("href", "/vi/guides/codex/#install");

  await expect(
    second.getByRole("link", { name: "Xem ảnh gốc · Codebase Onboarding" }),
  ).toHaveAttribute("href", "/studio/codebase-preview.webp");
  await page
    .getByRole("link", { name: "Switch to English", exact: true })
    .click();
  await page.waitForURL(/\/en\/studio\/$/, { waitUntil: "load" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Workflows for Codex and Claude Code",
  );

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test("pilot prompt follows the selected host and copies the visible text", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.route("**/en/studio/", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        "content-security-policy": "script-src 'self'",
      },
    });
  });
  await page.goto("/en/studio/");
  const recipe = page.locator(".studio-recipe");
  await expect(recipe.locator("code:visible")).toContainText(
    "$content-search-audit",
  );
  await recipe.getByLabel("Codex", { exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(recipe.getByLabel("Claude Code", { exact: true })).toBeChecked();
  await expect(recipe.locator("code:visible")).toContainText(
    "/content-search-audit",
  );
  await expect(
    recipe.getByRole("link", { name: "Install and run the pilot" }),
  ).toHaveAttribute(
    "href",
    "/en/guides/claude-code/#content-search-audit-pilot",
  );
  await recipe.getByRole("button", { name: "Copy", exact: true }).click();
  await expect(recipe.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    (await recipe.locator("code:visible").innerText()).trim(),
  );
});
