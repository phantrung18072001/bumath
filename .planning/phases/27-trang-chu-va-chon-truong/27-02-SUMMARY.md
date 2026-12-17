---
phase: 27-trang-chu-va-chon-truong
plan: 02
status: complete
completed: 2026-12-17
requirements_completed: [HOME-01, HOME-02, SCHOOL-01, SCHOOL-02, SCHOOL-03, SCHOOL-04]
---

# Plan 27-02 Summary — Student 4-Tile Home & School/Province Picker

## Delivered
- **`src/pages/student/HomePage.tsx` + `HomePage.test.tsx` (3 tests):**
  - Welcome strip (`HOME-01`): waving Abu, short display name, target school + `/muc-tieu` link, D-04 resume button, and live tuition pill (`deriveTuitionPill`).
  - 2×2 full-tile clickable `BmTile` grid (`HOME-02`): 2 orange-grid curriculum tiles (Chuyên Toán, Toán điều kiện/Toán thường) + 2 white live-status shortcut tiles (Thi thử + Kho đề đặc sắc wired to `useShellStatus`).
- **`src/pages/student/SchoolPickerPage.tsx` + `SchoolPickerPage.test.tsx` (3 tests):**
  - Supports `/chon-truong/chuyen-toan` and `/chon-truong/toan-dieu-kien` (with segmented toggle *Toán điều kiện vào trường chuyên* / *Toán thường theo tỉnh, thành* per `SCHOOL-04`).
  - Instant accent-insensitive & alias search (`ams`, `khtn`, `le hong phong`) + region pills (`Cả nước`, `Miền Bắc`, `Miền Trung`, `Miền Nam`) per `SCHOOL-01`.
  - Clickable school/province cards with lesson count, target badge, `setStudentTarget` RPC persistence + `refreshProfile()`, and D-01/D-02 smart-routing + national fallback toast (`SCHOOL-02`).
  - Empty state with Abu wearing glasses (`focus`), *"Học khoá chung toàn quốc"*, and *"Đề xuất thêm trường này"* modal saving to `school_suggestions` (`SCHOOL-03`).

## Verification
- `yarn test:fast src/pages/student/HomePage.test.tsx src/pages/student/SchoolPickerPage.test.tsx`: **6/6 passed**
