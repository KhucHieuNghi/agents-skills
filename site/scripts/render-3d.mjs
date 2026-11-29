/* global NK, document */
// Renders the NKSkills 3D scenes to static WebP files.
// Usage: node scripts/render-3d.mjs  (needs Playwright Chromium and cwebp)
import { build } from "esbuild";
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = join(root, "public/studio/3d");
mkdirSync(out, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "nk-3d-"));
await build({
  entryPoints: [join(root, "src/scripts/hero-scene.ts")],
  bundle: true,
  format: "iife",
  globalName: "NK",
  minify: true,
  outfile: join(work, "scene.js"),
});
writeFileSync(
  join(work, "index.html"),
  `<!doctype html><body style="margin:0;background:transparent"><canvas id="c" style="width:100vw;height:100vh;display:block"></canvas><script src="scene.js"></script>`,
);

const jobs = [
  ["hero", 1600, 1200],
  ["audit", 640, 640],
  ["codebase", 640, 640],
  ["landing", 640, 640],
  ["deck", 640, 640],
];
const browser = await chromium.launch({
  args: [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
  ],
});
for (const [variant, width, height] of jobs) {
  const page = await browser.newPage({
    viewport: { width: width / 2, height: height / 2 },
    deviceScaleFactor: 2,
  });
  await page.goto("file://" + join(work, "index.html"));
  await page.evaluate((v) => {
    NK.mountScene(document.getElementById("c"), {
      variant: v,
      interactive: false,
      animate: false,
    });
  }, variant);
  await page.waitForTimeout(400);
  const png = join(work, `${variant}.png`);
  await page.screenshot({ path: png, omitBackground: true });
  execFileSync(
    "cwebp",
    ["-q", "88", "-alpha_q", "95", png, "-o", join(out, `${variant}.webp`)],
    { stdio: "ignore" },
  );
  await page.close();
}
await browser.close();
rmSync(work, { recursive: true, force: true });
console.log("rendered", jobs.map((j) => j[0]).join(", "));
