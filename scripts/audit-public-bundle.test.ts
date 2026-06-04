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
});
