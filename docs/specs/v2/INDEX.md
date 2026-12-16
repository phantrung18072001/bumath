# Spec v2 INDEX — BuMath-X (Bản 2)

> **Mã tài liệu:** SRS-LMS-MATH-2026 v2.0 (PO chốt toàn bộ ngày 2026-12-16)  
> **Quy tắc đọc cho AI:** Chỉ đọc đúng **1–2 file** khớp với Phase đang làm bên dưới. Không đọc `docs/specs/archive/` hay `docs/archive/` trừ khi được yêu cầu rõ ràng.

## Bảng định tuyến theo Phase (Phases 23–32)

| Phase | Phạm vi | File spec cần đọc | Ghi chú workflow (`config.json`) |
|---|---|---|---|
| **Phase 23** | Theme bản 2 & mèo Abu giữ chỗ | `05-design-system.md` | Đã chạy 10/11; chờ duyệt 23-11 |
| **Phase 24** | Khung chung, logo BuMath-X, nút nổi Hỗ trợ, 404 v2 | `01-overview-roles-layout.md`, `05-design-system.md` | `research: false` (layout rõ sẵn) |
| **Phase 25** | Công khai & tài khoản (thuần vào 10, bỏ duyệt tay) | `01-overview-roles-layout.md`, `05-design-system.md` | `research: false` |
| **Phase 26** | Kho đề đặc sắc & cấu hình ngưỡng màu | `04-exam-bank-payment.md` (§4.11), `03-exam-goal-scoring.md` (§5.2) | `research: false` |
| **Phase 27** | Trang chủ 4 ô & Chọn trường/tỉnh | `02-home-school-learn-qa.md` (§4.2–§4.3) | `research: false` |
| **Phase 28** | Học bài (Video dài/ngắn AI), Hồ sơ & Mục tiêu | `02-home-school-learn-qa.md` (§4.4), `03-exam-goal-scoring.md` (§4.10), `06-architecture-api-nfr.md` (§5.6) | `research: false` |
| **Phase 29** | Hỏi đáp dưới video dài (nâng cấp `lesson_chat_messages`) | `02-home-school-learn-qa.md` (§4.5, §5.7), `03-exam-goal-scoring.md` (§4.13) | `research: false` |
| **Phase 30** | Thi thử tự luận linh hoạt, QR điện thoại, chấm điểm, mục tiêu | `03-exam-goal-scoring.md`, `06-architecture-api-nfr.md` (§8.2–§8.3) | Bật `research: true` khi plan (QR/clock/server upload) |
| **Phase 31** | Thanh toán 2 đợt & Webhook SePay | `04-exam-bank-payment.md` (§4.12, §5.4), `06-architecture-api-nfr.md` (§8.3) | **GATE:** Nhắc PO chốt flow/design trước; bật `research: true` |
| **Phase 32** | Mèo Abu SVG→WebP, `/huong-dan` mới, dọn v1 & clear data | `05-design-system.md` (§7.6), `docs/specs/current-vs-v2-gap-analysis.md` | `research: false` |

## Tài liệu liên quan

- Tổng hợp chênh lệch bản 1 vs bản 2 & quyết định chi tiết: `docs/specs/current-vs-v2-gap-analysis.md`
- Bản gốc đầy đủ (chỉ dùng tham chiếu lịch sử, không tự ý nạp): `docs/specs/archive/system_version2-full.md`

## Tóm tắt 16 quyết định đã chốt (Mục 9)

