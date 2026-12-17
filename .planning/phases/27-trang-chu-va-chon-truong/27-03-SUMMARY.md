---
phase: 27-trang-chu-va-chon-truong
plan: 03
status: complete
completed: 2026-12-17
requirements_completed: [ADM-01, SCHOOL-03, SCHOOL-05]
---

# Plan 27-03 Summary — Unified 4-Tab Admin "Trường và khoá học"

## Delivered
- **`src/components/admin/CourseFormDialog.tsx`:** Added BuMath-X `track` selector (`specialized` / `conditional` / `regular`) and `is_national_fallback` toggle.
- **`src/components/admin/AdminSchoolsTab.tsx` + `AdminSchoolsTab.test.tsx` (2 tests):**
  - Searchable + region-filterable school CRUD with active/hide toggle, comma-separated aliases (`ams, khtn`), province selector, optional per-school **benchmark score `m`** (blank = `7,0`), and many-to-many course linking for Track 1 (Chuyên Toán) & Track 2 (Toán điều kiện).
  - Supports 1-click prefill handoff from student suggestions (marking suggestion `approved` on save).
- **`src/components/admin/AdminProvincesTab.tsx`:** CRUD + active/hide toggle for 34 current Vietnam provinces, region, and many-to-many Toán thường course linking.
- **`src/components/admin/AdminSchoolSuggestionsTab.tsx`:** Review student school suggestions with 1-click *"Tạo trường"* and *"Bỏ qua"* actions.
- **`src/pages/admin/CoursesPage.tsx` + `CoursesPage.test.tsx` (14 tests):** Wired 4 tabs (`?tab=courses|schools|provinces|suggestions`) with pending suggestion badge while keeping all existing course CRUD tests green.

## Verification
- `yarn test:fast src/pages/admin/CoursesPage.test.tsx src/components/admin/AdminSchoolsTab.test.tsx`: **16/16 passed**
