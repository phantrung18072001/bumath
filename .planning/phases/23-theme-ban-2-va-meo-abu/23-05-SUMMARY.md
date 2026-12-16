---
phase: 23-theme-ban-2-va-meo-abu
plan: 05
subsystem: ui
tags: [theme, shadcn, cva]
requires: ["23-03"]
provides:
  - v2 Button (legacy variants kept, plus text), Badge (6 colour variants), Card (normal/emphasis/interactive), Input (md/lg)
key-files:
  modified:
    - src/components/ui/button.tsx
    - src/components/ui/badge.tsx
    - src/components/ui/card.tsx
    - src/components/ui/input.tsx
  created:
    - src/components/ui/ui-variants.test.tsx
requirements-completed: [THEME-03, THEME-04, THEME-06]
duration: 8min
completed: 2026-12-16
---

# Phase 23 Plan 05: Button, Badge, Card, Input v2 Summary

cva-only edits giving ink-on-cam buttons with hard shadow and 44px targets, pill badges, bordered cards and 44/56px inputs.

## Commits
- Task 1 (button, badge, test file): feat(23-05) v2 button and badge variants
- Task 2 (card, input): feat(23-05) v2 card emphasis/interactive and input sizes

## Deviations from Plan
None. The test file was written in full during Task 1 and committed there, so Task 1's commit contains Card/Input tests ahead of their implementation. Full suite 291 passed, lint 0 errors, build OK. A transient lint error seen mid-run came from the parallel 23-06 work and cleared.

## Self-Check: PASSED
