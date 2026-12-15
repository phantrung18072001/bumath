#!/usr/bin/env node
// Generates public/sitemap.xml from the shared SEO route metadata source.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SITE_URL = process.env.VITE_PUBLIC_SITE_URL ?? "https://bumath.vn";
const ROUTES_PATH = resolve(__dirname, "../src/lib/seo/public-routes.json");
const OUTPUT_PATH = resolve(__dirname, "../public/sitemap.xml");

const routes = JSON.parse(readFileSync(ROUTES_PATH, "utf-8"));

if (!routes || routes.length === 0) {
  console.error("Error: no routes found in public-routes.json");
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

const urlEntries = routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

writeFileSync(OUTPUT_PATH, xml, "utf-8");
console.log(`Sitemap written to ${OUTPUT_PATH} (${routes.length} URLs)`);
