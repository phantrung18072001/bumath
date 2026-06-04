import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DEFAULT_FORBIDDEN_PRELOADS = [
  "vendor-heic",
  "vendor-katex",
  "vendor-dnd",
  "vendor-sentry",
];

export function findForbiddenPreloads(html, forbiddenNames = DEFAULT_FORBIDDEN_PRELOADS) {
  const preloadTags = html.match(/<link[^>]+rel=["']modulepreload["'][^>]*>/g) ?? [];
  return forbiddenNames.filter((name) => preloadTags.some((tag) => tag.includes(name)));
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

export function runAudit({ distDir = "dist" } = {}) {
  const indexPath = path.join(distDir, "index.html");
  if (!existsSync(indexPath)) {
    throw new Error("dist/index.html not found. Run `yarn build` before `yarn audit:bundle:public`.");
  }

  const html = readFileSync(indexPath, "utf8");
  const forbidden = findForbiddenPreloads(html);
  const largestAssets = summarizeAssets(collectAssetSizes(distDir)).slice(0, 12);

  return { forbidden, largestAssets };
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

  console.log("Public bundle audit passed: no forbidden heavy vendor preloads found.");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? fileURLToPath(import.meta.url)).href) {
  main();
}
