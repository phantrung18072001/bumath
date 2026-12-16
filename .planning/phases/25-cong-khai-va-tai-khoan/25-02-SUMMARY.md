---
phase: 25-cong-khai-va-tai-khoan
plan: 02
subsystem: auth-ui
tags: [auth, login, register, forgot-password, reset-password, v2-theme]
requires:
  - phase: 25-01
    provides: "src/lib/api/auth.ts and email/identifier validators"
provides:
  - "AuthShell v2 wrapper with Abu welcome & bm-grid-paper"
  - "Dual-identifier Login, real-email Register with light parent consent, ForgotPassword, ResetPassword"
  - "ProtectedRoute teacher redirect aligned to /quan-tri/de-thi"
key-files:
  created:
    - src/components/auth/AuthShell.tsx
    - src/pages/ForgotPassword.tsx
    - src/pages/ResetPassword.tsx
    - src/pages/Register.test.tsx
    - src/pages/ForgotPassword.test.tsx
    - src/pages/ResetPassword.test.tsx
  modified:
    - src/pages/Login.tsx
    - src/pages/Register.tsx
    - src/components/auth/ProtectedRoute.tsx
    - src/App.tsx
    - src/pages/Login.test.tsx
    - src/components/auth/ProtectedRoute.test.tsx
metrics:
  completed: 2026-12-17
---

# Phase 25 Plan 02: V2 Auth Pages & Forgot/Reset Password Summary

Rebuilt `Login` and `Register` using v2 `AuthShell` (`bg-bm-surface bm-grid-paper`, Cam Abu header, `BuMath-X` branding, `>=44px` tap targets), added `/quen-mat-khau` and `/dat-lai-mat-khau`, added a single shared phone field + lightweight parent consent checkbox on `Register` (no admin approval step), and updated teacher redirects to `/quan-tri/de-thi`.

## Verification

- `yarn test:fast src/pages/Login.test.tsx src/pages/Register.test.tsx src/pages/ForgotPassword.test.tsx src/pages/ResetPassword.test.tsx src/components/auth/ProtectedRoute.test.tsx`: 5/5 files, 22/22 tests passed.
