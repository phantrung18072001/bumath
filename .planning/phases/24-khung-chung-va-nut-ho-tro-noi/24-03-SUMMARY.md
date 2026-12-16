---
phase: 24-khung-chung-va-nut-ho-tro-noi
plan: 03
subsystem: shells
tags: [student-layout, admin-layout, viewport-no-scroll, responsive]
requires: [24-02]
provides:
  - "StudentLayout v2 Viewport NO-SCROLL shell (264px sidebar, 5-item bottom nav, focused exam mode)"
  - "AdminLayout standalone v2 Viewport NO-SCROLL shell (§3.1 grouped menus, mobile drawer)"
  - "MockExamAttemptPage switched to focused mode"
key-files:
  modified:
    - src/components/student/StudentLayout.tsx
    - src/components/student/StudentLayout.test.tsx
    - src/pages/student/MockExamAttemptPage.tsx
    - src/components/admin/AdminLayout.tsx
    - src/components/admin/AdminLayout.test.tsx
metrics:
  completed: 2026-12-16
---

# Phase 24 Plan 03: StudentLayout & AdminLayout v2 Shells Summary

Rebuilt `StudentLayout` and `AdminLayout` as independent Viewport NO-SCROLL shells (`h-screen overflow-hidden flex flex-col`, `shrink-0` `AppTopBar`, independent `overflow-y-auto` sidebar and `<main>`), added focused mode to `MockExamAttemptPage`, and verified role-scoped menus per §3.1.

## Verification

- `yarn test:fast src/components/student/StudentLayout.test.tsx src/components/admin/AdminLayout.test.tsx src/pages/student/MockExamAttemptPage.test.tsx`: 3/3 files, 14/14 tests passed.
- Requirements: LAYOUT-01, LAYOUT-02, LAYOUT-03, LAYOUT-04.
