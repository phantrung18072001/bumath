---
phase: 22
slug: monitor-backup-data-daily-ci-cd-workflow-git-workflow-public-pages-need-strong-seo-optimization-for-the-system-scan-logic-bugs-slow-apis-and-security-issues
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-05-29
---

# Phase 22 - Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest 3.2.4 + Testing Library + jsdom |
| **Config file** | `vitest.config.ts`, setup `src/test/setup.ts` |
| **Quick run command** | `yarn test` |
| **Full suite command** | `yarn lint && yarn test && yarn build` |
| **Estimated runtime** | ~120 seconds |

---

## Sampling Rate

- **After every task commit:** Run `yarn test` for code/script changes and targeted commands named in the plan task.
- **After every plan wave:** Run `yarn lint && yarn test && yarn build`.
- **Before `$gsd-verify-work`:** Full suite must be green; backup dry run/manual dispatch path documented; Lighthouse/SEO checks pass or documented with thresholds.
- **Max feedback latency:** 180 seconds for local automated checks; CI/manual advisor checks documented when external credentials are required.

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 22-01-01 | 01 | 0 | PH22-CI-01 | config/build | `yarn lint && yarn test && yarn build` | partial | pending |
| 22-01-02 | 01 | 0 | PH22-CI-01 | config review | `grep -n "permissions:" .github/workflows/ci.yml` | partial | pending |
| 22-02-01 | 02 | 1 | PH22-BACKUP-01 | script/unit | `yarn test scripts/backup-supabase-storage.test.ts` or documented dry run | no W0 | pending |
| 22-02-02 | 02 | 1 | PH22-BACKUP-01 | workflow review | `grep -n "cron:" .github/workflows/supabase-backup.yml` | no W0 | pending |
| 22-03-01 | 03 | 1 | PH22-MON-01 | unit | `yarn test src/lib/monitoring/sentry.test.ts` | no W0 | pending |
| 22-03-02 | 03 | 1 | PH22-MON-01 | build | `yarn build` | partial | pending |
| 22-04-01 | 04 | 2 | PH22-SEO-01 | unit/build | `yarn test src/lib/seo/routes.test.ts && yarn build` | no W0 | pending |
| 22-04-02 | 04 | 2 | PH22-PERF-01 | lighthouse | `yarn lhci autorun` after adding script | no W0 | pending |
| 22-05-01 | 05 | 2 | PH22-SEC-01 | audit/test | `yarn test src/lib/supabase.test.ts src/lib/api/exams.test.ts` | partial | pending |
| 22-05-02 | 05 | 2 | PH22-SEC-01 | manual advisor | Supabase Security Advisor and Performance Advisor findings documented | external | pending |

*Status: pending · green · red · flaky*

---

## Wave 0 Requirements

- [ ] `src/lib/seo/routes.ts` and `src/lib/seo/routes.test.ts` - public route metadata source and coverage.
- [ ] `src/components/shared/Seo.tsx` and route render tests - Helmet title/meta/canonical behavior.
- [ ] `scripts/generate-sitemap.mjs` - sitemap generation from route metadata.
- [ ] `scripts/backup-supabase-storage.mjs` and manifest validation - Storage backup coverage.
- [ ] `.github/workflows/supabase-backup.yml` - daily scheduled backup.
- [ ] `.lighthouserc.cjs` - Lighthouse CI budgets for public routes.
- [ ] `src/lib/monitoring/sentry.ts` and `src/lib/monitoring/sentry.test.ts` - env-gated monitoring initialization.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Production branch protection and required checks are enabled | PH22-CI-01 | GitHub repository settings are external to repo files | In GitHub settings, verify `main` requires PRs and CI before merge; document screenshots or settings names in phase summary. |
| Backup workflow has valid production secrets and destination credentials | PH22-BACKUP-01 | Secrets/provider are not available in repo | Manually dispatch `.github/workflows/supabase-backup.yml` against production or staging, verify manifest object counts and uploaded encrypted artifact. |
| Supabase Security Advisor and Performance Advisor findings are triaged | PH22-SEC-01 | Advisor output is in Supabase dashboard | Export or screenshot advisor findings, create issues or migrations for high/critical findings, and document no high/critical open findings. |
| Sentry DSN/project is connected | PH22-MON-01 | Sentry project/account is external | Set `VITE_SENTRY_DSN` in deployment environment, trigger a non-PII test event in staging, verify release/source maps if configured. |

---

## Validation Sign-Off

- [x] All tasks have automated verify or Wave 0 dependencies.
- [x] Sampling continuity: no 3 consecutive tasks without automated verify.
- [x] Wave 0 covers all missing references.
- [x] No watch-mode flags.
- [x] Feedback latency target < 180s for local automated checks.
- [x] `nyquist_compliant: true` set in frontmatter.

**Approval:** pending
