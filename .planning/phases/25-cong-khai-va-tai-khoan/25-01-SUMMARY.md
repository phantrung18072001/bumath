---
phase: 25-cong-khai-va-tai-khoan
plan: 01
subsystem: database-and-api
tags: [supabase, auth, free-preview, rpc, validators]
requires: []
provides:
  - "lessons.is_free_preview column and anon-accessible lessons_view"
  - "resolve_login_email and get_first_free_preview_lesson SECURITY DEFINER RPCs"
  - "Centralized src/lib/api/auth.ts and email/identifier validators"
  - "fetchFirstFreePreviewTarget helper in src/lib/api/lessons.ts"
key-files:
  created:
    - supabase/migrations/20261217_41_phase25_auth_and_free_preview.sql
    - src/lib/api/auth.ts
    - src/lib/api/auth.test.ts
  modified:
    - src/lib/validators.ts
    - src/lib/validators.test.ts
    - src/lib/api/lessons.ts
metrics:
  completed: 2026-12-17
---

# Phase 25 Plan 01: DB Migration, Auth API & Free-Preview Backend Summary

Added SQL migration `20261217_41_phase25_auth_and_free_preview.sql` (`is_free_preview` column, anon-safe `lessons_view`, `resolve_login_email`, `get_first_free_preview_lesson`), centralized `src/lib/api/auth.ts` (dual email/phone sign-in with legacy `@bumath.local` fallback, real-email signup, password reset/update, role routing), and `fetchFirstFreePreviewTarget` in `lessons.ts`.

## Verification

- `yarn test:fast src/lib/validators.test.ts src/lib/api/auth.test.ts`: 2/2 files, 20/20 tests passed.
- `yarn audit:api`: passed (`22/22` allowlisted, 0 new risks).
