import { expect, test } from "@playwright/test";

test("home links to both the directory and the package section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 850 });
  for (const locale of ["vi", "en"] as const) {
    await page.goto(`/${locale}/`);
    const directory = page.locator(".studio-directory-link");
    await expect(directory).toHaveAttribute("href", `/${locale}/catalog/`);
    await expect(
      page.getByRole("contentinfo").getByRole("link", {
        name: locale === "vi" ? "Xem gói" : "View packages",
      }),
    ).toHaveAttribute("href", "#packages");
    await directory.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`/${locale}/catalog/$`));
    await page.goBack();
    const packages = page.locator("#packages");
    for (const name of locale === "vi"
      ? ["Gói cá nhân", "Gói doanh nghiệp"]
      : ["Individual package", "Business package"]) {
      await expect(packages.getByRole("heading", { name })).toBeVisible();
    }
    await expect(packages.locator(".packages-note")).toContainText(
      locale === "vi"
        ? "kênh đặt mua chưa công bố"
        : "ordering details are pending",
    );
  }
});

test("both host guides expose the correct invocation and source-build path", async ({
  page,
}) => {
  await page.goto("/en/guides/codex/");
  await expect(
    page.getByText("$codebase-onboarding-c4", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "git clone https://github.com/KhucHieuNghi/agents-skills.git",
      { exact: false },
    ),
  ).toBeVisible();
  await expect(page.locator("#install pre")).toContainText("install-solution");
  await expect(page.locator("#install pre")).toContainText("--target codex");
  await expect(page.locator("#presentation")).toContainText(
    "$problem-presentation",
  );
  await page.goto("/vi/guides/claude-code/");
  await expect(
    page.getByText("/codebase-onboarding-c4", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Claude Code",
  );
  await expect(page.locator("#install pre")).toContainText(
    "--target claude-code",
  );
  await expect(page.locator("#presentation")).toContainText(
    "/problem-presentation",
  );
});

test("landing links each host to a complete installation guide", async ({
  page,
}) => {
  await page.goto("/vi/#install");
  const section = page.locator(".integration-section");
  await expect(section.getByRole("heading", { level: 3 })).toContainText(
    "Cài skill cho Codex và Claude Code",
  );
  await expect(
    section.getByRole("link", { name: /Cài cho Codex/ }),
  ).toHaveAttribute("href", "/vi/guides/codex/");
  await expect(
    section.getByRole("link", { name: /Cài cho Claude Code/ }),
  ).toHaveAttribute("href", "/vi/guides/claude-code/");
  await expect(page.locator("#try-it")).toContainText(
    "Problem Presentation 0.1.0",
  );
});

test("landing has no horizontal page overflow at 320 and 390 pixels", async ({
  page,
}) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/vi/");
    const sizes = await page.evaluate(() => ({
      viewport: innerWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
    await expect(page.locator(".studio-start")).toBeVisible();
  }
});

test("installation commands scroll inside both mobile host guides", async ({
  page,
}) => {
  for (const host of ["codex", "claude-code"]) {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(`/vi/guides/${host}/`);
    const sizes = await page.evaluate(() => ({
      viewport: innerWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
    await expect(page.locator("#install pre")).toBeVisible();
    await expect(page.locator("#presentation pre")).toBeVisible();
  }
});
