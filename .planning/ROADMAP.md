# Roadmap: BuMath LMS

## Milestones

- ✅ **v1.0 MVP** — Phases 1-8, 38 plans (shipped 2026-05-01) — [Archive](.planning/milestones/v1.0-ROADMAP.md)
- ✅ **v2.0 UI Refactor** — Phases 9-13, 26 plans (shipped 2026-05-03) — [Archive](.planning/milestones/v2.0-ROADMAP.md)
- ✅ **v3.0 Platform Expansion** — Phases 14-22 (Phases 14–21 complete; Phase 22 ops leftovers carried into v5.0) — [Archive](.planning/milestones/v3.0-ROADMAP.md)
- 🚧 **v4.0 BuMath-X — Bản 2** — Phases 23-32 (in progress)
- 📋 **v5.0 Vận hành production** — planned (Phase 22 leftovers: OPS-01..06)

## Phases

<details>
<summary>✅ v1.0 MVP (Phases 1–8) — SHIPPED 2026-05-01</summary>

- [x] Phase 1: Foundation (2/2 plans) — completed
- [x] Phase 2: Auth & Access Control (7/7 plans) — completed 2026-03-24
- [x] Phase 3: Course Management (6/6 plans) — completed
- [x] Phase 4: Student Learning & Submission (5/5 plans) — completed 2026-04-07
- [x] Phase 5: Grading & Notification (5/5 plans) — completed 2026-04-08
- [x] Phase 6: UX Polish (6/6 plans) — completed 2026-04-27
- [x] Phase 7: Auth & Security Fixes (5/5 plans) — completed 2026-04-29
- [x] Phase 8: Teacher Role Access (2/2 plans) — completed 2026-05-01

Full details: [.planning/milestones/v1.0-ROADMAP.md](.planning/milestones/v1.0-ROADMAP.md)

</details>

<details>
<summary>✅ v2.0 UI Refactor (Phases 9–13) — SHIPPED 2026-05-03</summary>

- [x] Phase 9: URL Standardization (7/7 plans) — completed 2026-05-01
- [x] Phase 10: Auth Pages UI (2/2 plans) — completed 2026-05-01
- [x] Phase 11: Admin List Pages (5/5 plans) — completed 2026-05-01
- [x] Phase 12: Admin Detail Pages (6/6 plans) — completed 2026-05-02
- [x] Phase 12.1: UI Fix — Error States, Typography, Touch Targets (2/2 plans) — completed 2026-05-02
- [x] Phase 13: Student Pages (4/4 plans) — completed 2026-05-03

Full details: [.planning/milestones/v2.0-ROADMAP.md](.planning/milestones/v2.0-ROADMAP.md)

</details>

<details>
<summary>✅ v3.0 Platform Expansion (Phases 14–22) — Phases 14–21 complete; Phase 22 ops leftovers carried into v5.0</summary>

- [x] Phase 14: Pricing + Access Control (6/6 plans) — completed
- [x] Phase 15: Admin UX + Audit (3/3 plans) — completed 2026-05-04
- [x] Phase 16: Lesson Tabs + Study Materials Library (4/4 plans) — completed 2026-05-07
- [x] Phase 17: In-Lesson Chat (4/4 plans) — completed 2026-05-08
- [x] Phase 18: Mock Exam System (4/4 plans) — completed 2026-05-24
- [x] Phase 19: Landing Page + Navigator + Video Abstraction (1/1 plan) — completed 2026-05-18
- [x] Phase 20: UI/UX Redesign (5/5 plans) — completed 2026-05-26
- [x] Phase 21: Tài liệu Page (4/4 plans) — completed 2026-05-26
- [~] Phase 22: Production Hardening (6/6 plans code done) — ops activation + UAT **carried into milestone v5.0**

Full details: [.planning/milestones/v3.0-ROADMAP.md](.planning/milestones/v3.0-ROADMAP.md)

</details>

### 🚧 v4.0 BuMath-X — Bản 2 (Phases 23–32)

