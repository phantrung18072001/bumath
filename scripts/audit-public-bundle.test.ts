import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  findForbiddenPreloads,
  findShowcaseLeak,
  formatBytes,
  summarizeAssets,
} from "./audit-public-bundle.mjs";

describe("public bundle audit", () => {
  it("reports forbidden vendor chunks when they are preloaded", () => {
    const html = `
      <link rel="modulepreload" href="/assets/vendor-sentry-abc.js">
      <link rel="modulepreload" href="/assets/vendor-katex-def.js">
      <script type="module" src="/assets/index.js"></script>
    `;

    expect(findForbiddenPreloads(html, ["vendor-sentry", "vendor-katex"])).toEqual([
      "vendor-sentry",
      "vendor-katex",
    ]);
  });

  it("does not report vendor names that only appear outside preload tags", () => {
    const html = `
      <script>window.__chunk = "vendor-sentry-not-a-preload"</script>
      <script type="module" src="/assets/index.js"></script>
    `;

    expect(findForbiddenPreloads(html, ["vendor-sentry"])).toEqual([]);
  });

  it("reports forbidden vendors from mixed-case preload link hrefs", () => {
    const html = `
      <LINK href=/assets/vendor-sentry.js REL = "preload modulepreload">
    `;

    expect(findForbiddenPreloads(html, ["vendor-sentry"])).toEqual(["vendor-sentry"]);
  });

  it("does not report forbidden vendors from non-href link attributes", () => {
    const html = `
      <link rel="modulepreload" data-chunk="/assets/vendor-sentry.js" href="/assets/index.js">
    `;

    expect(findForbiddenPreloads(html, ["vendor-sentry"])).toEqual([]);
  });

  it("formats bytes with stable units", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(1536)).toBe("1.5 KB");
    expect(formatBytes(2_097_152)).toBe("2.0 MB");
  });

  it("sorts asset summaries by size descending", () => {
    const assets = summarizeAssets([
      { path: "a.js", size: 10 },
      { path: "b.js", size: 50 },
      { path: "c.css", size: 25 },
    ]);

    expect(assets.map((asset) => asset.path)).toEqual(["b.js", "c.css", "a.js"]);
  });

  it("does not run the CLI when imported without argv[1]", () => {
    const result = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "--eval",
        `
          import { pathToFileURL } from "node:url";
          import path from "node:path";

          process.argv.length = 1;
          await import(pathToFileURL(path.resolve("scripts/audit-public-bundle.mjs")).href);
        `,
      ],
      {
        cwd: process.cwd(),
        encoding: "utf8",
      },
    );

    expect(result.status).toBe(0);
    expect(result.stdout).toBe("");
    expect(result.stderr).toBe("");
  });

  it("exits non-zero when the CLI finds forbidden preloads", () => {
    const repoRoot = process.cwd();
    const tempDir = mkdtempSync(path.join(tmpdir(), "public-bundle-audit-"));
    const distDir = path.join(tempDir, "dist");
    mkdirSync(distDir);
    writeFileSync(
      path.join(distDir, "index.html"),
      '<link rel="modulepreload" href="/assets/vendor-sentry.js">',
    );

    try {
      const result = spawnSync(
        process.execPath,
        [path.join(repoRoot, "scripts/audit-public-bundle.mjs")],
        {
          cwd: tempDir,
          encoding: "utf8",
        },
      );

      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain("vendor-sentry");
    } finally {
      rmSync(tempDir, { force: true, recursive: true });
    }
  });
});

describe("showcase leak audit", () => {
  const mk = (assets: Record<string, string>, html = "<html></html>") => {
    const dir = mkdtempSync(path.join(tmpdir(), "showcase-"));
    mkdirSync(path.join(dir, "assets"));
    for (const [n, c] of Object.entries(assets)) writeFileSync(path.join(dir, "assets", n), c);
    writeFileSync(path.join(dir, "index.html"), html);
    return dir;
  };
  const noSeo = "/nonexistent/public-routes.json";

  it("passes on a clean dist", () => {
    const dir = mk({ "index-abc.js": "console.log(1)" });
    expect(findShowcaseLeak(dir, noSeo)).toEqual([]);
    rmSync(dir, { recursive: true, force: true });
  });

  it("flags showcase chunk names, sentinel content and /__ui in html", () => {
    const dir = mk({ "UiShowcasePage-x.js": "a", "index-abc.js": 'x="BM_UI_SHOWCASE_SENTINEL"' }, '<a href="/__ui">');
    expect(findShowcaseLeak(dir, noSeo).length).toBe(3);
    rmSync(dir, { recursive: true, force: true });
  });

  it("flags /__ui in the seo routes json", () => {
    const dir = mk({ "index-abc.js": "1" });
    const seo = path.join(dir, "routes.json");
    writeFileSync(seo, '[{"path":"/__ui"}]');
    expect(findShowcaseLeak(dir, seo).length).toBe(1);
    rmSync(dir, { recursive: true, force: true });
  });
});
