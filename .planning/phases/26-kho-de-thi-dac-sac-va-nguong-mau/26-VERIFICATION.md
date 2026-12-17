---
phase: 26-kho-de-thi-dac-sac-va-nguong-mau
verified: 2026-12-17T02:27:00Z
status: awaiting_uat
score: 5/5 automated requirements verified; 5 human UAT cases pending
---

# Phase 26: Kho đề thi đặc sắc và ngưỡng màu — Verification Report

**Phase Goal:** Học sinh tìm, xem nhanh, tải và lưu đề thi đặc sắc vào 10; khách chỉ xem đề, học viên đã đóng học phí được tải PDF và xem lời giải; quản trị đăng đề nhanh và cấu hình ngưỡng màu, mẫu câu.

## Requirement & Decision Coverage

| Requirement / Decision | Automated Evidence | Status |
|---|---|---|
| `BANK-01` + `D-03` (Mới nhất ở trên, nhãn `Mới` 7 ngày, tìm không dấu, lọc 34 tỉnh & 4 loại đề, đếm đề mới trên thanh trên) | `src/lib/constants/provinces.ts`, `src/lib/constants/provinces.test.ts`, `src/lib/api/exam-bank.ts`, `src/lib/api/exam-bank.test.ts`, `src/lib/hooks/useShellStatus.ts`, `src/pages/ExamBankPage.tsx`, `src/pages/ExamBankPage.test.tsx`, `20261217_43_phase26_exam_bank_and_thresholds.sql` (`count_new_exam_bank_papers`) | ✅ Automated passed (pending UAT #2) |
| `BANK-02` + `D-01` (Xem nhanh khung đề giấy, Tải PDF, Lưu & danh sách đề đã lưu) | `src/components/exam-bank/ExamBankQuickViewModal.tsx`, `src/pages/ExamBankPage.tsx`, `src/pages/ExamBankPage.test.tsx`, `saved_exam_papers` table + RLS | ✅ Automated passed (pending UAT #3, #4) |
| `BANK-03` + `D-01` + `D-02` (Khách & miễn phí chỉ xem đề; tải PDF & lời giải chỉ mở cho học viên đóng học phí qua Storage/RLS) | `20261217_43_phase26_exam_bank_and_thresholds.sql` (`profiles.tuition_status`, `has_active_tuition()`, `exam_bank_papers_view`, private bucket `exam-bank-solutions` restricted to `has_active_tuition()`), `ExamBankPage.test.tsx` | ✅ Automated passed (pending UAT #3, #4) |
| `BANK-04` (Quản trị đăng đề nhanh <1p, sửa, ẩn/hiện, xoá) | `src/pages/admin/ExamBankAdminPage.tsx`, `src/pages/admin/ExamBankAdminPage.test.tsx`, `src/lib/api/exam-bank.ts` | ✅ Automated passed (pending UAT #1) |
| `ADM-03` + `D-04` (Cấu hình 4 ngưỡng màu, nhãn, Abu sticker, mẫu câu & xem trước trực tiếp) | `20261217_43_phase26_exam_bank_and_thresholds.sql` (`score_thresholds`), `src/lib/api/score-thresholds.ts`, `src/lib/api/score-thresholds.test.ts`, `src/pages/admin/ThresholdsAdminPage.tsx`, `src/pages/admin/ThresholdsAdminPage.test.tsx` | ✅ Automated passed (pending UAT #5) |

## Automated Gate Results

- `yarn ci:local` (Node v22.23.2):
  - ESLint: `0 errors`, `12 warnings` (pre-existing)
  - Vitest: `66 passed (66)` test files, `406 passed | 20 todo (426)` tests
  - `vite build`: built cleanly in `2.51s`
- `yarn audit:api`: passed (`22 total, 22 allowlisted`)
- `yarn audit:bundle:public`: passed (`Public bundle audit passed: no forbidden heavy vendor preloads found.`)

## Pending Human Action

1. Apply [20261217_43_phase26_exam_bank_and_thresholds.sql](../../../supabase/migrations/20261217_43_phase26_exam_bank_and_thresholds.sql) on Supabase.
2. Execute the 5 manual checks in [26-UAT.md](./26-UAT.md) before marking Phase 26 Complete.
