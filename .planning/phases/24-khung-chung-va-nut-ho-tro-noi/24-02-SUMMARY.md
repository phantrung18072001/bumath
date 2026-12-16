---
phase: 24-khung-chung-va-nut-ho-tro-noi
plan: 02
subsystem: topbar-and-support
tags: [topbar, notifications, floating-support, a11y]
requires: [24-01]
provides:
  - "BellNotification v2 restyled with Escape focus return"
  - "Shared AppTopBar (student + internal modes, <480px head-only, <720px compact exam pill)"
  - "FloatingSupportButton (Zalo + Facebook dialog, auto-hidden on /de-thi/:sessionId)"
key-files:
  created:
    - src/components/shared/AppTopBar.tsx
    - src/components/shared/FloatingSupportButton.tsx
    - src/components/shared/FloatingSupportButton.test.tsx
  modified:
    - src/components/student/BellNotification.tsx
metrics:
  completed: 2026-12-16
---

# Phase 24 Plan 02: AppTopBar, Bell v2 & Floating Support Summary

Built the shared 62px Cam Abu top bar (`AppTopBar`), upgraded `BellNotification` to v2 tokens with Escape focus handling, and implemented `FloatingSupportButton` using locked `BRAND_CONFIG` Zalo and Facebook URLs.

## Verification

- `yarn test:fast src/components/student/BellNotification.test.tsx src/components/shared/FloatingSupportButton.test.tsx`: 2/2 files, 10/10 tests passed.
- `yarn lint`: 0 errors (12 pre-existing warnings).
- Requirements: LAYOUT-01, LAYOUT-03, LAYOUT-05.
