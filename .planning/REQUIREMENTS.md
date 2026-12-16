# Requirements: BuMath-X LMS v4.0 (Bản 2)

**Defined:** 2026-12-16
**Core Value:** Học sinh có thể tự học theo tiến độ và nhận phản hồi cụ thể từ giảng viên trên từng bài làm
**Nguồn:** `docs/specs/v2/INDEX.md` (các phần tách gọn từ SRS-LMS-MATH-2026 v2.0; bản gốc tại `docs/specs/archive/system_version2-full.md`) + `docs/specs/image/system_version2/` + quyết định PO cho 17 câu hỏi trong `docs/specs/current-vs-v2-gap-analysis.md` (đã chốt ngày 2026-12-16)

Phạm vi v4.0: chuyển hẳn sang sản phẩm **BuMath-X (Bản 2)** chỉ ôn thi vào lớp 10 (Chuyên Toán & Toán điều kiện), toàn bộ 59 yêu cầu v4.0 (bao gồm Thi thử tự luận linh hoạt, Thanh toán SePay webhook và Hoàn thiện ra mắt) đã được map vào Phases 23–32 (phần vận hành Phase 22 chuyển sang v5.0). Công nghệ giữ nguyên (Vite + React + Supabase).

## v4.0 Requirements

### Theme (§7)