**Milestone goal:** Đưa sản phẩm sang bản thiết kế 2.0 dưới thương hiệu **"BuMath-X"** (`docs/specs/v2/INDEX.md` + 17 quyết định PO đã chốt ngày 2026-12-16): chỉ ôn thi vào lớp 10, theme bản 2 (cam Abu, chỉ chế độ sáng), toàn bộ các màn hình bản 2 gồm Thi thử tự luận linh hoạt, Thanh toán 2 đợt qua SePay webhook, nút nổi Hỗ trợ, Mèo Abu SVG→WebP, trang Hướng dẫn thiết kế mới và dọn sạch dữ liệu test trước go-live.

**Thứ tự:** 23 (theme) là nền cho mọi phase giao diện → 24 (khung chung) → 25, 26 có thể chạy song song → 27 → 28 → 29 → 30 (thi thử linh hoạt) → 31 (thanh toán SePay — chốt flow & design trước khi làm) → 32 (hoàn thiện ra mắt & clear data).

- [x] **Phase 23: Theme bản 2 và mèo Abu** - Token màu, font, khoảng cách, 17 component, Abu 5 biểu cảm giữ chỗ, truy cập; bỏ dark mode
- [x] **Phase 24: Khung chung và nút hỗ trợ nổi** - Thanh trên cam logo "BuMath-X", cột trái 264px, thanh đáy điện thoại, khung quản trị/tổ chấm gọn theo §3.1, nút nổi "Hỗ trợ" (Zalo + Facebook), trang 404 v2
- [x] **Phase 25: Công khai và tài khoản** - Landing thuần ôn thi vào 10 (bỏ lớp 7–8, bảng giá cũ, form Google Sheets), giới thiệu, học thử cho khách, đăng nhập, đăng ký không cần admin duyệt, quên mật khẩu
- [ ] **Phase 26: Kho đề thi đặc sắc và ngưỡng màu** - Kho đề có lọc không dấu, xem nhanh, tải PDF & lời giải cho học viên đã đóng học phí (khách chỉ xem đề), quản trị đăng đề nhanh, cấu hình ngưỡng màu và mẫu câu
- [ ] **Phase 27: Trang chủ và chọn trường** - Trang chủ 4 ô, chọn trường/tỉnh có tìm không dấu, dữ liệu 22 trường mẫu + tỉnh/thành trong DB, điểm mốc `m` tuỳ chọn theo trường, quản trị trường và khoá
- [ ] **Phase 28: Học bài và mục tiêu** - Khoá học của tôi, trang học hai cột, video dài/ngắn AI (tự ẩn tab nếu chưa có, chừa `source_lesson_id`/`status`), mờ nước, nhớ vị trí; hồ sơ; mục tiêu và tiến độ
- [ ] **Phase 29: Hỏi đáp dưới video dài** - Nâng cấp `lesson_chat_messages` thành hỏi đáp có đính kèm, mốc giây, trạng thái `Chờ trả lời` / `Đã trả lời` (không ràng buộc cuối tuần); Câu hỏi của tôi; hàng chờ tổ chấm
- [ ] **Phase 30: Thi thử tự luận linh hoạt và phiếu báo điểm** - Sảnh thi động theo đợt do admin/giảng viên tạo (2 tab Chuyên Toán / Toán điều kiện), phòng thi tự luận + nộp ảnh/QR + 10p thu bài, tổ chấm 0–10 bước 0,25, phiếu báo điểm & biểu đồ mục tiêu; gỡ bài tập về nhà & đề trắc nghiệm cũ
- [ ] **Phase 31: Thanh toán hai đợt và webhook SePay** - Giá đợt & hạn 20 ngày cấu hình được, VietQR 1 chạm + webhook SePay trên Supabase Edge Function + duyệt tay dự phòng + gia hạn tay, khoá nửa sau (403) và thi thử khi quá hạn; gỡ `/quan-tri/goi-hoc` *(GATE: nhắc PO chốt chi tiết flow & design trước khi làm)*
- [ ] **Phase 32: Hoàn thiện ra mắt — Mèo Abu WebP, Hướng dẫn mới và Dọn dữ liệu** - Vẽ hoàn chỉnh 5 biểu cảm mèo Abu SVG→WebP, thiết kế lại `/huong-dan` sau cùng, dọn sạch CSS/route cũ, chạy script clear toàn bộ dữ liệu test sẵn sàng nạp trường thật & go-live

