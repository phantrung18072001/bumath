---
status: testing
phase: 22-monitor-backup-data-daily-ci-cd-workflow-git-workflow-public-pages-need-strong-seo-optimization-for-the-system-scan-logic-bugs-slow-apis-and-security-issues
source: 22-01-SUMMARY.md, 22-02-SUMMARY.md, 22-03-SUMMARY.md, 22-04-SUMMARY.md, 22-05-SUMMARY.md, 22-06-SUMMARY.md, 22-SUMMARY.md
started: 2026-06-04T12:28:38Z
updated: 2026-06-04T12:28:38Z
---

## Current Test

number: 2
name: Dependabot + CODEOWNERS Governance
expected: |
  `.github/dependabot.yml` exists with weekly npm package updates scheduled.
  `CODEOWNERS` file exists and lists `@trungpd-teko-pro` as owner for
  `.github/workflows/`, `supabase/migrations/`, `package.json`, `yarn.lock`.
awaiting: user response

## Tests

### 1. CI/CD Workflow Hardened
expected: `.github/workflows/ci.yml` exists with `permissions: contents: read`, a `concurrency` group, and `cache: yarn` on the setup-node step. `yarn ci:local` script is present in package.json.
result: pass

### 2. Dependabot + CODEOWNERS Governance
expected: `.github/dependabot.yml` exists with weekly npm package updates scheduled. `CODEOWNERS` file exists and lists `@trungpd-teko-pro` as owner for `.github/workflows/`, `supabase/migrations/`, `package.json`, `yarn.lock`.
result: pass

### 3. Supabase Backup Workflow
expected: `.github/workflows/supabase-backup.yml` exists with a daily cron `0 19 * * *` (02:00 ICT). Three backup scripts are present: `scripts/backup-supabase-storage.mjs`, `scripts/verify-backup-manifest.mjs`, `scripts/upload-encrypted-backup.mjs`.
result: issue
reported: "có file backup rồi nhưng mà tôi chưa biết sử dụng như thế nào, cần setup những gì, file yaml thì đang bị lỗi Value 'production' is not valid"
severity: major

### 4. Sentry Init is Production-Only
expected: Opening the app in **development** (`yarn dev`) produces NO Sentry network requests. Sentry only initialises when `VITE_SENTRY_DSN` is set AND `import.meta.env.PROD` is true. In dev the app loads normally with no Sentry errors in the console.
result: [pending]

### 5. App Error Boundary — Vietnamese Fallback
expected: When an unhandled React error occurs, the full page is replaced by a Vietnamese fallback: "Đã có lỗi xảy ra" with a "Tải lại trang" button. Clicking the button reloads the page.
result: [pending]

### 6. SEO — Page Titles on Public Routes
expected: Visiting `/` shows `<title>` containing the landing-page title in the browser tab. Visiting `/tai-lieu` shows a distinct `<title>` specific to that route (not the default Vite title). Each public page has a unique, descriptive title.
result: [pending]

### 7. SEO — Sitemap & Robots.txt
expected: `public/sitemap.xml` exists and contains exactly 6 `<url>` entries including `https://bumath.vn/tai-lieu`. `public/robots.txt` contains the line `Sitemap: https://bumath.vn/sitemap.xml`.
result: [pending]

### 8. API Audit Script Passes
expected: Running `yarn audit:api` in the project root completes with exit code 0 and prints that all findings are allowlisted. No new unbounded query warnings appear.
result: [pending]

### 9. Security & Test Suite
expected: Running `yarn test` shows the test suite passing (182 passing, 19 pre-existing failures unchanged). The new security regression tests (no service-role env var leaks, exam RPC-only assertions) are included and green.
result: [pending]

### 10. Lighthouse CI Config Present
expected: `.lighthouserc.cjs` exists and configures 6 public routes with SEO≥0.95, Performance≥0.75, Accessibility≥0.90, Best-Practices≥0.90 budgets. `yarn lhci` script is present in package.json.
result: [pending]

### 11. Bundle Audit — No Heavy Vendor Preloads
expected: Running `yarn audit:bundle:public` completes with a PASS result — no forbidden heavy vendor libraries (e.g., KaTeX, chart libraries) are preloaded on the initial public HTML. `scripts/audit-public-bundle.mjs` exists.
result: [pending]

### 12. Route Loading Fallback Spinner
expected: When navigating between lazy-loaded routes (e.g., from landing page to `/tai-lieu`), a loading spinner or skeleton is shown briefly before the page content appears. No blank white flash occurs.
result: [pending]

### 13. Mock Exam — Autosave & Submit Feedback
expected: On the mock exam attempt page, answers are autosaved periodically with a visual indicator. Clicking Submit shows a loading/processing state while the submission is in progress, then transitions to the results view.
result: [pending]

## Summary

total: 13
passed: 2
issues: 0
pending: 11
skipped: 0
blocked: 0

## Gaps

[none yet]