- [x] **THEME-01**: Toàn bộ token màu bản 2 (Cam Abu #FF7A1A, Cam đậm, Cam nhạt, nền #FFF7EE, Mực, Mực nhạt, Viền, Xám ấm, Xanh bảng, Đỏ/Vàng/Xanh lá kèm nền và chữ, mực chấm đỏ) thay theme cũ; chỉ chế độ sáng, bỏ dark mode
- [x] **THEME-02**: Font Baloo 2 (tiêu đề), Be Vietnam Pro (thân), Times New Roman (đề thi), Patrick Hand (điểm, lời phê) theo thang cỡ §7; KaTeX giữ nạp lười
- [x] **THEME-03**: Thang khoảng cách 4–36px, bo góc 22/18/12, viền mực 2px + bóng cứng 3–6px cho phần tử nhấn, nền giấy kẻ ô; nút cao ≥44px
- [x] **THEME-04**: 17 component bản 2 với đủ trạng thái (§7.5), dựng trên shadcn/Radix; chữ trên nền Cam Abu luôn màu mực
- [x] **THEME-05**: Component mèo Abu 5 biểu cảm (`ABU_ART` giữ chỗ trong Phase 23; hoàn thiện bộ SVG → WebP chính thức ở `LAUNCH-01`) và thương hiệu **"BuMath-X"** dùng config tập trung
- [x] **THEME-06**: Đạt yêu cầu truy cập §7.7 (tương phản, focus, giảm chuyển động)
- [ ] **THEME-07**: Trang 404 theme bản 2 (làm từ Phase 24) và dọn gỡ bỏ hoàn toàn các màn/route/CSS lớp cũ không còn giữ (lớp 7–8, gói học `/quan-tri/goi-hoc`, bài tập về nhà `/quan-tri/bai-nop`, đề trắc nghiệm cũ, tài liệu lớp 7–8 `/tai-lieu` & `/quan-tri/tai-lieu`, form tư vấn Google Sheets) ở Phase 32

### Khung chung (§4.1, §4.14)

- [ ] **LAYOUT-01**: Thanh trên 62px nền Cam Abu, viền dưới 2px, dính khi cuộn: logo **"BuMath-X"** + Abu, "Các đề thi đặc sắc trên cả nước" có nhãn đếm đề mới 7 ngày (dưới 720px rút gọn), chuông, tài khoản (mã học sinh, trường mục tiêu)
- [ ] **LAYOUT-02**: Cột trái 264px: thẻ cam "Thi thử định kỳ, mô phỏng thực chiến" trên cùng (trạng thái động theo đợt thi sắp/đang mở), Trang chủ, Khoá học của tôi, Mục tiêu và kết quả, Câu hỏi của tôi, Thanh toán
- [ ] **LAYOUT-03**: Responsive: ≥1024 có cột trái, nội dung tối đa 1120px; 720–1023 thanh đáy 5 mục (Thi thử nổi giữa); <720 một cột; <480 chỉ đầu mèo. Giữ quy tắc không tràn viewport
- [ ] **LAYOUT-04**: Khung quản trị và tổ chấm dùng cùng theme; menu theo §3.1 khu nội bộ (gỡ bỏ các mục cũ không giữ: bài nộp bài tập, gói học, tài liệu lớp 7–8)
- [ ] **LAYOUT-05**: Nút nổi **"Hỗ trợ"** góc dưới phải: bấm vào hiện popup **Chat Zalo** + **Facebook trang chủ** theo theme bản 2; SĐT/link lấy từ config chung; tự ẩn khi vào phòng thi tập trung

### Công khai và tài khoản

- [ ] **AUTH-01**: Đăng nhập theo theme mới, giữ luồng hiện có
- [ ] **AUTH-02**: Quên mật khẩu: gửi email đặt lại và trang đặt mật khẩu mới (Supabase Auth)
- [ ] **AUTH-03**: Đăng ký theo theme mới (thêm bước xác nhận phụ huynh đồng ý theo bản 2); **bỏ bước admin duyệt tài khoản** — đăng ký xong vào ngay ở mức miễn phí, quyền học & thi dựa theo trạng thái học phí
- [ ] **PUB-01**: Landing thiết kế lại hoàn toàn theo bản 2 thuần **BuMath-X — ôn thi vào 10** (Abu, cam trắng, học phí 4.000.000đ chia 2 đợt; bỏ khối lớp 7–8, bỏ bảng giá 6 gói, bỏ form tư vấn Google Sheets vì đã có `LAYOUT-05`)
- [ ] **PUB-02**: Trang giới thiệu theo theme mới, nội dung thuần ôn thi vào 10
- [ ] **PUB-03**: Học thử: khách xem được bài học thử miễn phí không cần đăng nhập, có lời mời đăng ký (FR-12)

### Trang chủ và chọn trường (FR-01)

- [ ] **HOME-01**: Dải chào: Abu vẫy tay, tên học sinh, trường mục tiêu, nút học tiếp đúng bài đang xem dở
- [ ] **HOME-02**: 4 ô: ô 1 "Ôn thi Chuyên Toán từ A–Z" và ô 2 "Ôn thi Toán điều kiện, Toán thường" (nền cam kẻ ô) sang chọn trường của nội dung đó; ô 3 thi thử và ô 4 kho đề là lối tắt có trạng thái sống; cả ô là vùng bấm
- [ ] **SCHOOL-01**: Ô nhập tên trường lọc ngay khi gõ, nhận không dấu và viết tắt ("ams", "khtn"), dưới 300ms; lọc theo miền
- [ ] **SCHOOL-02**: Mỗi trường là một thẻ (tên, tỉnh thành, số video); bấm vào khoá của trường và đặt làm trường mục tiêu
- [ ] **SCHOOL-03**: Không tìm thấy: Abu đeo kính + "Học khoá chung toàn quốc" và "Đề xuất thêm trường này" (lưu đề xuất cho quản trị)
- [ ] **SCHOOL-04**: Nội dung 2 có công tắc "Toán điều kiện vào trường chuyên" (chọn trường) / "Toán thường theo tỉnh, thành" (chọn tỉnh)
- [ ] **SCHOOL-05**: Dữ liệu tỉnh/thành (theo địa giới hiện hành) và trường lưu trong DB (seed 22 trường mẫu để dev/test), quản trị CRUD được đầy đủ để nạp danh sách thật sau bước clear data

### Học bài (FR-02)

- [ ] **LEARN-01**: Khoá học của tôi theo theme mới, có tiến độ
- [ ] **LEARN-02**: Trang học bài hai cột: video + hỏi đáp bên trái, danh sách bài 360px dính bên phải; trạng thái đã học / đang xem (% đã xem) / khoá
- [ ] **LEARN-03**: Hai thẻ "Video dài" và "Video ngắn AI", mỗi thẻ có tiến độ riêng; khoá nào chưa có video ngắn AI thì tự ẩn tab; thẻ video ngắn AI không có hỏi đáp mà chỉ sang video dài cùng chuyên đề; DB đặt sẵn `source_lesson_id` + `status (draft/published)` cho luồng AI tự sinh dài hạn
- [ ] **LEARN-04**: Nhớ vị trí đang xem; xem từ 85% thời lượng tính là đã học
- [ ] **LEARN-05**: Khung video có mờ nước mã học sinh + số điện thoại trôi bốn góc, tốc độ 0,75x–2x; giữ VideoPlayer và che URL hiện có
- [ ] **PROF-01**: Hồ sơ theo theme mới: mã học sinh, trường mục tiêu, trạng thái học phí (gắn đầy đủ trạng thái 2 đợt khi hoàn thành Phase 31)

### Hỏi đáp dưới video dài (FR-03, §4.5, §4.13)

- [ ] **QA-01**: Nâng cấp trực tiếp `lesson_chat_messages` thành hỏi đáp: ô câu hỏi + đính kèm tối đa 3 tệp JPG/PNG/WebP/PDF, mỗi tệp 5MB; điện thoại mở máy ảnh/thư viện; giới hạn 5 câu/10 phút; lỗi nói rõ cách sửa
- [ ] **QA-02**: Ô "Gắn mốc mm:ss của video" bật sẵn; bấm mốc tua video tới đó
- [ ] **QA-03**: Nhãn **`Chờ trả lời`** / **`Đã trả lời`** (không ràng buộc mốc cuối tuần; giảng viên trả lời bất cứ lúc nào rảnh; ghi chú nhẹ *"Giảng viên sẽ giải đáp sớm nhất có thể."*), câu trả lời nền xanh nhạt ngay dưới; học sinh nhận thông báo chuông
- [ ] **QA-04**: Công khai cho học viên cùng bài; học sinh xoá câu của mình, trợ giảng ẩn tin rác
- [ ] **QA-05**: Trang "Câu hỏi của tôi": mọi câu đã hỏi, trạng thái, bộ lọc, lối về đúng bài và mốc
- [ ] **QA-06**: Tổ chấm "Hỏi đáp chờ trả lời": gom mọi câu chưa trả lời kèm tên bài và mốc, lọc theo bài và tuần, gõ công thức, chèn ảnh, khoá mềm khi một trợ giảng đang mở; trả lời xong câu rời hàng chờ
- [ ] **QA-07**: Tận dụng schema & realtime của `lesson_chat_messages` hiện có; dữ liệu test cũ được dọn sạch ở `LAUNCH-03`

### Mục tiêu và kết quả (FR-10)

- [ ] **GOAL-01**: Thẻ mục tiêu: trường mục tiêu; khi chưa có điểm hiện "Chưa có điểm thi thử" + nút "Vào thi thử"
- [ ] **GOAL-02**: Tiến độ học: số video dài và video ngắn đã học
- [ ] **GOAL-03**: Biểu đồ kết quả theo các đợt thi đã tạo (hiển thị động), bảng "Cần bao nhiêu điểm" (theo mốc `m` của trường mục tiêu hoặc mặc định `7,0`), và lịch sử thi thử

### Kho đề thi đặc sắc (FR-06)

- [ ] **BANK-01**: Danh sách đề mới nhất ở trên; lọc ô tìm không dấu, tỉnh thành, loại đề; nhãn "Mới" 7 ngày đầu
- [ ] **BANK-02**: Mỗi đề có Xem nhanh (trình bày như đề giấy), Tải PDF, Lưu; có danh sách đề đã lưu
- [ ] **BANK-03**: Quyền đã chốt theo bản 2: khách & tài khoản miễn phí chỉ xem đề; tải PDF và xem lời giải chi tiết chỉ mở cho học viên đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt), bảo vệ bằng RLS/Storage policy
- [ ] **BANK-04**: Quản trị đăng đề trong dưới một phút: tiêu đề, trường, tỉnh, năm, loại, tệp đề, tệp lời giải; sửa, ẩn

