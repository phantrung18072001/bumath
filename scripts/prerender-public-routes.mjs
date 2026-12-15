#!/usr/bin/env node
// Injects route-specific SEO metadata into built dist/index.html for each public route.
// Run after `yarn build`.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SITE_URL = process.env.VITE_PUBLIC_SITE_URL ?? "https://bumath.vn";
const ROUTES_PATH = resolve(__dirname, "../src/lib/seo/public-routes.json");
const DIST_PATH = resolve(__dirname, "../dist");

const routes = JSON.parse(readFileSync(ROUTES_PATH, "utf-8"));
const indexHtml = readFileSync(resolve(DIST_PATH, "index.html"), "utf-8");

for (const route of routes) {
  const canonical = `${SITE_URL}${route.path}`;
  const ogImage = route.image.startsWith("http") ? route.image : `${SITE_URL}${route.image}`;

  const jsonLdOrg = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BuMath",
    url: SITE_URL,
    logo: `${SITE_URL}/bumathx.png`,
  });

  const jsonLdWebsite = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BuMath",
    url: SITE_URL,
  });

  const metaTags = `
  <meta name="description" content="${route.description}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${route.title}" />
  <meta property="og:description" content="${route.description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="vi_VN" />${
    route.path === "/"
      ? `
  <script type="application/ld+json">${jsonLdOrg}</script>
  <script type="application/ld+json">${jsonLdWebsite}</script>`
      : ""
  }`;

  // Replace existing title; also replace/remove hardcoded OG/description tags from source HTML
  let html = indexHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="description"[^>]*\/>/, "")
    .replace(/<meta property="og:title"[^>]*\/>/, "")
    .replace(/<meta property="og:description"[^>]*\/>/, "")
    .replace(/<meta property="og:type"[^>]*\/>/, "")
    .replace(/<meta property="og:image"[^>]*\/>/, "");
  // Inject route-specific tags before the first <script type="module" to appear before JS
  html = html.replace(/(<script type="module")/, `${metaTags}\n  $1`);
  if (!html.includes(metaTags)) {
    // Fallback: inject before </head>
    html = html.replace("</head>", `${metaTags}\n</head>`);
  }

  if (route.path === "/") {
    writeFileSync(resolve(DIST_PATH, "index.html"), html, "utf-8");
    console.log(`Prerendered: / → dist/index.html`);
  } else {
    const slug = route.path.replace(/^\//, "");
    const dir = resolve(DIST_PATH, slug);
    mkdirSync(dir, { recursive: true });
    const outFile = resolve(dir, "index.html");
    writeFileSync(outFile, html, "utf-8");
    console.log(`Prerendered: ${route.path} → dist/${slug}/index.html`);
  }
}

console.log(`Done — prerendered ${routes.length} public routes.`);
