---
phase: 23-theme-ban-2-va-meo-abu
plan: 06
subsystem: ui
tags: [theme, progress, dialog, a11y]
requires: ["23-03"]
provides: [formatPercent, ratioLabel, RatioBar, DialogContent size/hideClose, AlertDialogContent locked]
key-files:
  created: [src/lib/theme/format.ts, src/lib/theme/format.test.ts, src/components/ui/ui-variants-overlay.test.tsx]
  modified: [src/components/ui/progress.tsx, src/components/ui/dialog.tsx, src/components/ui/alert-dialog.tsx]
requirements-completed: [THEME-03, THEME-04, THEME-06]
completed: 2026-12-16
---

# Phase 23 Plan 06: Progress/RatioBar, Dialog, AlertDialog Summary

RatioBar (role=meter, 4 segments, needle, VN percent text), v2 Dialog (normal/wide, 44px close labeled "Đóng"), AlertDialog with `locked` mode blocking Esc/outside dismissal.

## Tasks
1. formatPercent/RatioBar - 5248123
2. Dialog/AlertDialog v2 - d6fedc4

## Deviations from Plan
None. Test file has an eslint-disable for `any` (polyfill stubs). AlertDialogCancel uses variant "secondary" (depends on 23-05 button). 65 tests pass in src/components/ui and src/lib/theme; lint clean on my files.

## Self-Check: PASSED
