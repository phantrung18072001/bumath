---
phase: 26-kho-de-thi-dac-sac-va-nguong-mau
verified: 2026-12-17T04:25:00Z
status: passed
score: 5/5 automated requirements verified; 5/5 human UAT cases passed
---

# Phase 26: Kho đề thi đặc sắc và ngưỡng màu — Verification Report

**Phase Goal:** Học sinh tìm, xem nhanh, tải và lưu đề thi đặc sắc vào 10; khách chỉ xem đề, học viên đã đóng học phí được tải PDF và xem lời giải; quản trị đăng đề nhanh và cấu hình ngưỡng màu, mẫu câu.

## Requirement & Decision Coverage

| Requirement / Decision | Evidence | Status |
|---|---|---|
| `BANK-01` + `D-03` (Mới nhất ở trên, nhãn `Mới` 7 ngày, tìm không dấu `pg_trgm` + phân trang `BmPagination`, lọc 34 tỉnh có tìm không dấu `ProvinceCombobox` & 4 loại đề, đếm đề mới trên thanh trên) | `src/lib/constants/provinces.ts`, `src/lib/api/exam-bank.ts`, `src/components/shared/ProvinceCombobox.tsx`, `src/components/shared/BmPagination.tsx`, `src/lib/hooks/useShellStatus.ts`, `src/pages/ExamBankPage.tsx`, `20261217_43_phase26_exam_bank_and_thresholds.sql`, `20261217_44_phase26_exam_bank_search_pagination.sql` | ✅ Passed (automated + human UAT #2) |
| `BANK-02` + `D-01` (Xem nhanh thống nhất qua `@react-pdf-viewer/core` + ảnh cũ tự chuyển PDF in-memory, Tải PDF, Lưu & danh sách đề đã lưu) | `src/components/exam-bank/PdfCanvasViewer.tsx`, `src/components/exam-bank/ExamBankQuickViewModal.tsx`, `src/lib/pdf/images-to-pdf.ts`, `src/pages/ExamBankPage.tsx`, `saved_exam_papers` table + RLS | ✅ Passed (automated + human UAT #3, #4) |
| `BANK-03` + `D-01` + `D-02` (Khách & miễn phí chỉ xem đề, ẩn Download/Print trên toolbar; tải PDF & lời giải chỉ mở cho học viên đóng học phí qua Storage/RLS) | `20261217_43_phase26_exam_bank_and_thresholds.sql` (`profiles.tuition_status`, `has_active_tuition()`, `exam_bank_papers_view`, private bucket `exam-bank-solutions` restricted to `has_active_tuition()`), `ExamBankPage.test.tsx` | ✅ Passed (automated + human UAT #3, #4) |
| `BANK-04` (Quản trị đăng đề nhanh <1p, chọn 1–nhiều ảnh tự gộp thành PDF, sửa giữ tệp còn lại, ẩn/hiện, xoá) | `src/pages/admin/ExamBankAdminPage.tsx`, `src/lib/pdf/images-to-pdf.ts`, `src/lib/api/exam-bank.ts`, `ExamBankAdminPage.test.tsx`, `exam-bank.test.ts` | ✅ Passed (automated + human UAT #1) |
| `ADM-03` + `D-04` (Cấu hình 4 ngưỡng màu, nhãn, Abu sticker, mẫu câu & xem trước trực tiếp `BmScoreSlip`, khôi phục mặc định §5.2) | `20261217_43_phase26_exam_bank_and_thresholds.sql` (`score_thresholds`), `src/lib/api/score-thresholds.ts`, `src/lib/api/score-thresholds.test.ts`, `src/pages/admin/ThresholdsAdminPage.tsx`, `src/pages/admin/ThresholdsAdminPage.test.tsx` | ✅ Passed (automated + human UAT #5) |

## Automated Gate Results

- `yarn lint`: `0 errors`, `12 warnings` (pre-existing)
- `yarn test --maxWorkers=2` (Node v22.23.2; needed with `--maxWorkers=2` so `Register.test.tsx` per-test `vi.resetModules()` + dynamic imports do not hit the 5000ms timeout under 8-worker contention):
  - Vitest: `68 passed (68)` test files, `419 passed | 20 todo (439)` tests
- `yarn build`: built cleanly in `2.47s`
- `yarn audit:api`: passed (`22 total, 22 allowlisted`)
- `yarn audit:bundle:public`: passed (`Public bundle audit passed: no forbidden heavy vendor preloads found.`)

## Human UAT Status

Completed (`5/5 passed` in [26-UAT.md](./26-UAT.md); migrations `20261217_43_phase26_exam_bank_and_thresholds.sql` and `20261217_44_phase26_exam_bank_search_pagination.sql` applied & verified via `supabase_mcp` on `gtdyvfsndwxaawssdhbf`).
