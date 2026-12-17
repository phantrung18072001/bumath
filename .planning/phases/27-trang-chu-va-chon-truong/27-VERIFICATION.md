# Phase 27 Verification — Trang chủ và chọn trường

**Verified:** 2026-12-17
**Branch:** `gsd/phase-27-home-and-school-picker`
**Status:** Automated checks PASSED — awaiting human UAT (`27-UAT.md`)

## Automated Gates

| Check | Result | Details |
|---|---|---|
| `yarn lint` | ✅ PASS | 0 errors (13 pre-existing/non-blocking warnings) |
| `yarn test` | ✅ PASS | **73/73 test files passed** (`437 passed`, `20 todo`) |
| `yarn build` | ✅ PASS | Built in `2.87s` |
| `yarn audit:api` | ✅ PASS | 0 non-allowlisted findings (all queries bounded + explicit columns) |
| `yarn audit:bundle:public` | ✅ PASS | No forbidden heavy vendor preloads on public routes |

## Requirements Coverage

| Req ID | Deliverable | Verified By |
|---|---|---|
| **HOME-01** | Welcome strip (`Abu` waving, short name, target school + `/muc-tieu` link, D-04 resume CTA, tuition pill) | `src/pages/student/HomePage.test.tsx`, `src/lib/api/home.test.ts` |
| **HOME-02** | 4 full-tile clickable `BmTile` cards (2 orange grid curriculum + 2 white live status from `useShellStatus`) | `src/pages/student/HomePage.test.tsx` |
| **SCHOOL-01** | Instant accent-insensitive + alias search (`ams`, `khtn`, `le hong phong`) & region filter pills | `src/lib/api/schools.test.ts`, `src/pages/student/SchoolPickerPage.test.tsx` |
| **SCHOOL-02** | School/province cards with lesson count, target badge, `set_student_target` RPC + smart-routing | `src/lib/api/schools.test.ts`, `src/pages/student/SchoolPickerPage.test.tsx` |
| **SCHOOL-03** | Empty state with Abu wearing glasses (`focus`), *"Học khoá chung toàn quốc"*, & *"Đề xuất thêm trường này"* modal → `school_suggestions` | `src/pages/student/SchoolPickerPage.test.tsx`, `src/lib/api/schools.test.ts` |
| **SCHOOL-04** | Track 2 segmented toggle (*Toán điều kiện vào trường chuyên* / *Toán thường theo tỉnh, thành*) | `src/pages/student/SchoolPickerPage.test.tsx` |
| **SCHOOL-05** | DB tables `provinces` (34 seeded) + `schools` (22 seeded) + full RLS + admin CRUD | `supabase/migrations/20261217_45_phase27_schools_provinces_and_home.sql`, `AdminSchoolsTab.test.tsx` |
| **ADM-01** | 4-tab `/quan-tri/khoa-hoc` (`courses`, `schools`, `provinces`, `suggestions`), optional benchmark score `m` (blank = `7,0`), many-to-many course linking | `src/pages/admin/CoursesPage.test.tsx`, `src/components/admin/AdminSchoolsTab.test.tsx` |

## DB Migration Checklist
Before running human UAT against Supabase, apply migration:
- `supabase/migrations/20261217_45_phase27_schools_provinces_and_home.sql`
