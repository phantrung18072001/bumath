# Phase 22 Summary — Production Hardening

**Status**: ✅ Complete  
**Test baseline**: 182 passing / 19 pre-existing failures (unchanged)

## Plans completed

| Plan | Title | Key deliverables |
|------|-------|-----------------|
| 22-01 | CI/CD Hardening | GitHub Actions workflows: test-on-PR, preview deploy, prod deploy |
| 22-02 | Supabase Backup | AES-256-GCM encrypted backup pipeline to S3; nightly cron 02:00 VN time |
| 22-03 | Sentry Monitoring | Sentry init (prod-only, env-gated), PII scrubber, 13 tests |
| 22-04 | SEO Optimization | react-helmet-async, RouteSeo component, sitemap.xml, prerender script |
| 22-05 | Security/Perf Audit | API scanner, 2 unbounded query fixes, security regression tests, Supabase Advisor triage |
| 22-06 | Lighthouse CI | LHCI budgets — 6 routes all PASS (SEO≥0.95, Perf≥0.75, A11y≥0.90, BP≥0.90) |

## Key artifacts

- `.github/workflows/` — CI/CD pipelines
- `scripts/backup-supabase-storage.mjs` + `upload-encrypted-backup.mjs`
- `src/lib/monitoring/sentry.ts` + tests
- `src/lib/seo/` — seo module, `public-routes.json`, metadata
- `scripts/generate-sitemap.mjs`, `scripts/prerender-public-routes.mjs`
- `scripts/audit-api-queries.mjs` + tests
- `docs/operations/security-performance-audit.md`
- `.lighthouserc.cjs`

## Notable decisions

- Sentry: only activates in production (`import.meta.env.PROD === true`) when `VITE_SENTRY_DSN` is set
- Backup cron: `0 19 * * *` UTC = 02:00 Asia/Ho_Chi_Minh
- Prerender: idempotent only when run after fresh `yarn build` — documented constraint
- LHCI skips: `third-party-cookies` (Google Fonts CDN), `valid-source-maps` (intentional Sentry-only build)
- `lessons_view` SECURITY DEFINER Advisor warning: accepted as false positive (view uses `security_invoker=true`)

## Bundle Loading and Async UI Audit (add-on)

Post-phase add-on completed after 22-06.

| Task | Title | Key deliverables |
|------|-------|-----------------|
| 1 | Public Bundle Audit Script | `scripts/audit-public-bundle.mjs`, `scripts/audit-public-bundle.test.ts`, `package.json` `audit:bundle:public` script |
| 2 | Decouple ErrorBoundary from Sentry | `AppErrorBoundary.tsx` custom boundary, `sentry.ts` `captureReactBoundaryError`, dynamic import guard |
| 3 | Route Fallback + Boundaries | `RouteLoadingFallback.tsx`, `BoundedRoute` in `App.tsx`, 4 routes wrapped, `ErrorFallback` branched styling |
| 4 | KaTeX out of global CSS | Removed `@import` from `src/index.css`; `vite.config.ts` `modulePreload.resolveDependencies` filter |
| 5 | Async loading gaps | ConsultationForm spinner, MockExamAttemptPage `isInitialLoading` + autosave + submit feedback, ExamSessionDetailPage per-question upload/delete spinners + save-all spinner |

**Audit result:** `yarn audit:bundle:public` PASS — no forbidden heavy vendor preloads on public initial HTML.

See `docs/operations/bundle-loading-audit.md` for full verification results.

## Test count delta (Phase 22)

| Plan | Tests added |
|------|-------------|
| 22-03 | +13 Sentry tests |
| 22-04 | +2 SEO tests |
| 22-05 | +7 audit scanner + 9 security regression = +16 |
| 22-06 | 0 (LHCI integration test) |
| Bundle audit add-on | +8 audit script + 1 RouteLoadingFallback + 1 AppErrorBoundary reset = +10 |
| **Total** | **+41 tests** |