### Quản trị

- [ ] **ADM-01**: Trường và khoá học: quản lý trường/tỉnh (thêm ô tuỳ chọn **điểm mốc `m` riêng** trên từng trường, để trống mặc định `7,0`), gắn khoá với trường và nội dung (ô 1 / ô 2)
- [ ] **ADM-02**: Bài giảng trong khoá: thêm loại video (`Video dài` / `Video ngắn AI`, hỗ trợ `source_lesson_id`, `status`) và đánh dấu nửa đầu / nửa sau
- [ ] **ADM-03**: Ngưỡng màu và mẫu câu: sửa 4 mức (<50, 50–65, 65–80, ≥80), màu, nhãn, sticker, mẫu câu thông báo

### Thi thử tự luận linh hoạt (FR-04, FR-05, FR-13)

- [ ] **EXAM-01**: Sảnh thi thử hiển thị động các đợt thi do admin/giảng viên tạo (không cố định 3 đợt), tách 2 tab theo nội dung (*Chuyên Toán* / *Toán điều kiện*), đầy đủ trạng thái (sắp mở, đang mở, đang làm, chờ chấm, đã có điểm, khoá do quá hạn đợt 2); cho phép học sinh đợt 1 còn trong hạn 20 ngày dự thi; hộp nhắc 4 điều trước khi vào
- [ ] **EXAM-02**: Phòng thi tự luận với số câu và thời gian làm bài lấy theo cấu hình từng đợt (không cố định 150 phút), đồng hồ máy chủ, tự lưu nháp, đánh dấu câu, khung nộp ảnh/PDF từng câu (tối đa 6 tệp, 10MB) và **mã QR dùng một lần để chụp bài bằng điện thoại không cần đăng nhập**; hết giờ có thêm 10 phút chỉ để tải ảnh trước khi hệ thống tự thu bài
- [ ] **EXAM-03**: Phiếu báo điểm: điểm từng câu, file chấm, tỉ lệ đỗ `x ÷ m × k × 100` (số nguyên, cắt sau 1 chữ số thập phân, trần `100%`; lưu snapshot mốc `m` tại thời điểm chấm), màu theo 4 mức, sticker Abu, bảng điểm cần ở đợt tới
- [ ] **EXAM-04**: Tổ chấm chấm thi thử: xem ảnh từng câu, nhập điểm `0–10` bước `0,25`, tải file chấm, xem trước tỉ lệ học sinh sẽ nhận, trả kết quả và ghi nhật ký sửa điểm
- [ ] **EXAM-05**: Quản trị đợt thi và chi tiết đợt thi: admin/giảng viên chủ động tạo đợt thi khi sắp thi và cấu hình tên đợt, nội dung (`Chuyên Toán` / `Toán điều kiện`), khung giờ mở–đóng, thời gian làm bài (phút), số câu tự luận (mặc định 5), hệ số `k` và ngày hẹn trả điểm

