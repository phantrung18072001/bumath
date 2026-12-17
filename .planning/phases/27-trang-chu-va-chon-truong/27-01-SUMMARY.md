---
phase: 27-trang-chu-va-chon-truong
plan: 01
status: complete
completed: 2026-12-17
requirements_completed: [SCHOOL-05]
---

# Plan 27-01 Summary — DB Schema, RLS, RPC & Centralized APIs

## Delivered
- **SQL Migration:** `supabase/migrations/20261217_45_phase27_schools_provinces_and_home.sql`
  - Created `public.provinces` seeded with 34 current Vietnam provinces/municipalities (`ON CONFLICT DO NOTHING`).
  - Created `public.schools` seeded with 22 sample specialized high schools, `short_aliases text[]`, and optional `benchmark_score NUMERIC(4,2)` (`NULL` = `7,0`).
  - Extended `public.courses` with `track ('specialized' | 'conditional' | 'regular')` and `is_national_fallback` (partial unique index per track).
  - Created many-to-many mapping tables `public.school_courses` and `public.province_courses`, plus `public.school_suggestions`.
  - Added `target_school_id` and `target_province_code` on `public.profiles` and `SECURITY DEFINER` RPC `public.set_student_target(p_school_id, p_province_code)`.
  - Added `ENABLE` + `FORCE ROW LEVEL SECURITY` policies across all 5 new tables.
- **Auth & Course Types:** Updated `src/types/auth.ts`, `src/contexts/AuthContext.tsx` (`refreshProfile`), and `src/lib/api/courses.ts` (`track`, `is_national_fallback`).
- **Centralized APIs & Tests:**
  - `src/lib/api/schools.ts` + `src/lib/api/schools.test.ts` (7 tests)
  - `src/lib/api/home.ts` + `src/lib/api/home.test.ts` (3 tests)

## Verification
- `yarn test:fast src/lib/api/schools.test.ts src/lib/api/home.test.ts`: **10/10 passed**
- `yarn audit:api`: **0 non-allowlisted findings**
