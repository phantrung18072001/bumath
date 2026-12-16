---
phase: 24-khung-chung-va-nut-ho-tro-noi
plan: 01
subsystem: config-and-hooks
tags: [brand, navigation, shell-status, typescript]
requires: []
provides:
  - "BRAND_CONFIG with BuMath-X, Zalo 0379 172 879, Facebook 61580702137180"
  - "Navigation metadata (STUDENT_SIDEBAR_NAV, STUDENT_BOTTOM_NAV, INTERNAL_NAV_GROUPS)"
  - "useShellStatus & deriveExamBannerStatus hook"
key-files:
  created:
    - src/lib/config/brand.ts
    - src/lib/config/navigation.ts
    - src/lib/config/brand.test.ts
    - src/lib/hooks/useShellStatus.ts
    - src/lib/hooks/useShellStatus.test.ts
  modified:
    - src/types/auth.ts
metrics:
  completed: 2026-12-16
---

# Phase 24 Plan 01: Brand, Navigation Config & Shell Status Summary

Centralized `"BuMath-X"` brand metadata, support URLs, student/internal route maps (`§3.1`, `§4.1`, `§4.14`), `Profile` v2 metadata fields, and live exam banner state derivation.

## Verification

- `yarn test:fast src/lib/config/brand.test.ts src/lib/hooks/useShellStatus.test.ts`: 2/2 files, 10/10 tests passed.
- Requirements: LAYOUT-01, LAYOUT-02, LAYOUT-04, LAYOUT-05 (foundation).
