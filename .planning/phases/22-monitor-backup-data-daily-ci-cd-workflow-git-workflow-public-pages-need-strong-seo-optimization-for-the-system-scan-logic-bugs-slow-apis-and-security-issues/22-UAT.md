---
status: testing
phase: 22-monitor-backup-data-daily-ci-cd-workflow-git-workflow-public-pages-need-strong-seo-optimization-for-the-system-scan-logic-bugs-slow-apis-and-security-issues
source: 22-01-SUMMARY.md, 22-02-SUMMARY.md, 22-03-SUMMARY.md, 22-04-SUMMARY.md, 22-05-SUMMARY.md, 22-06-SUMMARY.md, 22-SUMMARY.md
started: 2026-06-04T12:28:38Z
updated: 2026-06-16T14:49:58+07:00
---

## Current Test

number: 4
name: Sentry Init is Production-Only
expected: |
  Opening the app in **development** (`yarn dev`) produces NO Sentry network requests.
  Sentry only initialises when `VITE_SENTRY_DSN` is set AND `import.meta.env.PROD` is true.
  In dev the app loads normally with no Sentry errors in the console.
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
issues: 1
pending: 10
skipped: 0
blocked: 0

## Gaps

- truth: "Backup workflow and restore docs clearly explain required setup, use matching secret names, and the workflow can read secrets from the configured GitHub production environment."
  status: failed
  reason: "User reported: có file backup rồi nhưng mà tôi chưa biết sử dụng như thế nào, cần setup những gì, file yaml thì đang bị lỗi Value 'production' is not valid; user also clarified no Phase 22 env has been configured yet."
  severity: major
  test: 3
  root_cause: "Workflow/docs/config drift: docs instruct using GitHub production environment secrets, but `.github/workflows/supabase-backup.yml` does not attach the `production` environment; docs mention `BACKUP_S3_*` names while the implemented workflow/scripts/env example use `BACKUP_R2_*`; production dispatch remains blocked until external Supabase and R2 secrets are configured."
  artifacts:
    - path: ".github/workflows/supabase-backup.yml"
      issue: "Backup job does not bind to the GitHub `production` environment, so environment-scoped secrets documented for production would not be available."
    - path: "docs/operations/supabase-backup-restore.md"
      issue: "Required secrets section uses `BACKUP_S3_*` names that do not match the implemented `BACKUP_R2_*` workflow/script variables."
  missing:
    - "Bind the backup job to the GitHub `production` environment using the same object form as the deploy workflow."
    - "Update backup/restore docs to use the implemented `BACKUP_R2_*` secret names and clarify that manual dispatch is blocked until those external secrets are configured."
  debug_session: ""