## Phase Details

### Phase 23: Theme bản 2 và mèo Abu
**Goal**: Hệ thống giao diện bản 2 (§7) sẵn sàng để mọi màn hình dùng: token, font, component và mèo Abu thay hoàn toàn theme glass/indigo cũ, chỉ chế độ sáng
**Depends on**: Nothing (first phase of v4.0)
**Requirements**: THEME-01, THEME-02, THEME-03, THEME-04, THEME-05, THEME-06
**Success Criteria** (what must be TRUE):
  1. Mở bất kỳ trang nào cũng thấy nền #FFF7EE, màu Cam Abu và mực theo §7.1; không còn công tắc hay lớp dark mode, đổi cài đặt hệ điều hành sang tối không làm đổi giao diện
  2. Tiêu đề hiện Baloo 2, thân chữ Be Vietnam Pro, mẫu đề Times New Roman và mẫu điểm/lời phê Patrick Hand đúng thang cỡ; trang công khai vẫn không nạp KaTeX
  3. Một trang mẫu component (chỉ dev/admin) hiển thị đủ 17 component §7.5 ở mọi trạng thái (thường, di chuột, bấm, focus, vô hiệu, lỗi), nút cao ≥44px, viền mực 2px + bóng cứng ở phần tử nhấn, chữ trên nền cam luôn màu mực
  4. Component Abu hiển thị được 5 biểu cảm bằng ảnh giữ chỗ và thay ảnh thật chỉ bằng đổi tệp tài nguyên
  5. Kiểm tra tương phản ≥4,5:1 cho mọi cặp chữ/nền, focus hiện rõ khi dùng bàn phím, bật "giảm chuyển động" thì hiệu ứng nhấc/lún tắt
**Plans**: 11 plans
Plans:
- [x] 23-01-PLAN.md — Token hex mirror, WCAG contrast helper + test, useHandwritingFont hook
- [x] 23-02-PLAN.md — Abu mascot: 5 SVG expressions, ABU_ART swap map, abuForRatio
- [x] 23-03-PLAN.md — Tailwind config, Google Fonts URL, index.css v2 tokens/focus/motion + drift tests
- [x] 23-04-PLAN.md — Light-only: Sonner v2, remove next-themes, strip dark: classes
- [x] 23-05-PLAN.md — Button, Badge, Card, Input v2 variants
- [x] 23-06-PLAN.md — Progress/RatioBar, Dialog, AlertDialog (locked) v2, formatPercent
- [x] 23-07-PLAN.md — BmTile, BmSearchInput, BmLessonRow, BmVideoFrame, BmQaItem, BmEmptyState
- [x] 23-08-PLAN.md — BmExamRoundCard, BmExamClock, BmQuestionCell, BmScoreSlip, BmDayBar
- [x] 23-09-PLAN.md — /__ui showcase page (foundations + 17 sections)
- [x] 23-10-PLAN.md — DEV-gated /__ui route + prod-leak audit
- [x] 23-11-PLAN.md — Phase gate (ci:local, audits) + owner /__ui walkthrough
**UI hint**: yes

### Phase 24: Khung chung và nút hỗ trợ nổi
**Goal**: Học sinh, tổ chấm và quản trị đều di chuyển trong khung bản 2 thương hiệu **"BuMath-X"** (thanh trên, cột trái, thanh đáy, nút nổi Hỗ trợ Zalo/Facebook, trang 404 v2) trên mọi cỡ màn hình mà không bị tràn viewport
**Depends on**: Phase 23
**Requirements**: LAYOUT-01, LAYOUT-02, LAYOUT-03, LAYOUT-04, LAYOUT-05
**Success Criteria** (what must be TRUE):
  1. Học sinh đăng nhập thấy thanh trên 62px nền Cam Abu dính khi cuộn, có logo **"BuMath-X"** + Abu (từ config chung), mục "Các đề thi đặc sắc trên cả nước" (rút gọn dưới 720px) kèm nhãn đếm đề mới, chuông và tài khoản hiện mã học sinh + trường mục tiêu
  2. Ở ≥1024px có cột trái 264px với thẻ cam "Thi thử định kỳ, mô phỏng thực chiến" trên cùng (hiển thị trạng thái động theo đợt thi) và đủ các mục Trang chủ, Khoá học của tôi, Mục tiêu và kết quả, Câu hỏi của tôi, Thanh toán; nội dung không rộng quá 1120px
  3. Ở 720–1023px cột trái thay bằng thanh đáy 5 mục với Thi thử nổi giữa; dưới 720px một cột; dưới 480px thanh trên chỉ còn đầu mèo; mọi vùng chạm ≥44px; không tràn viewport ở 375/768/1024/1440px
  4. Góc dưới phải hiển thị nút nổi **"Hỗ trợ"** theo theme bản 2; bấm vào mở popup **Chat Zalo** và **Facebook trang chủ** (SĐT/link đọc từ config chung); tự ẩn khi vào phòng thi tập trung; đường dẫn không tồn tại hiện trang 404 theme bản 2
  5. Tổ chấm và quản trị đăng nhập thấy khung cùng theme với menu gọn theo §3.1 (gỡ bỏ mục bài nộp bài tập, gói học, tài liệu lớp 7–8)
