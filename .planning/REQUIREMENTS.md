# Requirements: BuMath LMS v4.0 — BuMath bản 2

**Defined:** 2026-12-16
**Core Value:** Học sinh có thể tự học theo tiến độ và nhận phản hồi cụ thể từ giảng viên trên từng bài làm
**Nguồn:** `system_version2.md` (SRS-LMS-MATH-2026 v2.0) + `image/system_version2/`; so sánh với bản hiện tại: https://claude.ai/artifact/AG8daHfpTnx5EESSAdgwbn

Phạm vi đợt này: theme bản 2 + 21 màn hình làm được ngay (phần vận hành Phase 22 chuyển sang v5.0). 8 màn chờ PO (câu 2, 3, 9) nằm ở mục "Chờ PO chốt" và chưa map phase chi tiết. Công nghệ giữ nguyên (Vite + React + Supabase).

## v4.0 Requirements

### Theme (§7)

- [x] **THEME-01**: Toàn bộ token màu bản 2 (Cam Abu #FF7A1A, Cam đậm, Cam nhạt, nền #FFF7EE, Mực, Mực nhạt, Viền, Xám ấm, Xanh bảng, Đỏ/Vàng/Xanh lá kèm nền và chữ, mực chấm đỏ) thay theme cũ; chỉ chế độ sáng, bỏ dark mode
- [x] **THEME-02**: Font Baloo 2 (tiêu đề), Be Vietnam Pro (thân), Times New Roman (đề thi), Patrick Hand (điểm, lời phê) theo thang cỡ §7; KaTeX giữ nạp lười
- [x] **THEME-03**: Thang khoảng cách 4–36px, bo góc 22/18/12, viền mực 2px + bóng cứng 3–6px cho phần tử nhấn, nền giấy kẻ ô; nút cao ≥44px
- [x] **THEME-04**: 17 component bản 2 với đủ trạng thái (§7.5), dựng trên shadcn/Radix; chữ trên nền Cam Abu luôn màu mực
- [x] **THEME-05**: Component mèo Abu 5 biểu cảm (ảnh giữ chỗ, thay được khi có art thật)
- [x] **THEME-06**: Đạt yêu cầu truy cập §7.7 (tương phản, focus, giảm chuyển động)
- [ ] **THEME-07**: 6 màn chỉ có ở bản hiện tại (/huong-dan, /tai-lieu, /quan-tri/bai-nop, /quan-tri/bai-nop/:id, /quan-tri/goi-hoc, /quan-tri/tai-lieu) và trang 404 giữ chức năng, chỉ đổi sang theme mới

### Khung chung (§4.1, §4.14)

- [ ] **LAYOUT-01**: Thanh trên 62px nền Cam Abu, viền dưới 2px, dính khi cuộn: logo + Abu, "Các đề thi đặc sắc trên cả nước" có nhãn đếm đề mới 7 ngày (dưới 720px rút gọn), chuông, tài khoản (mã học sinh, trường mục tiêu)
- [ ] **LAYOUT-02**: Cột trái 264px: thẻ cam "Thi thử định kỳ, mô phỏng thực chiến" trên cùng (dòng trạng thái để trống/"sắp mở" đến khi có thi thử bản 2), Trang chủ, Khoá học của tôi, Mục tiêu và kết quả, Câu hỏi của tôi, Thanh toán
- [ ] **LAYOUT-03**: Responsive: ≥1024 có cột trái, nội dung tối đa 1120px; 720–1023 thanh đáy 5 mục (Thi thử nổi giữa); <720 một cột; <480 chỉ đầu mèo. Giữ quy tắc không tràn viewport trong CLAUDE.md
- [ ] **LAYOUT-04**: Khung quản trị và tổ chấm dùng cùng theme; menu theo §3.1 khu nội bộ (giữ thêm các mục chỉ có ở bản hiện tại)

### Công khai và tài khoản

- [ ] **AUTH-01**: Đăng nhập theo theme mới, giữ luồng hiện có
- [ ] **AUTH-02**: Quên mật khẩu: gửi email đặt lại và trang đặt mật khẩu mới (Supabase Auth)
- [ ] **AUTH-03**: Đăng ký theo theme mới; bước admin duyệt giữ như hiện tại đến khi PO chốt câu 5
- [ ] **PUB-01**: Landing thiết kế lại theo theme bản 2 (Abu, cam trắng); khối lớp 7–8 và bảng giá giữ nội dung hiện tại đến khi PO chốt câu 1 và câu 6
- [ ] **PUB-02**: Trang giới thiệu theo theme mới
- [ ] **PUB-03**: Học thử: khách xem được bài học thử miễn phí không cần đăng nhập, có lời mời đăng ký (FR-12)

### Trang chủ và chọn trường (FR-01)

- [ ] **HOME-01**: Dải chào: Abu vẫy tay, tên học sinh, trường mục tiêu, nút học tiếp đúng bài đang xem dở
- [ ] **HOME-02**: 4 ô: ô 1 "Ôn thi Chuyên Toán từ A–Z" và ô 2 "Ôn thi Toán điều kiện, Toán thường" (nền cam kẻ ô) sang chọn trường của nội dung đó; ô 3 thi thử và ô 4 kho đề là lối tắt có trạng thái sống; cả ô là vùng bấm
- [ ] **SCHOOL-01**: Ô nhập tên trường lọc ngay khi gõ, nhận không dấu và viết tắt ("ams", "khtn"), dưới 300ms; lọc theo miền
- [ ] **SCHOOL-02**: Mỗi trường là một thẻ (tên, tỉnh thành, số video); bấm vào khoá của trường và đặt làm trường mục tiêu
- [ ] **SCHOOL-03**: Không tìm thấy: Abu đeo kính + "Học khoá chung toàn quốc" và "Đề xuất thêm trường này" (lưu đề xuất cho quản trị)
- [ ] **SCHOOL-04**: Nội dung 2 có công tắc "Toán điều kiện vào trường chuyên" (chọn trường) / "Toán thường theo tỉnh, thành" (chọn tỉnh)
- [ ] **SCHOOL-05**: Dữ liệu trường và tỉnh lưu trong DB (seed 22 trường mẫu), quản trị sửa được; danh sách chính thức nạp khi PO gửi (câu 15)

### Học bài (FR-02)

- [ ] **LEARN-01**: Khoá học của tôi theo theme mới, có tiến độ
- [ ] **LEARN-02**: Trang học bài hai cột: video + hỏi đáp bên trái, danh sách bài 360px dính bên phải; trạng thái đã học / đang xem (% đã xem) / khoá
- [ ] **LEARN-03**: Hai thẻ "Video dài" và "Video ngắn AI", mỗi thẻ có tiến độ riêng; thẻ video ngắn AI không có hỏi đáp mà chỉ sang video dài cùng chuyên đề (nội dung video ngắn chờ câu 14)
- [ ] **LEARN-04**: Nhớ vị trí đang xem; xem từ 85% thời lượng tính là đã học
- [ ] **LEARN-05**: Khung video có mờ nước mã học sinh + số điện thoại trôi bốn góc, tốc độ 0,75x–2x; giữ VideoPlayer và che URL hiện có
- [ ] **PROF-01**: Hồ sơ theo theme mới: mã học sinh, trường mục tiêu, gói hiện có (ô học phí hai đợt làm cùng thanh toán)

### Hỏi đáp dưới video dài (FR-03, §4.5, §4.13)

- [ ] **QA-01**: Chat trong bài hiện có chuyển thành hỏi đáp: ô câu hỏi + đính kèm tối đa 3 tệp JPG/PNG/WebP/PDF, mỗi tệp 5MB; điện thoại mở máy ảnh/thư viện; lỗi nói rõ cách sửa
- [ ] **QA-02**: Ô "Gắn mốc mm:ss của video" bật sẵn; bấm mốc tua video tới đó
- [ ] **QA-03**: Nhãn "Chờ giải đáp cuối tuần" / "Đã trả lời"; câu trả lời nền xanh nhạt ngay dưới; học sinh nhận thông báo chuông
- [ ] **QA-04**: Công khai cho học viên cùng bài; học sinh xoá câu của mình, trợ giảng ẩn tin rác
- [ ] **QA-05**: Trang "Câu hỏi của tôi": mọi câu đã hỏi, trạng thái, lối về đúng bài và mốc
- [ ] **QA-06**: Tổ chấm "Hỏi đáp chờ trả lời": gom mọi câu chưa trả lời kèm tên bài và mốc, lọc theo bài và tuần, gõ công thức, chèn ảnh, khoá mềm khi một trợ giảng đang mở; trả lời xong câu rời hàng chờ
- [ ] **QA-07**: Dữ liệu chat cũ giữ nguyên làm hỏi đáp; tin đã có giảng viên trả lời tính "Đã trả lời"

### Mục tiêu và kết quả (FR-10, phần không cần điểm thi)

- [ ] **GOAL-01**: Thẻ mục tiêu: trường mục tiêu; khi chưa có điểm hiện "Chưa có điểm thi thử" + nút "Vào thi thử"
- [ ] **GOAL-02**: Tiến độ học: số video dài và video ngắn đã học

### Kho đề thi đặc sắc (FR-06)

- [ ] **BANK-01**: Danh sách đề mới nhất ở trên; lọc ô tìm không dấu, tỉnh thành, loại đề; nhãn "Mới" 7 ngày đầu
- [ ] **BANK-02**: Mỗi đề có Xem nhanh (trình bày như đề giấy), Tải PDF, Lưu; có danh sách đề đã lưu
- [ ] **BANK-03**: Quyền: học sinh xem, tải, xem lời giải; khách chỉ xem đề (theo đề xuất, đổi được bằng cấu hình khi PO chốt câu 12); tệp bảo vệ bằng RLS/Storage policy
- [ ] **BANK-04**: Quản trị đăng đề trong dưới một phút: tiêu đề, trường, tỉnh, năm, loại, tệp đề, tệp lời giải; sửa, ẩn

### Quản trị

- [ ] **ADM-01**: Trường và khoá học: quản lý trường/tỉnh, gắn khoá với trường và nội dung (ô 1 / ô 2)
- [ ] **ADM-02**: Bài giảng trong khoá: thêm loại video (dài / ngắn AI) và đánh dấu nửa đầu / nửa sau (chưa khoá theo học phí)
- [ ] **ADM-03**: Ngưỡng màu và mẫu câu: sửa 4 mức (<50, 50–65, 65–80, ≥80), màu, nhãn, sticker, mẫu câu thông báo

## Chờ PO chốt (chưa map phase)

Mở khoá khi PO trả lời câu 2, 3, 9 (và 5, 6, 7, 8, 10, 11, 13). Sẽ thêm phase (31+ của v4.0) bằng `/gsd:add-phase` khi có câu trả lời.

### Thi thử (FR-04, FR-05, FR-13)

- **EXAM-01**: Sảnh ba đợt (cuối tháng 2, 3, 4), trạng thái từng đợt — câu 3, 8, 9, 10
- **EXAM-02**: Phòng thi tự luận 150 phút + 10 phút nộp, đánh dấu câu, nộp ảnh qua QR điện thoại — câu 3, 9
- **EXAM-03**: Phiếu báo điểm: điểm, file chấm, tỉ lệ đỗ x÷7×k×100 (số nguyên, cắt 1 chữ số, tối đa 100), màu theo 4 mức, sticker Abu — câu 9, 11
- **EXAM-04**: Tổ chấm chấm thi thử: điểm 0–10 bước 0,25, xem trước tỉ lệ, trả kết quả, nhật ký sửa — câu 9
- **EXAM-05**: Quản trị đợt thi và hệ số (0,8 / 0,9 / 1,0), chi tiết đợt thi — câu 9, 10
- **GOAL-03**: Biểu đồ ba đợt, bảng "Cần bao nhiêu điểm", lịch sử thi thử — câu 11

### Học phí (FR-07)

- **PAY-01**: Thanh toán hai đợt 4.000.000đ, đợt 2 trong 20 ngày — câu 2, 6, 7, 13
- **PAY-02**: Khoá nửa sau bài giảng theo đợt học phí, vạch khoá và hộp thoại bài khoá — câu 2, 7
- **PAY-03**: Quản trị học viên và học phí, duyệt và đối soát — câu 2, 5

## v5.0 Requirements (planned, chưa map phase)

Mang sang từ Phase 22; số phase gán khi bắt đầu v5.0.

- **OPS-01**: Sentry: tạo DSN, đặt `VITE_SENTRY_DSN` trên Vercel, chạy smoke test
- **OPS-02**: Backup: tạo bucket R2 + GitHub secrets, chạy backup thật đầu tiên, diễn tập restore
- **OPS-03**: SEO: Vercel chạy `yarn build:seo`, gửi sitemap lên Search Console; cập nhật `public-routes.json` cho route công khai mới
- **OPS-04**: Security headers (CSP, HSTS, nosniff, Referrer-Policy), rà allowlist audit, chạy lại Supabase Advisor
- **OPS-05**: LHCI chạy trong `ci.yml`
- **OPS-06**: Hoàn tất 10 mục trong 22-UAT.md

## Future Requirements

- **FR-08**: Giới hạn 2 thiết bị, 1 luồng video; hiện số thiết bị ở tài khoản
- **FR-11**: Thông báo qua email, Zalo
- **FR-14**: Phúc khảo
- **FR-15**: Phòng thi làm quen trước ngày thi
- **FR-16**: Báo cáo phụ huynh qua Zalo
- **FR-17**: Xếp hạng ẩn danh, phổ điểm mỗi đợt
- **FR-18**: Ghi chú theo mốc thời gian video
- Nội dung video ngắn AI (câu 14)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Đổi công nghệ (framework, backend) | Giữ Vite + React + Supabase, xem lại sau |
| Dark mode | Theme bản 2 chỉ có chế độ sáng |
| Cổng thanh toán tự động | Ghi nhận thanh toán thủ công, như hiện tại |
| Bỏ các màn chỉ có ở bản hiện tại | Giữ chức năng, chỉ đổi theme (THEME-07) |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| THEME-01 | Phase 23 | Complete |
| THEME-02 | Phase 23 | Complete |
| THEME-03 | Phase 23 | Complete |
| THEME-04 | Phase 23 | Complete |
| THEME-05 | Phase 23 | Complete |
| THEME-06 | Phase 23 | Complete |
| THEME-07 | Phase 30 | Pending |
| LAYOUT-01 | Phase 24 | Pending |
| LAYOUT-02 | Phase 24 | Pending |
| LAYOUT-03 | Phase 24 | Pending |
| LAYOUT-04 | Phase 24 | Pending |
| AUTH-01 | Phase 25 | Pending |
| AUTH-02 | Phase 25 | Pending |
| AUTH-03 | Phase 25 | Pending |
| PUB-01 | Phase 25 | Pending |
| PUB-02 | Phase 25 | Pending |
| PUB-03 | Phase 25 | Pending |
| HOME-01 | Phase 27 | Pending |
| HOME-02 | Phase 27 | Pending |
| SCHOOL-01 | Phase 27 | Pending |
| SCHOOL-02 | Phase 27 | Pending |
| SCHOOL-03 | Phase 27 | Pending |
| SCHOOL-04 | Phase 27 | Pending |
| SCHOOL-05 | Phase 27 | Pending |
| LEARN-01 | Phase 28 | Pending |
| LEARN-02 | Phase 28 | Pending |
| LEARN-03 | Phase 28 | Pending |
| LEARN-04 | Phase 28 | Pending |
| LEARN-05 | Phase 28 | Pending |
| PROF-01 | Phase 28 | Pending |
| QA-01 | Phase 29 | Pending |
| QA-02 | Phase 29 | Pending |
| QA-03 | Phase 29 | Pending |
| QA-04 | Phase 29 | Pending |
| QA-05 | Phase 29 | Pending |
| QA-06 | Phase 29 | Pending |
| QA-07 | Phase 29 | Pending |
| GOAL-01 | Phase 28 | Pending |
| GOAL-02 | Phase 28 | Pending |
| BANK-01 | Phase 26 | Pending |
| BANK-02 | Phase 26 | Pending |
| BANK-03 | Phase 26 | Pending |
| BANK-04 | Phase 26 | Pending |
| ADM-01 | Phase 27 | Pending |
| ADM-02 | Phase 28 | Pending |
| ADM-03 | Phase 26 | Pending |

**Coverage:**
- v4.0 requirements: 46 total
- Mapped to phases: 46 ✓
- Unmapped: 0
- Chờ PO chốt (EXAM-01..05, PAY-01..03, GOAL-03): not mapped — future phases 31+ of v4.0

---
*Requirements defined: 2026-12-16*
*Last updated: 2026-12-16 after v4.0 roadmap creation (Phases 23–30)*
