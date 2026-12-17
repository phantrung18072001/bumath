---
phase: 27-trang-chu-va-chon-truong
plan: 04
status: complete
completed: 2026-12-17
requirements_completed: [HOME-01, HOME-02, SCHOOL-01, SCHOOL-02, SCHOOL-03, SCHOOL-04, SCHOOL-05, ADM-01]
---

# Plan 27-04 Summary — App Wiring, Audits & Verification Docs

## Delivered
- **`src/lib/config/navigation.ts`:** Registered `/chon-truong` in `STUDENT_SHELL_PREFIXES`.
- **`src/App.tsx`:** Wired lazy-loaded `/trang-chu` (`HomePage`) and `/chon-truong/:track` (`SchoolPickerPage`).
- **`src/pages/student/CoursesPage.tsx`:** Added optional `?school=`, `?province=`, `?track=` query filter support with dismissible target filter pill (supports D-01 multi-course smart routing).
- **Verification & UAT Artifacts:** Created `27-VERIFICATION.md` and `27-UAT.md` (awaiting human UAT sign-off before marking Phase 27 Complete in `STATE.md`/`ROADMAP.md`/`REQUIREMENTS.md`).

## Verification
- `yarn ci:local` (`lint` + `test` + `build`): **PASSED** — 0 lint errors, 73/73 test files passed (437 passed, 20 todo), production build succeeded in 2.87s.
- `yarn audit:api`: **PASSED** — 0 non-allowlisted findings.
- `yarn audit:bundle:public`: **PASSED** — no forbidden heavy vendor preloads.