**Plans**: 4 plans
Plans:
- [x] 24-01-PLAN.md — Brand/nav config, profile fields, useShellStatus hook
- [x] 24-02-PLAN.md — BellNotification v2, AppTopBar, FloatingSupportButton
- [x] 24-03-PLAN.md — StudentLayout & AdminLayout v2 Viewport NO-SCROLL shells
- [x] 24-04-PLAN.md — NotFound v2, ComingSoonPage, App.tsx wiring, audits & UAT
**UI hint**: yes

### Phase 25: Công khai và tài khoản
**Goal**: Khách đến BuMath-X thấy giao diện bản 2 thuần ôn thi vào lớp 10 (không còn lớp 7–8 hay form Google Sheets), học thử được không cần tài khoản, và đăng ký vào ngay không cần admin duyệt
**Depends on**: Phase 23, Phase 24 (nút Hỗ trợ nổi trên trang công khai)
**Requirements**: AUTH-01, AUTH-02, AUTH-03, PUB-01, PUB-02, PUB-03
**Success Criteria** (what must be TRUE):
  1. Khách mở `/` thấy landing bản 2 thuần **BuMath-X — ôn thi vào 10** (Abu, cam trắng, học phí 4.000.000đ chia 2 đợt), không còn khối lớp 7–8, không còn bảng giá 6 gói và không còn form tư vấn Google Sheets (đã có nút Hỗ trợ nổi); trang giới thiệu cùng theme
  2. Khách mở một bài học thử, xem được video mà không đăng nhập, và thấy lời mời đăng ký dẫn tới trang đăng ký
  3. Người dùng đăng ký (có bước xác nhận phụ huynh đồng ý) và đăng nhập trên giao diện mới; đăng ký xong vào thẳng ở mức miễn phí (không còn bước chờ admin duyệt), quyền học/thi dựa theo trạng thái học phí
  4. Người dùng quên mật khẩu nhập email, nhận thư đặt lại, đặt mật khẩu mới và đăng nhập được bằng mật khẩu đó
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

### Phase 26: Kho đề thi đặc sắc và ngưỡng màu
**Goal**: Học sinh tìm, xem nhanh, tải và lưu đề thi đặc sắc vào 10; khách chỉ xem đề, học viên đã đóng học phí được tải PDF và xem lời giải; quản trị đăng đề nhanh và cấu hình ngưỡng màu, mẫu câu
**Depends on**: Phase 24
**Requirements**: BANK-01, BANK-02, BANK-03, BANK-04, ADM-03
**Success Criteria** (what must be TRUE):
  1. Học sinh mở kho đề thấy đề mới nhất ở trên, nhãn "Mới" trong 7 ngày đầu; gõ không dấu và lọc theo tỉnh thành, loại đề cho ra đúng đề; nhãn đếm đề mới trên thanh trên hiện đúng số đề mới 7 ngày
  2. Học viên đã đóng học phí (đợt 1 trong hạn hoặc đủ 2 đợt) bấm Xem nhanh thấy đề trình bày như đề giấy, xem được lời giải chi tiết, tải PDF và Lưu đề vào danh sách đã lưu
  3. Khách và tài khoản chưa đóng học phí chỉ xem được đề trên trang, không tải PDF và không xem được lời giải; truy cập trực tiếp đường dẫn tệp lời giải/PDF tải về bị Storage/RLS từ chối
  4. Quản trị đăng một đề mới (tiêu đề, trường, tỉnh, năm, loại, tệp đề, tệp lời giải) trong dưới một phút, sửa và ẩn được đề
  5. Quản trị sửa 4 mức ngưỡng (<50, 50–65, 65–80, ≥80) gồm màu, nhãn, sticker và mẫu câu thông báo; giá trị đã lưu đọc lại đúng
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

