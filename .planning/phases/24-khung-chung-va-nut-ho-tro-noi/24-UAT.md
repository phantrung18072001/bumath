---
status: complete
phase: 24-khung-chung-va-nut-ho-tro-noi
source:
  - .planning/phases/24-khung-chung-va-nut-ho-tro-noi/24-01-SUMMARY.md
  - .planning/phases/24-khung-chung-va-nut-ho-tro-noi/24-02-SUMMARY.md
  - .planning/phases/24-khung-chung-va-nut-ho-tro-noi/24-03-SUMMARY.md
  - .planning/phases/24-khung-chung-va-nut-ho-tro-noi/24-04-SUMMARY.md
started: 2026-12-16T23:11:00Z
updated: 2026-12-16T23:46:30Z
---

## Current Test

[testing complete]

## Tests

### 1. Cold Start & V2 Splash
expected: Chạy app (`yarn dev` với Node 22). Màn hình tải ban đầu hiển thị nền `#FFF7EE`, đầu mèo Abu, chữ "BuMath-X" và spinner; không lỗi console.
result: pass

### 2. Desktop Top Bar (≥1024px / 1440px)
expected: Đăng nhập học sinh, mở `/khoa-hoc` ở `1440px`. Thanh trên cao `62px` nền Cam Abu `#FF7A1A`, viền dưới mực `2px`, cố định trên cùng; có đầu mèo Abu + "BuMath-X" dẫn về `/trang-chu`, pill "Các đề thi đặc sắc trên cả nước" dẫn về `/kho-de`, nút chuông và avatar chữ cái viết tắt nền mực.
result: pass

### 3. Account Dropdown & Bell Notification
expected: Bấm avatar mở menu thấy tên học sinh, `Mã học sinh: HS-...`, `Trường mục tiêu`, nhãn trạng thái học phí, "Hồ sơ của tôi" và "Đăng xuất" (không hiện mục quản trị với học sinh). Bấm chuông mở danh sách thông báo theme v2; nhấn `Esc` đóng popup và trả focus về nút chuông.
result: pass

### 4. Desktop Left Sidebar & Viewport NO-SCROLL (≥1024px)
expected: Cột trái `264px` cuộn độc lập (không có scrollbar kép ở body); trên cùng là thẻ cam "Thi thử định kỳ, mô phỏng thực chiến" kèm ô trạng thái động dẫn tới `/de-thi`; đủ 5 mục `Trang chủ`, `Khoá học của tôi`, `Mục tiêu và kết quả`, `Câu hỏi của tôi`, `Thanh toán` và dòng gợi ý Zalo dưới cùng; vùng nội dung chính tối đa `1120px`.
result: pass

### 5. Tablet Bottom Nav (768px / 720–1023px)
expected: Co viewport về `768px`. Cột trái ẩn, thay bằng thanh đáy 5 mục (`Trang chủ`, `Khoá học`, `Thi thử` nổi giữa, `Kết quả`, `Học phí`), vùng chạm mỗi nút ≥44px, không tràn ngang viewport.
result: pass
note: Đã tinh chỉnh căn giữa dọc đồng bộ ô icon `h-8`, icon 4 nút `20px`, vòng tròn `"Thi thử"` `32×32px`, nhãn `11px` `leading-[1.3]` sau phản hồi trực tiếp của PO.

### 6. Mobile Narrow Viewport (375px / <480px)
expected: Co viewport về `375px`. Thanh trên ẩn chữ "BuMath-X" chỉ còn đầu mèo Abu, pill đề đặc sắc rút gọn thành "Đề thi đặc sắc"; nội dung thành 1 cột không có thanh cuộn ngang; nút nổi "Hỗ trợ" nằm phía trên thanh đáy không đè lên thanh điều hướng.
result: pass

### 7. Floating "Hỗ trợ" Widget (Zalo + Facebook 61580702137180)
expected: Trên trang công khai (`/`), khu học sinh (`/khoa-hoc`) và khu quản trị (`/quan-tri/nguoi-dung`), góc dưới phải luôn có nút nổi "Hỗ trợ". Bấm vào mở hộp thoại hiện "Chat Zalo" (`0379 172 879` -> `https://zalo.me/0379172879`) và "Facebook trang chủ" (`https://www.facebook.com/profile.php?id=61580702137180`); nhấn `Esc` đóng hộp thoại và trả focus về nút "Hỗ trợ".
result: pass
note: Đã đồng bộ cả 2 nút đều 2 dòng (`Chat Zalo` + `0379 172 879`; `Facebook trang chủ` + `Fanpage BuMath-X`).

### 8. Focused Exam Room (/de-thi/:sessionId)
expected: Vào một phòng thi `/de-thi/:sessionId`. Thanh trên, cột trái, thanh đáy và nút nổi "Hỗ trợ" đều tự ẩn hoàn toàn để học sinh tập trung làm bài.
result: pass
note: Deferred cho Phase 30 — check UUID/session không tồn tại trên `/de-thi/:sessionId` để chuyển sang 404 v2 thay vì hiển thị Alert lỗi 400.

### 9. Admin & Teacher Internal Shell
expected: Đăng nhập `admin` mở `/quan-tri/nguoi-dung` và thử `teacher`: thấy thanh trên `#FF7A1A` + "BuMath-X", nhóm `Cổng tổ chấm` (`Chấm thi thử`, `Hỏi đáp chờ trả lời`, `Đợt thi và hệ số`) và `Trang quản trị` (`Học viên và học phí`, `Trường và khoá học`, `Kho đề`, `Ngưỡng màu và mẫu câu` chỉ cho admin); không còn `Gói học`, `Bài nộp`, `Tài liệu`; dưới `1024px` có nút mở drawer menu; không có scrollbar kép.
result: pass

### 10. 404 v2 Page
expected: Mở đường dẫn không tồn tại (VD `/khong-ton-tai`). Hiển thị nền `#FFF7EE`, thẻ bo góc viền mực 2px + bóng cứng, mèo Abu biểu cảm động viên, chữ `404`, "Trang không tìm thấy" và nút "Về trang chủ" dẫn đúng nơi theo vai trò.
result: pass

## Summary

total: 10
passed: 10
issues: 0
pending: 0
skipped: 0
blocked: 0

## Gaps

- Deferred to **Phase 25 (`PUB-01`)**: Phân tách tương phản rõ hơn giữa các block trên Landing `/` và thiết kế block Hero dùng hoạ tiết kẻ ô ly (`bm-grid-paper`) + logo `BuMath-X`.
- Deferred to **Phase 30 (`EXAM-02`)**: Khi `/de-thi/:sessionId` nhận ID không hợp lệ hoặc không tồn tại, hiển thị 404 v2 thay vì giữ màn phòng thi kèm Alert 400.
