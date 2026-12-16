import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DEFAULT_FORBIDDEN_PRELOADS = [
  "vendor-heic",
  "vendor-katex",
  "vendor-dnd",
  "vendor-sentry",
];

export function findForbiddenPreloads(html, forbiddenNames = DEFAULT_FORBIDDEN_PRELOADS) {
  const preloadHrefs = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => parseLinkAttributes(tag))
    .filter(({ rel }) => rel.toLowerCase().split(/\s+/).includes("modulepreload"))
    .map(({ href }) => href);

  return forbiddenNames.filter((name) => preloadHrefs.some((href) => href.includes(name)));
}

function parseLinkAttributes(tag) {
  const attributes = {};
  const attributePattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/gi;

  for (const match of tag.matchAll(attributePattern)) {
    const [, rawName, doubleQuotedValue, singleQuotedValue, unquotedValue] = match;
    attributes[rawName.toLowerCase()] = doubleQuotedValue ?? singleQuotedValue ?? unquotedValue ?? "";
  }

  return {
    href: attributes.href ?? "",
    rel: attributes.rel ?? "",
  };
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function summarizeAssets(assets) {
  return [...assets].sort((a, b) => b.size - a.size);
}

function collectAssetSizes(distDir) {
  const assetsDir = path.join(distDir, "assets");
  if (!existsSync(assetsDir)) return [];

  return readdirSync(assetsDir)
    .filter((name) => /\.(js|css)$/.test(name))
    .map((name) => {
      const filePath = path.join(assetsDir, name);
      return {
        path: path.join("dist", "assets", name),
        size: statSync(filePath).size,
      };
    });
}

export function findShowcaseLeak(distDir, seoRoutesPath = "src/lib/seo/public-routes.json") {
  const leaks = [];
  const assetsDir = path.join(distDir, "assets");
  if (existsSync(assetsDir)) {
    for (const name of readdirSync(assetsDir)) {
      if (name.includes("UiShowcasePage")) leaks.push(`assets/${name} is a showcase chunk`);
      if (name.endsWith(".js") && readFileSync(path.join(assetsDir, name), "utf8").includes("BM_UI_SHOWCASE_SENTINEL")) {
        leaks.push(`assets/${name} contains BM_UI_SHOWCASE_SENTINEL`);
      }
    }
  }
  const indexPath = path.join(distDir, "index.html");
  if (existsSync(indexPath) && readFileSync(indexPath, "utf8").includes("/__ui")) {
    leaks.push("index.html contains /__ui");
  }
  if (seoRoutesPath && existsSync(seoRoutesPath) && readFileSync(seoRoutesPath, "utf8").includes('"/__ui"')) {
    leaks.push(`${seoRoutesPath} contains "/__ui"`);
  }
  return leaks;
}

export function runAudit({ distDir = "dist" } = {}) {
  const indexPath = path.join(distDir, "index.html");
  if (!existsSync(indexPath)) {
    throw new Error("dist/index.html not found. Run `yarn build` before `yarn audit:bundle:public`.");
  }

  const html = readFileSync(indexPath, "utf8");
  const forbidden = findForbiddenPreloads(html);
  const largestAssets = summarizeAssets(collectAssetSizes(distDir)).slice(0, 12);

  const showcaseLeaks = findShowcaseLeak(distDir);

  return { forbidden, largestAssets, showcaseLeaks };
}

function main() {
  const result = runAudit();

  console.log("Largest build assets:");
  for (const asset of result.largestAssets) {
    console.log(`- ${formatBytes(asset.size)} ${asset.path}`);
  }

  if (result.forbidden.length > 0) {
    console.error(`Forbidden public initial preloads found: ${result.forbidden.join(", ")}`);
    process.exitCode = 1;
    return;
  }

  if (result.showcaseLeaks.length > 0) {
    console.error(`Showcase leak found: ${result.showcaseLeaks.join("; ")}`);
    process.exitCode = 1;
    return;
  }

  console.log("Public bundle audit passed: no forbidden heavy vendor preloads found.");
}

const isMain = process.argv[1]
  ? import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
  : false;

if (isMain) {
  main();
}
