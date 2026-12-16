---
phase: 23
slug: theme-ban-2-va-meo-abu
status: complete
nyquist_compliant: true
wave_0_complete: true
created: 2026-12-16
---

# Phase 23 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest ^3.2.4 + React Testing Library, jsdom (Node 20 via `nvm use`) |
| **Config file** | `vitest.config.ts` (exists; includes `src/**` and `scripts/**/*.test.ts`) |
| **Quick run command** | `yarn test src/lib/theme src/components/shared src/components/ui` |
| **Full suite command** | `yarn ci:local` (lint + test + build); baseline 212 tests stay green |
| **Estimated runtime** | ~60 seconds (quick ~20 s) |

---

## Sampling Rate

- **After every task commit:** Run the task's `<automated>` command (touched dir only)
- **After every plan wave:** Run `yarn lint && yarn test`
- **Before `/gsd:verify-work`:** `yarn ci:local`, `yarn build:seo && yarn audit:bundle:public`, `yarn audit:api` green
- **Max feedback latency:** 60 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 23-01-01 | 01 | 1 | THEME-01, THEME-06 | unit | `yarn test src/lib/theme/tokens.contrast.test.ts` | ❌ W0 | ✅ green |
| 23-01-02 | 01 | 1 | THEME-02 | unit | `yarn test src/hooks/useHandwritingFont.test.ts` | ❌ W0 | ✅ green |
| 23-02-01 | 02 | 1 | THEME-05 | unit | `yarn test src/components/shared/abu` | ❌ W0 | ✅ green |
| 23-02-02 | 02 | 1 | THEME-05 | RTL | `yarn test src/components/shared/Abu.test.tsx` | ❌ W0 | ✅ green |
| 23-03-01 | 03 | 2 | THEME-02, THEME-03 | unit | `yarn test src/lib/theme/tailwind-config.test.ts src/lib/theme/fonts.test.ts` | ❌ W0 | ✅ green |
| 23-03-02 | 03 | 2 | THEME-01, THEME-06 | unit | `yarn test src/lib/theme/tokens.css.test.ts` | ❌ W0 | ✅ green |
| 23-04-01 | 04 | 1 | THEME-01 | RTL | `yarn test src/components/ui/sonner.test.tsx` | ❌ W0 | ✅ green |
| 23-05-01 | 05 | 3 | THEME-04, THEME-06 | RTL | `yarn test src/components/ui/ui-variants.test.tsx` | ❌ W0 | ✅ green |
| 23-06-01 | 06 | 3 | THEME-04, THEME-06 | RTL | `yarn test src/components/ui/ui-variants-overlay.test.tsx` | ❌ W0 | ✅ green |
| 23-07-01 | 07 | 4 | THEME-04 | RTL | `yarn test src/components/shared/bm-set-a.test.tsx` | ❌ W0 | ✅ green |
| 23-08-01 | 08 | 4 | THEME-04, THEME-06 | RTL | `yarn test src/components/shared/bm-set-b.test.tsx` | ❌ W0 | ✅ green |
| 23-09-01 | 09 | 5 | THEME-04, THEME-05 | RTL | `yarn test src/pages/dev/UiShowcasePage.test.tsx` | ❌ W0 | ✅ green |
| 23-10-01 | 10 | 6 | THEME-04 | script test | `yarn test scripts/audit-public-bundle.test.ts` | exists (extend) | ✅ green |
| 23-11-01 | 11 | 7 | THEME-01..06 | gate | `yarn ci:local && yarn build:seo && yarn audit:bundle:public && yarn audit:api` | exists | ✅ green |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [x] `src/lib/theme/{tokens.ts,contrast.ts}` + `tokens.contrast.test.ts` (plan 01)
- [x] `src/lib/theme/{tokens.css.test.ts,fonts.test.ts,tailwind-config.test.ts}` (plan 03; written before/with the config edits)
- [x] `src/components/shared/abu/*` + `Abu.test.tsx` (plan 02)
- [x] `src/components/ui/sonner.test.tsx` (plan 04)
- [x] `scripts/audit-public-bundle.mjs` showcase-leak extension + test (plan 10)
- [x] `src/pages/dev/UiShowcasePage.test.tsx` (plan 09)
- [x] Framework install: none (only `yarn remove next-themes` in plan 04)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Real keyboard focus ring (3px ink, 2px offset; white on `.bm-on-dark`) | THEME-06 | jsdom cannot evaluate `:focus-visible` | `yarn dev`, open `/__ui`, Tab through every interactive sample |
| OS "reduce motion" disables lift/sink and toast slide | THEME-06 | jsdom cannot evaluate media queries | Enable OS reduced motion, press buttons on `/__ui` |
| OS dark setting does not change UI | THEME-01 | needs real browser | Set OS/browser to dark, reload `/` and `/__ui` |
| Visual match vs `image/system_version2/` at 1440px and 390px | THEME-01, THEME-03, THEME-04 | subjective visual comparison | Compare `/__ui` against reference frames |
| Public pages LHCI budgets | THEME-02, THEME-06 | needs Chrome | `yarn build:seo && yarn lhci` (if Chrome available) |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 60s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** automated gate green + owner visual walkthrough approved 2026-12-16 (after fixing #5 BmSearchInput/Input, #9 BmExamRoundCard badge, #11 BmQuestionCell flag, #12 BmScoreSlip circle, and /__ui double scrollbar)
