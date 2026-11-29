import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { routePair, seoLinks } from "../src/lib/routes.js";

const siteRoot = fileURLToPath(new URL("../", import.meta.url));
const productionOrigin = "https://nkskills.getgroove.me";

function build(mode: "preview" | "production") {
  execFileSync("npm", ["run", "build"], {
    cwd: siteRoot,
    stdio: "pipe",
    env: {
      ...process.env,
      SITE_MODE: mode,
      SITE_ORIGIN: mode === "production" ? productionOrigin : "",
    },
  });
}

function page(path: string): string {
  return readFileSync(
    new URL(`../dist${path}index.html`, import.meta.url),
    "utf8",
  );
}

describe("paired locale routes", () => {
  it("maps every planned page to its equivalent locale path", () => {
    expect(routePair("home")).toEqual({ en: "/en/", vi: "/vi/" });
    expect(routePair("catalog")).toEqual({
      en: "/en/catalog/",
      vi: "/vi/catalog/",
    });
    expect(routePair("solution")).toEqual({
      en: "/en/solutions/codebase-onboarding/",
      vi: "/vi/solutions/codebase-onboarding/",
    });
    expect(routePair("codex-guide").vi).toBe("/vi/guides/codex/");
    expect(routePair("claude-guide").en).toBe("/en/guides/claude-code/");
  });

  it("requires a real HTTPS origin for production search links", () => {
    expect(() => seoLinks("home", "en", "production", "")).toThrow(
      /SITE_ORIGIN/,
    );
    expect(() =>
      seoLinks("home", "en", "production", "http://example.com"),
    ).toThrow(/HTTPS/);
    expect(seoLinks("home", "en", "preview", "")).toBeNull();
  });

  it("emits canonical and reciprocal alternates for a production page", () => {
    expect(seoLinks("solution", "vi", "production", productionOrigin)).toEqual({
      canonical: `${productionOrigin}/vi/solutions/codebase-onboarding/`,
      alternates: {
        en: `${productionOrigin}/en/solutions/codebase-onboarding/`,
        vi: `${productionOrigin}/vi/solutions/codebase-onboarding/`,
        "x-default": `${productionOrigin}/en/solutions/codebase-onboarding/`,
      },
    });
  });
});

describe("built bilingual search surface", () => {
  it("keeps preview HTML unindexed and without a sitemap or canonical", () => {
    build("preview");
    const english = page("/en/");
    const vietnamese = page("/vi/");

    expect(english).toContain('name="robots" content="noindex, nofollow"');
    expect(vietnamese).toContain('name="robots" content="noindex, nofollow"');
    expect(english).not.toContain('rel="canonical"');
    expect(vietnamese).not.toContain('rel="canonical"');
    expect(() =>
      readFileSync(new URL("../dist/sitemap.xml", import.meta.url)),
    ).toThrow();
    expect(vietnamese).toContain("Chọn skill theo việc bạn cần làm.");
  });

  it("emits indexable production URLs for each locale and page", () => {
    build("production");
    for (const kind of [
      "home",
      "catalog",
      "solution",
      "codex-guide",
      "claude-guide",
    ] as const) {
      const paths = routePair(kind);
      for (const locale of ["en", "vi"] as const) {
        const html = page(paths[locale]);
        expect(html).toContain(`href="${productionOrigin}${paths[locale]}"`);
        expect(html).toContain(`hreflang="${locale}"`);
        expect(html).not.toContain('name="robots" content="noindex');
        expect(html).not.toMatch(/<style(?:\s|>)/i);
      }
    }
    for (const locale of ["en", "vi"] as const) {
      for (const host of ["codex", "claude-code"] as const) {
        const guide = page(`/${locale}/guides/${host}/`);
        const ownPath =
          host === "codex" ? ".agents/skills/" : ".claude/skills/";
        const otherPath =
          host === "codex" ? ".claude/skills/" : ".agents/skills/";
        expect(guide).toContain(".agent-skills/installed.json");
        expect(guide).toContain(ownPath);
        expect(guide).not.toContain(otherPath);
      }
    }
    const catalog = parse(
      readFileSync(new URL("../../catalog.yaml", import.meta.url), "utf8"),
    );
    const count = Object.keys(catalog.solutions).length;
    for (const locale of ["en", "vi"] as const) {
      const home = page(`/${locale}/`);
      expect(
        home.match(/<details class="studio-dossier studio-dossier-/g),
      ).toHaveLength(count);
      expect(home).toContain(
        locale === "vi" ? "Bản đánh giá 0.1.0" : "Evaluation candidate 0.1.0",
      );
      expect(page(`/${locale}/catalog/`)).toContain(
        `${String(count).padStart(2, "0")} <span>Solution Skills</span>`,
      );
      expect(page(`/${locale}/catalog/`)).toContain(
        'id="enterprise-landing-page"',
      );
      expect(page(`/${locale}/catalog/`)).toContain(
        `/${locale}/#enterprise-landing-page-setup`,
      );
      expect(home).toContain('id="enterprise-landing-page-setup"');
      expect(home).toContain("build-solution enterprise-landing-page");
      expect(home).toContain(
        "codeload.github.com/KhucHieuNghi/agents-skills/tar.gz/935805bb49aa6f5307a8ff21717adafe51b8bf10",
      );
      expect(home).toContain("version=0.2.0");
      expect(home).toContain(
        "expected=62d2aafd5dd395e445de1e4fc6bb769490f92cc62556e8a3cfafcffc649c1e27",
      );
      expect(home).toContain("enterprise-landing-page-0.2.0-acceptance.md");
      expect(home).toContain("$enterprise-landing-page");
      expect(home).toContain("/enterprise-landing-page");
      for (const host of ["codex", "claude-code"] as const) {
        const guide = page(`/${locale}/guides/${host}/`);
        expect(guide).toContain(`/${locale}/#enterprise-landing-page-setup`);
      }
    }
    const sitemap = readFileSync(
      new URL("../dist/sitemap.xml", import.meta.url),
      "utf8",
    );
    expect(sitemap).toContain(`${productionOrigin}/vi/guides/claude-code/`);
    expect(sitemap).not.toContain("127.0.0.1");
    expect(page("/vi/guides/codex/")).toContain(
      "Cài và dùng NKSkills trong Codex.",
    );
  });
});