### Phase 27: Trang chủ và chọn trường
**Goal**: Học sinh vào trang chủ 4 ô, chọn nội dung ôn thi, tìm đúng trường (hoặc tỉnh) và vào khoá của trường đó; quản trị duy trì danh sách trường (kèm điểm mốc `m` tuỳ chọn) và gắn khoá
**Depends on**: Phase 24, Phase 26 (ô 4 hiện trạng thái sống của kho đề)
**Requirements**: HOME-01, HOME-02, SCHOOL-01, SCHOOL-02, SCHOOL-03, SCHOOL-04, SCHOOL-05, ADM-01
**Success Criteria** (what must be TRUE):
  1. Học sinh mở trang chủ thấy dải chào có Abu vẫy tay, tên, trường mục tiêu và nút học tiếp dẫn đúng bài đang xem dở; 4 ô bấm được toàn ô, ô 3 và ô 4 hiện trạng thái sống
  2. Bấm ô 1 hoặc ô 2 sang trang chọn trường; gõ "ams", "khtn", "le hong phong" lọc ra đúng trường ngay khi gõ, dưới 300ms, và lọc được theo miền
  3. Bấm thẻ trường thì vào khoá của trường đó và trường được đặt làm trường mục tiêu (hiện ở thanh trên và trang chủ); không tìm thấy thì thấy Abu đeo kính, "Học khoá chung toàn quốc" và "Đề xuất thêm trường này" (đề xuất được lưu cho quản trị xem)
  4. Ở nội dung 2, công tắc chuyển giữa chọn trường ("Toán điều kiện vào trường chuyên") và chọn tỉnh ("Toán thường theo tỉnh, thành")
  5. Dữ liệu tỉnh/thành hiện hành và 22 trường mẫu nằm trong DB; quản trị thêm/sửa/ẩn trường và tỉnh, đặt tuỳ chọn điểm mốc `m` riêng trên từng trường (để trống = `7,0`), gắn khoá với trường và nội dung ô 1/ô 2
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

### Phase 28: Học bài và mục tiêu
**Goal**: Học sinh học khoá của mình trên trang học bản 2 (video dài/ngắn AI, tiến độ, nhớ vị trí, mờ nước), xem hồ sơ và trang mục tiêu khi chưa có điểm thi thử
**Depends on**: Phase 27
**Requirements**: LEARN-01, LEARN-02, LEARN-03, LEARN-04, LEARN-05, ADM-02, PROF-01, GOAL-01, GOAL-02
**Success Criteria** (what must be TRUE):
  1. Học sinh mở "Khoá học của tôi" thấy các khoá kèm tiến độ; vào khoá thấy trang hai cột: video + vùng hỏi đáp bên trái, danh sách bài 360px dính bên phải với trạng thái đã học / đang xem (% đã xem) / khoá
  2. Hai thẻ "Video dài" và "Video ngắn AI" mỗi thẻ có tiến độ riêng; khoá nào chưa có bài Video ngắn AI thì tự ẩn tab Video ngắn; thẻ video ngắn AI không có hỏi đáp mà có thẻ dẫn sang video dài cùng chuyên đề; DB lưu `source_lesson_id` và `status (draft/published)` sẵn sàng cho luồng AI dài hạn
  3. Rời bài rồi quay lại thì video phát tiếp từ vị trí cũ; xem tới 85% thời lượng thì bài chuyển sang "đã học"; khung video có mờ nước mã học sinh + số điện thoại trôi bốn góc, chọn được tốc độ 0,75x–2x, và URL video vẫn không lộ cho học sinh không có quyền
  4. Quản trị khi thêm/sửa bài giảng chọn được loại video (dài / ngắn AI, trạng thái `draft/published`, liên kết video dài gốc) và đánh dấu nửa đầu / nửa sau
  5. Học sinh mở hồ sơ thấy mã học sinh, trường mục tiêu, trạng thái học phí; mở "Mục tiêu và kết quả" thấy thẻ mục tiêu với "Chưa có điểm thi thử" + nút "Vào thi thử" và số video dài, video ngắn đã học
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