### Học phí hai đợt & SePay (FR-07)

> **Cổng nhắc trước Phase 31:** Trước khi lập kế hoạch chi tiết Phase 31, nhắc PO rà lại và chốt flow + design chi tiết cho luồng SePay webhook + VietQR + duyệt tay dự phòng.

- [ ] **PAY-01**: Thanh toán hai đợt (mặc định `2.000.000đ`/đợt, tổng `4.000.000đ`; cho đóng đủ 1 lần; cấu hình giá đợt và hạn `20 ngày` trong quản trị; 1 tài khoản đã đóng học phí dùng chung cả 2 nội dung, mọi trường và đổi trường mục tiêu tự do), trang `/thanh-toan` hiện 2 bước, thanh đếm 20 ngày, băng đỏ quá hạn, mã VietQR điền sẵn 1 chạm + tích hợp **SePay webhook** vào Supabase Edge Function để tự đối soát và mở khoá tức thì
- [ ] **PAY-02**: Khoá nửa sau bài giảng và thi thử theo trạng thái đợt học phí (đợt 1 trong hạn: mở nửa đầu + cho thi thử; quá hạn 20 ngày: giữ nửa đầu, tạm khoá nửa sau với mã `403` từ máy chủ và khoá thi thử, hiện vạch khoá và hộp thoại đóng đợt 2)
- [ ] **PAY-03**: Quản trị học viên và học phí: theo dõi trạng thái 2 đợt & lịch sử giao dịch SePay, nút duyệt tay dự phòng (khi sai nội dung/thiếu tiền), và quyền **gia hạn tay ngày hết hạn đợt 2** cho từng học sinh

### Hoàn thiện ra mắt (Launch & Cleanup)

