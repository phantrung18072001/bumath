---
phase: 23-theme-ban-2-va-meo-abu
plan: 03
subsystem: ui
tags: [theme, tailwind, css-tokens, fonts]
requires: ["23-01"]
provides:
  - v2 tokens in src/index.css (shadcn HSL, --bm-* hex, shadows, radii)
  - Tailwind bm-* colors, rounded-tile/card/ctl, shadow-hard-*, screens xs/tab, font families
  - Never-matching darkMode selector
affects: [23-05, 23-09]
tech-stack:
  added: []
  patterns: ["CSS drift tests against tokens.ts", "var() based Tailwind colors (no alpha)"]
key-files:
  created:
    - src/lib/theme/tailwind-config.test.ts
    - src/lib/theme/fonts.test.ts
    - src/lib/theme/tokens.css.test.ts
  modified:
    - tailwind.config.ts
    - index.html
    - src/index.css
key-decisions:
  - "Legacy classes kept by name, marked DEPRECATED for Phase 30"
requirements-completed: [THEME-01, THEME-02, THEME-03, THEME-06]
duration: 10min
completed: 2026-12-16
---

# Phase 23 Plan 03: Theme tokens, Tailwind config, fonts Summary

v2 palette installed globally: index.css rewritten (no .dark, no #402FF9, no app-shell overrides), Tailwind exposes bm-* tokens, Baloo 2 700/800 and BVP 400-700 only.

## Tasks
1. Tailwind config, font URL, tests - 53c750c
2. index.css rewrite and CSS drift test - 0dc3f69

## Deviations from Plan
None. (Test file typed with a single eslint-disable for `any` to keep lint at 0 errors.) Build OK, no prefers-color-scheme in dist CSS, full suite 278 passed, lint 0 errors.

## Self-Check: PASSED
