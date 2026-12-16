---
phase: 23-theme-ban-2-va-meo-abu
plan: 01
subsystem: ui
tags: [theme, wcag, contrast, font, vitest]
requires: []
provides:
  - BM_TOKENS / BM_SHADCN_HSL hex and HSL mirror of v2 palette
  - CONTRAST_PAIRS (21 allowed) and FORBIDDEN_PAIRS (2) with automated WCAG test
  - useHandwritingFont idempotent lazy Patrick Hand loader
affects: [23-03, 23-09]
tech-stack:
  added: []
  patterns: ["JS hex mirror of CSS tokens for drift/contrast tests", "lazy font link injection via data attribute"]
key-files:
  created:
    - src/lib/theme/tokens.ts
    - src/lib/theme/contrast.ts
    - src/lib/theme/tokens.contrast.test.ts
    - src/hooks/useHandwritingFont.ts
    - src/hooks/useHandwritingFont.test.ts
  modified: []
key-decisions:
  - "Pair labels use muc (ink token name) instead of 'ink'"
requirements-completed: [THEME-01, THEME-02, THEME-06]
duration: 5min
completed: 2026-12-16
---

# Phase 23 Plan 01: Token mirror, contrast gate, lazy font hook Summary

Pure-TS v2 palette mirror with WCAG contrast test (21 allowed, 2 forbidden pairs) and an idempotent lazy Patrick Hand font hook.

## Tasks
1. Token mirror + contrast helper + test - d4e2ed1
2. useHandwritingFont hook + test - 6ebb9f5

## Deviations from Plan
None - plan executed exactly as written. (Tests written alongside implementation in one pass; verified green, 27 tests; eslint clean; index.html has no Patrick reference.)

## Self-Check: PASSED