| **\#** | **Câu hỏi** | **Phương án mặc định trong bản thảo** | **Quyết định của chủ dự án** |
| --- | --- | --- | --- |
| 1 | Nội dung 4 ô trang chủ | Hai ô nội dung và hai ô lối tắt (thi thử, kho đề) | **Đồng ý mặc định** (2 ô nội dung vào 10 + 2 ô lối tắt; thêm nút nổi Hỗ trợ Zalo/FB) |
| 2 | Học phí từng đợt. Có cho đóng đủ một lần không | 2.000.000đ mỗi đợt. Có cho đóng đủ một lần | **Đồng ý mặc định** (lưu giá đợt & hạn 20 ngày trong cấu hình admin) |
| 3 | Một tài khoản dùng trong phạm vi nào | Cả hai nội dung, mọi trường, đổi trường mục tiêu tự do | **Đồng ý mặc định** (cả 2 nội dung, mọi trường/tỉnh, đổi trường tự do) |
| 4 | Quá hạn 20 ngày chưa đóng đợt 2 | Giữ nửa đã mở. Tạm khoá nửa sau và thi thử | **Đồng ý mặc định** (+ admin gia hạn tay ngày hết hạn cho từng học sinh) |
| 5 | Tài khoản mới đóng đợt 1 có được thi thử không | Có, nếu còn trong hạn 20 ngày | **Đồng ý mặc định** (đơn giản theo bản 2) |
| 6 | Hình thức thi thử | Tự luận, 150 phút, 5 câu, chụp bài để nộp | **Giữ tự luận + nộp ảnh/QR + 10p**, nhưng **không cố định 150 phút** (admin/GV cấu hình số phút, số câu) |
| 7 | Có tách đề thi thử theo hai nội dung không. Thời gian bài Toán điều kiện | Có tách. Hình minh hoạ mới vẽ đề Chuyên Toán | **Có tách** (*Chuyên Toán* / *Toán điều kiện*); thời gian từng đợt do admin/GV tự cấu hình |
| 8 | Khung giờ mở mỗi đợt | 08:00 thứ Bảy đến 22:00 Chủ nhật. Mỗi người một lần | **Không cố định 3 đợt/khung giờ cứng**: admin/GV chủ động tạo đợt & cấu hình giờ mở–đóng; mỗi người 1 lượt |
| 9 | Mốc 7 điểm dùng chung hay theo trường | Dùng chung 7,0. Cho phép đặt riêng từng trường | **Đồng ý mặc định** (dùng chung 7,0; có ô tuỳ chọn đặt riêng trên từng trường) |
| 10 | Toán thường chọn theo tỉnh, thành thay vì theo trường | Có | **Đồng ý mặc định** (kèm địa giới hành chính hiện hành) |
| 11 | Kho đề: ai được xem | Ai cũng xem đề. Lời giải và tải PDF dành cho học viên | **Đồng ý mặc định** (học viên đã đóng học phí mới tải PDF & xem lời giải) |
| 12 | Mèo Abu: tệp gốc và quyền sử dụng | Dùng bản vẽ thay thế cho tới khi có tệp gốc | **Tự vẽ SVG hoàn chỉnh 5 biểu cảm theo phong cách bản 2 và xuất WebP** (Phase 32) |
| 13 | Tên thương hiệu, logo, thông tin ngân hàng, kênh Zalo hỗ trợ | Tên tạm trong bản thảo chưa chốt. Các ô ngân hàng đang để trống | **Chốt thương hiệu "BuMath-X"** (config tập trung); Zalo/Facebook/ngân hàng cấu hình trong admin trước go-live |
| 14 | Cách nhận học phí | Chuyển khoản qua mã QR, tự đối soát. Quản trị duyệt tay khi cần | **VietQR + webhook SePay** (Supabase Edge Function) + duyệt tay dự phòng *(chốt flow & design chi tiết trước Phase 31)* |
| 15 | Quy mô: số giờ video, số học sinh thi cùng lúc | Thiết kế cho 500 đến 1.000 học sinh thi cùng lúc | **Giữ mục tiêu 500–1.000 HS thi cùng lúc** (tối ưu vận hành ở v5.0) |
| 16 | Cam kết trả lời hỏi đáp | Câu gửi trước 12:00 thứ Sáu được trả lời trước 22:00 Chủ nhật | **Không ràng buộc mốc cuối tuần**: giảng viên trả lời lúc nào rảnh; nhãn `Chờ trả lời` / `Đã trả lời` |