- [ ] **LAUNCH-01**: Vẽ hoàn chỉnh 5 biểu cảm mèo Abu bằng **SVG** và xuất **WebP** tối ưu thay thế toàn bộ bản giữ chỗ trong `ABU_ART`; xác nhận tên thương hiệu **"BuMath-X"** hiển thị thống nhất qua config chung
- [ ] **LAUNCH-02**: Thiết kế lại trang `/huong-dan` theo toàn bộ UI/UX thực tế của bản 2 (thực hiện sau khi các màn hình chính đã ổn định)
- [ ] **LAUNCH-03**: Kịch bản và thao tác dọn sạch toàn bộ dữ liệu test/cũ (tài khoản test, tin nhắn hỏi đáp test, đề/bài nộp cũ, gói cũ) trước go-live để sẵn sàng nạp danh sách trường chính thức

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
- **AI-SHORT-PIPE**: Luồng AI tự động tóm tắt/cắt từ video dài tạo video ngắn `draft` để giảng viên duyệt xuất bản (đã đặt sẵn `source_lesson_id` & `status` ở `LEARN-03`)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Đổi công nghệ (framework, backend) | Giữ Vite + React + Supabase, xem lại sau |
| Dark mode | Theme bản 2 chỉ có chế độ sáng |
| Khối lớp 7, 8 & 6 gói học theo lớp | Chuyển hẳn sang bản 2 (chỉ ôn thi vào lớp 10, 1 tài khoản 2 đợt) |
| Bước admin duyệt tài khoản mới | Quyền sử dụng dựa hoàn toàn vào trạng thái học phí |
| Bài tập về nhà theo bài học & đề trắc nghiệm cũ | Thay bằng hệ thống Thi thử tự luận linh hoạt bản 2 |
| Form tư vấn Google Sheets trên Landing | Bỏ hẳn, thay bằng nút nổi "Hỗ trợ" (Zalo + Facebook) |
| Tài liệu theo lớp 7–8 (`/tai-lieu` cũ) | Thay bằng Kho đề thi đặc sắc ôn thi vào 10 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| THEME-01 | Phase 23 | Complete |
| THEME-02 | Phase 23 | Complete |
| THEME-03 | Phase 23 | Complete |
| THEME-04 | Phase 23 | Complete |
| THEME-05 | Phase 23 | Complete |
| THEME-06 | Phase 23 | Complete |
| LAYOUT-01 | Phase 24 | Awaiting UAT |
| LAYOUT-02 | Phase 24 | Awaiting UAT |
| LAYOUT-03 | Phase 24 | Awaiting UAT |
| LAYOUT-04 | Phase 24 | Awaiting UAT |
| LAYOUT-05 | Phase 24 | Awaiting UAT |
| AUTH-01 | Phase 25 | Pending |
| AUTH-02 | Phase 25 | Pending |
| AUTH-03 | Phase 25 | Pending |
| PUB-01 | Phase 25 | Pending |
| PUB-02 | Phase 25 | Pending |
| PUB-03 | Phase 25 | Pending |
| BANK-01 | Phase 26 | Pending |
| BANK-02 | Phase 26 | Pending |
| BANK-03 | Phase 26 | Pending |
| BANK-04 | Phase 26 | Pending |
| ADM-03 | Phase 26 | Pending |
| HOME-01 | Phase 27 | Pending |
| HOME-02 | Phase 27 | Pending |
| SCHOOL-01 | Phase 27 | Pending |
| SCHOOL-02 | Phase 27 | Pending |
| SCHOOL-03 | Phase 27 | Pending |
| SCHOOL-04 | Phase 27 | Pending |
| SCHOOL-05 | Phase 27 | Pending |
| ADM-01 | Phase 27 | Pending |
| LEARN-01 | Phase 28 | Pending |
| LEARN-02 | Phase 28 | Pending |
| LEARN-03 | Phase 28 | Pending |
| LEARN-04 | Phase 28 | Pending |
| LEARN-05 | Phase 28 | Pending |
| PROF-01 | Phase 28 | Pending |
| GOAL-01 | Phase 28 | Pending |
| GOAL-02 | Phase 28 | Pending |
| ADM-02 | Phase 28 | Pending |
| QA-01 | Phase 29 | Pending |
| QA-02 | Phase 29 | Pending |
| QA-03 | Phase 29 | Pending |
| QA-04 | Phase 29 | Pending |
| QA-05 | Phase 29 | Pending |
| QA-06 | Phase 29 | Pending |
| QA-07 | Phase 29 | Pending |
| EXAM-01 | Phase 30 | Pending |
| EXAM-02 | Phase 30 | Pending |
| EXAM-03 | Phase 30 | Pending |
| EXAM-04 | Phase 30 | Pending |
| EXAM-05 | Phase 30 | Pending |
| GOAL-03 | Phase 30 | Pending |
| PAY-01 | Phase 31 | Pending |
| PAY-02 | Phase 31 | Pending |
| PAY-03 | Phase 31 | Pending |
| THEME-07 | Phase 32 | Pending |
| LAUNCH-01 | Phase 32 | Pending |
| LAUNCH-02 | Phase 32 | Pending |
| LAUNCH-03 | Phase 32 | Pending |

**Coverage:**
- v4.0 requirements: 59 total
- Mapped to phases: 59 ✓
- Unmapped: 0

---
*Requirements defined: 2026-12-16*
*Last updated: 2026-12-16 after confirming all PO decisions and splitting v2 spec into docs/specs/v2/INDEX.md (Phases 23–32)*