### Phase 29: Hỏi đáp dưới video dài
**Goal**: Nâng cấp trực tiếp `lesson_chat_messages` thành hỏi đáp bản 2: học sinh hỏi kèm ảnh/tệp và mốc video, giảng viên trả lời bất cứ lúc nào rảnh từ một hàng chờ chung, học sinh theo dõi mọi câu đã hỏi
**Depends on**: Phase 28
**Requirements**: QA-01, QA-02, QA-03, QA-04, QA-05, QA-06, QA-07
**Success Criteria** (what must be TRUE):
  1. Dưới video dài, học sinh gửi câu hỏi kèm tối đa 3 tệp JPG/PNG/WebP/PDF (≤5MB mỗi tệp; trên điện thoại mở máy ảnh/thư viện) với mốc mm:ss bật sẵn; tệp sai loại hoặc quá cỡ báo lỗi nói rõ cách sửa; giới hạn 5 câu/10 phút; bấm mốc thì video tua tới đó
  2. Câu hỏi mới hiện đầu danh sách với nhãn **`Chờ trả lời`** (không ràng buộc mốc cuối tuần; ghi chú *"Giảng viên sẽ giải đáp sớm nhất có thể."*), công khai cho học viên cùng bài; học sinh xoá được câu của mình, trợ giảng ẩn được tin rác
  3. Giảng viên/trợ giảng mở "Hỏi đáp chờ trả lời" thấy mọi câu chưa trả lời kèm tên bài và mốc, lọc theo bài và tuần, trả lời bất cứ lúc nào có công thức và ảnh; khi một trợ giảng đang mở câu, người khác thấy câu bị khoá mềm; trả lời xong câu rời hàng chờ
  4. Khi được trả lời, câu đổi nhãn **`Đã trả lời`** với câu trả lời nền xanh nhạt ngay dưới, học sinh nhận thông báo ở chuông; trang "Câu hỏi của tôi" liệt kê mọi câu đã hỏi kèm bộ lọc trạng thái và lối về đúng bài, đúng mốc
  5. Giữ nguyên schema/realtime `lesson_chat_messages` đã nâng cấp và thông báo chuông; dữ liệu test cũ được dọn ở Phase 32
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

### Phase 30: Thi thử tự luận linh hoạt và phiếu báo điểm
**Goal**: Vận hành trọn vẹn kỳ thi thử tự luận linh hoạt (admin/giảng viên tự tạo đợt thi và cấu hình thời gian làm bài, không cố định 3 đợt hay 150 phút), phòng thi nộp ảnh + QR, tổ chấm chấm tay và phiếu báo điểm tỉ lệ đỗ; gỡ bỏ bài tập về nhà và đề trắc nghiệm cũ
**Depends on**: Phase 26 (ngưỡng màu), Phase 28 (mục tiêu & kết quả)
**Requirements**: EXAM-01, EXAM-02, EXAM-03, EXAM-04, EXAM-05, GOAL-03
**Success Criteria** (what must be TRUE):
  1. Quản trị/giảng viên tạo được đợt thi bất kỳ lúc nào sắp thi và cấu hình: tên đợt, nội dung (`Chuyên Toán` / `Toán điều kiện`), khung giờ mở–đóng, thời gian làm bài (phút), số câu tự luận (mặc định 5), hệ số `k`, ngày hẹn trả điểm
  2. Sảnh thi thử hiển thị động các đợt đã tạo với 2 tab *Chuyên Toán* / *Toán điều kiện*, đủ trạng thái (sắp mở, đang mở, đang làm, chờ chấm, đã có điểm); hộp nhắc 4 điều trước khi vào; sau khi đóng đợt đề chuyển sang tự luyện không tính tỉ lệ
  3. Phòng thi tự luận dùng số câu & đồng hồ máy chủ theo cấu hình đợt, tự lưu nháp, đánh dấu câu, nộp ảnh/PDF từng câu (6 tệp, 10MB) và hỗ trợ **mã QR một lần chụp từ điện thoại không cần đăng nhập**; hết giờ có thêm 10 phút tải ảnh rồi tự thu bài; ẩn nút nổi Hỗ trợ khi đang thi
  4. Tổ chấm chấm ảnh từng câu `0–10` bước `0,25`, tải file chấm, xem trước tỉ lệ `x ÷ m × k × 100` (số nguyên, cắt 1 chữ số thập phân, trần `100%`), trả điểm và ghi nhật ký sửa điểm
  5. Phiếu báo điểm và trang Mục tiêu & kết quả hiển thị điểm, file chấm, tỉ lệ đỗ (với `m` snapshot từ trường mục tiêu hoặc `7,0`), màu theo 4 ngưỡng, sticker Abu, biểu đồ động qua các đợt và bảng "Cần bao nhiêu điểm"; các màn bài tập về nhà (`/quan-tri/bai-nop*`) và đề trắc nghiệm cũ được gỡ bỏ sạch sẽ
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

