import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  findForbiddenPreloads,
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
