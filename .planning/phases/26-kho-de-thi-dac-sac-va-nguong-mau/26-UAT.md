---
status: pending
phase: 26-kho-de-thi-dac-sac-va-nguong-mau
source:
  - .planning/phases/26-kho-de-thi-dac-sac-va-nguong-mau/26-01-SUMMARY.md
  - .planning/phases/26-kho-de-thi-dac-sac-va-nguong-mau/26-02-SUMMARY.md
  - .planning/phases/26-kho-de-thi-dac-sac-va-nguong-mau/26-03-SUMMARY.md
  - .planning/phases/26-kho-de-thi-dac-sac-va-nguong-mau/26-04-SUMMARY.md
started: 2026-12-17T02:30:00Z
updated: 2026-12-17T02:30:00Z
---

# Phase 26: Kho đề thi đặc sắc và ngưỡng màu — UAT Checklist

> **Điều kiện trước khi test:** Chạy migration [20261217_43_phase26_exam_bank_and_thresholds.sql](../../../supabase/migrations/20261217_43_phase26_exam_bank_and_thresholds.sql) trên Supabase (SQL Editor hoặc CLI) để tạo bảng `exam_bank_papers`, `saved_exam_papers`, `score_thresholds`, cột `profiles.tuition_status`, `has_active_tuition()`, và 2 bucket `exam-bank-papers` / `exam-bank-solutions`.

## Tests

### 1. Quản trị đăng đề nhanh, sửa & ẩn đề (`/quan-tri/kho-de`)
- **Expected:** Admin đăng nhập vào `/quan-tri/kho-de`, bấm *"Đăng đề mới"*, nhập tiêu đề, trường, chọn tỉnh (34 tỉnh/thành), năm, loại đề (`Chuyên Toán` / `Toán điều kiện` / `Thi thử` / `Học sinh giỏi`), chọn PDF đề + PDF lời giải → lưu dưới 1 phút. Đề mới hiện ngay với nhãn `Mới` và `Đang hiện`; bấm *Sửa* cập nhật được thông tin; bấm *Ẩn đề* đổi sang `Đang ẩn` và biến mất khỏi `/kho-de`.
- **Result:** pending

### 2. Khách & học viên xem kho đề, tìm không dấu, lọc & nhãn đếm đề mới (`/kho-de`)
- **Expected:** Mở `/kho-de` khi chưa đăng nhập thấy Public Header + Footer; đề mới nhất ở trên, đề tạo trong 7 ngày có nhãn `Mới`. Gõ không dấu (ví dụ `"khoa hoc tu nhien"` hoặc `"ha noi"`) + lọc theo Tỉnh, thành và Loại đề cho ra đúng đề. Khi đăng nhập học viên, thanh trên `AppTopBar` hiện đúng số đếm `N đề mới` (7 ngày gần nhất).
- **Result:** pending

### 3. Khách & tài khoản miễn phí bị chặn tải PDF và lời giải (`BANK-03`)
- **Expected:** Ở trạng thái khách hoặc tài khoản `tuition_status = 'free'`:
  - Bấm *Xem nhanh* mở được đề trong modal khung đề giấy (`#toolbar=0&navpanes=0`), chuyển sang tab *Lời giải chi tiết* thấy thẻ khoá với mèo Abu và nút mời đăng ký / đóng học phí.
  - Bấm *Tải PDF* mở hộp thoại mời đăng ký / đóng học phí (không tải được tệp).
  - Kiểm tra Storage/RLS: truy cập trực tiếp đường dẫn / gọi signed URL vào bucket `exam-bank-solutions` bằng token khách hoặc tài khoản miễn phí bị Supabase Storage/RLS từ chối (`403` / `400`).
- **Result:** pending

### 4. Học viên đã đóng học phí xem lời giải, tải PDF & lưu đề (`/kho-de`)
- **Expected:** Với tài khoản học viên có `tuition_status = 'paid_full'` hoặc `'installment_1_active'` còn hạn (hoặc `user_packages` fallback):
  - Bấm *Xem nhanh* xem được cả tab *Đề thi* và *Lời giải chi tiết* + chỉnh zoom `85% / 100% / 125%`.
  - Bấm *Tải PDF* tải được tệp PDF về máy.
  - Bấm *Lưu* lưu đề vào danh sách; lọc tab *"Đề đã lưu"* hiển thị đúng các đề đã lưu và giữ nguyên sau khi F5.
- **Result:** pending

### 5. Quản trị cấu hình ngưỡng màu và mẫu câu (`/quan-tri/nguong-mau`)
- **Expected:** Mở `/quan-tri/nguong-mau` thấy đủ 4 mức (`<50%`, `50–<65%`, `65–<80%`, `≥80%`) với cặp màu khoá chuẩn WCAG. Sửa nhãn, biểu cảm Abu, câu khuyên, mẫu câu Chuyên Toán / Toán thường (`{ratio}`) → thẻ xem trước `BmScoreSlip` cập nhật trực tiếp. Bấm *Lưu cấu hình* → F5 đọc lại đúng giá trị đã lưu. Bấm *Khôi phục mặc định* → khôi phục đúng bảng §5.2.
- **Result:** pending

## Summary

total: 5
passed: 0
issues: 0
pending: 5
skipped: 0
blocked: 0