### Phase 31: Thanh toán hai đợt và webhook SePay
**Goal**: Triển khai thu học phí 2 đợt với VietQR + webhook SePay tự động mở khoá (kèm duyệt tay dự phòng và gia hạn tay), áp dụng quy tắc mở nửa đầu / khoá nửa sau (403) và thi thử theo trạng thái học phí; gỡ bỏ gói học cũ
> **[GATE trước khi lập kế hoạch Phase 31]:** Nhắc PO rà lại và chốt chi tiết flow + design trang `/thanh-toan` và luồng đối soát SePay + VietQR + duyệt tay trước khi viết PLAN.md.
**Depends on**: Phase 28 (bài giảng chia nửa đầu/nửa sau), Phase 30 (trạng thái thi thử theo học phí)
**Requirements**: PAY-01, PAY-02, PAY-03
**Success Criteria** (what must be TRUE):
  1. Quản trị cấu hình được giá đợt 1, đợt 2 (mặc định `2.000.000đ`/đợt, tổng `4.000.000đ`) và hạn đóng đợt 2 (mặc định `20 ngày`), cho phép đóng đủ 1 lần; trang `/thanh-toan` hiển thị 2 bước, thanh đếm 20 ngày, số bài đang mở, mã VietQR điền sẵn 1 chạm theo mã học sinh và đợt
  2. Supabase Edge Function nhận webhook từ **SePay** (xác thực secret/HMAC, chống trùng mã tham chiếu) tự động đối soát và mở khoá toàn bộ bài giảng/thi thử tức thì khi nhận đúng tiền & nội dung
  3. Tài khoản đợt 1 trong hạn 20 ngày mở nửa đầu mỗi loại video (lẻ làm tròn lên) và được thi thử; quá hạn 20 ngày giữ nửa đầu, tạm khoá nửa sau (máy chủ trả `403` khi gọi video nửa sau) và tạm khoá thi thử kèm băng đỏ nhắc đóng đợt 2
  4. Quản trị học viên và học phí (`/quan-tri/nguoi-dung`) xem trạng thái 2 đợt, lịch sử webhook SePay, duyệt tay dự phòng 1 bấm (khi chuyển sai nội dung/thiếu tiền) và gia hạn tay ngày hết hạn đợt 2 cho từng học sinh; gỡ bỏ `/quan-tri/goi-hoc`
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

