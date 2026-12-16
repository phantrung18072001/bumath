---
phase: 23-theme-ban-2-va-meo-abu
plan: 02
subsystem: ui
tags: [abu, svg, mascot, react]
requires: []
provides:
  - "Abu component with 5 inline-SVG expressions"
  - "ABU_ART swappable map, abuForRatio helper"
affects: [23-08, 23-09, phase-24]
tech-stack:
  added: []
  patterns: ["swappable art map looked up at render time"]
key-files:
  created:
    - src/components/shared/Abu.tsx
    - src/components/shared/Abu.test.tsx
    - src/components/shared/abu/
  modified: []
key-decisions:
  - "headOnly crops via SVG viewBox (14 6 92 74)"
  - ".bm-abu-sticker class only referenced; CSS defined in plan 03"
requirements-completed: [THEME-05, THEME-06]
duration: 10min
completed: 2026-12-16
---

# Phase 23 Plan 02: Abu mascot Summary

Abu component with 5 placeholder SVG expressions behind a swappable ABU_ART map, headOnly crop, sticker class, aria-hidden/role=img handling and the abuForRatio helper (24 tests passing, eslint clean).

## Commits
- f7cd2a6: abu art, map, abuForRatio
- 9d63120: Abu component and tests

## Deviations from Plan
**[Process issue]** Commit f7cd2a6 accidentally also contains the user's pre-staged files (deletion of _MConverter spec md, system_version2.md, image/system_version2/*.png) because they were already in the index. Content is unchanged; history was not rewritten since later commits from parallel executors sit on top. Added an extra test file abu/abuArt.test.tsx (not in plan).

## Self-Check: PASSED
