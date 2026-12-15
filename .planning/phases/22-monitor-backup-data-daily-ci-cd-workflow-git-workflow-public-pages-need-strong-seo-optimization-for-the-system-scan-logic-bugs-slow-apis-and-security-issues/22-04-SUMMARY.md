# Plan 22-04 Summary: SEO Optimization

## Status: COMPLETE

## Commits
- `7305b1a` — Task 1: SEO metadata module, Helmet renderer, HelmetProvider wiring
- `fa0ea73` — Task 2: Sitemap generator, prerender script, robots.txt update

## Files Created
| File | Purpose |
|------|---------|
| `src/lib/seo/public-routes.json` | Single source of truth for SEO metadata (6 public routes) |
| `src/lib/seo/routes.ts` | Typed accessors: `getSeoRoute`, `buildCanonical`, `SITE_URL` |
| `src/lib/seo/structured-data.ts` | Organization + WebSite JSON-LD builders |
| `src/components/shared/Seo.tsx` | Helmet wrapper: title, description, canonical, OG, JSON-LD |
| `src/lib/seo/routes.test.ts` | 4 unit tests for route utilities |
| `src/components/shared/Seo.test.tsx` | 8 component tests (react-helmet-async mocked for jsdom) |
| `scripts/generate-sitemap.mjs` | Generates `public/sitemap.xml` from public-routes.json |
| `scripts/prerender-public-routes.mjs` | Injects route-specific SEO into `dist/` per route after build |
| `public/sitemap.xml` | Generated sitemap (6 URLs) |

## Files Modified
| File | Change |
|------|--------|
| `src/App.tsx` | Added `HelmetProvider`, `RouteSeo` component using `useLocation` |
| `tsconfig.app.json` | Added `resolveJsonModule: true` for JSON imports |
| `package.json` | Added `seo:sitemap`, `seo:prerender`, `build:seo` scripts |
| `public/robots.txt` | Added `Sitemap: https://bumath.vn/sitemap.xml` |

## Acceptance Criteria
- [x] `src/lib/seo/public-routes.json` is the single route source (no hardcoded duplication)
- [x] `scripts/generate-sitemap.mjs` imports from `public-routes.json`
- [x] `scripts/prerender-public-routes.mjs` imports from `public-routes.json`
- [x] `public/robots.txt` contains `Sitemap: https://bumath.vn/sitemap.xml`
- [x] `public/sitemap.xml` contains `https://bumath.vn/tai-lieu`
- [x] `package.json` has `seo:sitemap` and `seo:prerender` scripts
- [x] `dist/tai-lieu/index.html` contains single route-specific `<title>` before JS bundle
- [x] 12 tests passing (4 routes unit + 8 Seo component)

## Build Usage
```bash
yarn build:seo         # Full production build with sitemap + prerender
yarn seo:sitemap       # Regenerate sitemap only
yarn seo:prerender     # Prerender after existing build
```

## Key Technical Notes
- **react-helmet-async in jsdom**: Does NOT inject into `document.head` in Vitest. Fix: mock the library in tests to render children into a plain `<div>`.
- **Prerender idempotency**: `prerender-public-routes.mjs` reads `indexHtml` once at startup. Must always run after a fresh `yarn build` (via `build:seo`) to avoid stale template accumulation.
- **Duplicate OG tag prevention**: Script strips existing og:title/og:description from original HTML before injecting route-specific tags.