### Phase 32: Hoàn thiện ra mắt — Mèo Abu WebP, Hướng dẫn mới và Dọn sạch dữ liệu
**Goal**: Hoàn tất bộ nhận diện mèo Abu WebP chính thức, thiết kế lại trang `/huong-dan` theo toàn bộ UI/UX v2 cuối cùng, dọn sạch tàn dư code/CSS/route v1 và thực hiện bước clear toàn bộ dữ liệu test sẵn sàng nạp danh sách trường thật và go-live
**Depends on**: Phase 31 (toàn bộ UI/UX bản 2 đã ổn định)
**Requirements**: THEME-07, LAUNCH-01, LAUNCH-02, LAUNCH-03
**Success Criteria** (what must be TRUE):
  1. Toàn bộ 5 biểu cảm mèo Abu được vẽ hoàn chỉnh bằng **SVG** theo phong cách bản 2 và xuất sang **WebP** tối ưu thay thế bộ giữ chỗ trong `ABU_ART`; thương hiệu **"BuMath-X"** hiển thị thống nhất mọi nơi từ config chung
  2. Trang `/huong-dan` được thiết kế lại và cập nhật nội dung khớp 100% với luồng sử dụng & giao diện thực tế của BuMath-X bản 2 (tài khoản miễn phí, chọn trường, học bài, hỏi đáp, thi thử QR, thanh toán 2 đợt)
  3. Các class CSS `DEPRECATED` (`.bm-glass-card`, `.bm-clay-card*`...) và toàn bộ route/component cũ không còn sử dụng (lớp 7–8, gói học, bài tập về nhà, trắc nghiệm cũ, tài liệu 7–8, form Google Sheets) đã được gỡ sạch; `yarn ci:local`, `build:seo`, `audit:bundle:public`, `audit:api` đều đạt
  4. Có quy trình & script dọn sạch toàn bộ dữ liệu test/cũ (tài khoản test, tin nhắn hỏi đáp test, đề/bài nộp cũ, gói cũ, phiên thi test) và sẵn sàng nhập danh sách trường chuyên + tỉnh/thành chính thức từ PO để vận hành
**Plans**: 4 plans
Plans:
- [x] 25-01-PLAN.md — DB migration (`is_free_preview`, anon `lessons_view`, `resolve_login_email`), centralized auth API & validators
- [x] 25-02-PLAN.md — AuthShell v2, Login, Register (single phone + light parent consent), ForgotPassword, ResetPassword, ProtectedRoute
- [x] 25-03-PLAN.md — Guest free-preview playback inside `/khoa-hoc/:courseSlug` & admin `is_free_preview` toggle
- [x] 25-04-PLAN.md — Public v2 Header, Footer, Landing `/`, `/gioi-thieu` & SEO metadata
**UI hint**: yes

## Progress

**Execution order:** 23 → 24 → (25, 26 song song) → 27 → 28 → 29 → 30 → 31 → 32.

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 23. Theme bản 2 và mèo Abu | v4.0 | 11/11 | Complete | 2026-12-16 |
| 24. Khung chung và nút hỗ trợ nổi | v4.0 | 4/4 | Complete | 2026-12-16 |
| 25. Công khai và tài khoản | v4.0 | 4/4 | Complete | 2026-12-17 |
| 26. Kho đề thi đặc sắc và ngưỡng màu | v4.0 | 0/TBD | Not started | - |
| 27. Trang chủ và chọn trường | v4.0 | 0/TBD | Not started | - |
| 28. Học bài và mục tiêu | v4.0 | 0/TBD | Not started | - |
| 29. Hỏi đáp dưới video dài | v4.0 | 0/TBD | Not started | - |
| 30. Thi thử tự luận linh hoạt và phiếu báo điểm | v4.0 | 0/TBD | Not started | - |
| 31. Thanh toán hai đợt và webhook SePay | v4.0 | 0/TBD | Not started | - |
| 32. Hoàn thiện ra mắt — Mèo Abu WebP, Hướng dẫn mới & Dọn dữ liệu | v4.0 | 0/TBD | Not started | - |

### 📋 v5.0 Vận hành production (planned)

Kích hoạt production phần còn lại của Phase 22 (OPS-01..06). Số phase sẽ gán khi bắt đầu v5.0.

- Sentry DSN + smoke test lỗi thử trên production (OPS-01)
- Backup R2 chạy thật + diễn tập restore (OPS-02)
- Vercel `yarn build:seo` + Search Console + cập nhật `public-routes.json` cho route công khai mới (OPS-03)
- Security headers + Supabase Advisor (OPS-04)
- LHCI trong `ci.yml` (OPS-05)
- 22-UAT: hoàn tất 10 mục (OPS-06)
