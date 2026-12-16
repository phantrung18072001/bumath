---
phase: 23-theme-ban-2-va-meo-abu
plan: 04
subsystem: ui
tags: [sonner, dark-mode, theme]
requires: []
provides:
  - light-only v2 Sonner toaster
  - no functional dark-mode path in src
affects: [toast consumers]
tech-stack:
  removed: [next-themes]
key-files:
  modified: [src/components/ui/sonner.tsx, src/components/ui/alert.tsx, src/components/ui/chart.tsx, src/components/landing/IntensiveSection.tsx, package.json, yarn.lock]
  created: [src/components/ui/sonner.test.tsx]
key-decisions:
  - "chart.tsx THEMES map kept with inert comment (safe rule)"
metrics:
  completed: 2026-12-16
---

# Phase 23 Plan 04: Light-only Sonner and dark-mode removal Summary

Sonner pinned to theme="light" (set after props spread) with v2 toast classes, next-themes removed, all 5 `dark:` classes stripped.

## Commits
- 1454a08 feat(23-04): Sonner light-only v2, drop next-themes
- refactor(23-04): strip dark: classes (see git log)

## Deviations from Plan
None - plan executed as written. chart.tsx kept its THEMES map with an inert-comment per the "if safe" rule.

## Verification
sonner tests 3/3; full suite 266 passed; lint 0 errors.

## Self-Check: PASSED
