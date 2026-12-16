# Roadmap: BuMath LMS

## Milestones

- ✅ **v1.0 MVP** — Phases 1-8, 38 plans (shipped 2026-05-01) — [Archive](.planning/milestones/v1.0-ROADMAP.md)
- ✅ **v2.0 UI Refactor** — Phases 9-13, 26 plans (shipped 2026-05-03) — [Archive](.planning/milestones/v2.0-ROADMAP.md)
- ✅ **v3.0 Platform Expansion** — Phases 14-22 (Phases 14–21 complete; Phase 22 ops leftovers carried into v5.0) — [Archive](.planning/milestones/v3.0-ROADMAP.md)
- 🚧 **v4.0 BuMath bản 2** — Phases 23-30 (in progress)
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

### 🚧 v4.0 BuMath bản 2 (Phases 23–30)

**Milestone goal:** Đưa BuMath lên bản thiết kế 2.0 (`system_version2.md`): toàn bộ giao diện theo theme bản 2 (cam Abu, chỉ chế độ sáng), 21 màn hình làm được ngay.

**Thứ tự:** 23 (theme) là nền cho mọi phase giao diện → 24 (khung chung) → 25, 26, 30 có thể chạy song song → 27 → 28 → 29.

- [ ] **Phase 23: Theme bản 2 và mèo Abu** - Token màu, font, khoảng cách, 17 component, Abu 5 biểu cảm, truy cập; bỏ dark mode
- [ ] **Phase 24: Khung chung** - Thanh trên cam, cột trái 264px, thanh đáy điện thoại, khung quản trị/tổ chấm theo theme mới
- [ ] **Phase 25: Công khai và tài khoản** - Landing mới, giới thiệu, học thử cho khách, đăng nhập, đăng ký, quên mật khẩu
- [ ] **Phase 26: Kho đề thi đặc sắc và ngưỡng màu** - Kho đề có lọc, xem nhanh, tải, lưu; quản trị đăng đề; cấu hình ngưỡng màu và mẫu câu
- [ ] **Phase 27: Trang chủ và chọn trường** - Trang chủ 4 ô, chọn trường/tỉnh có tìm không dấu, dữ liệu trường trong DB, quản trị trường và khoá
- [ ] **Phase 28: Học bài và mục tiêu** - Khoá học của tôi, trang học hai cột, video dài/ngắn AI, mờ nước, nhớ vị trí; hồ sơ; mục tiêu và tiến độ
- [ ] **Phase 29: Hỏi đáp dưới video dài** - Chat trong bài thành hỏi đáp có đính kèm, mốc thời gian, trạng thái; Câu hỏi của tôi; hàng chờ tổ chấm
- [ ] **Phase 30: Đổi theme các màn giữ lại** - 6 màn chỉ có ở bản hiện tại và trang 404 sang theme bản 2

**Chờ PO chốt (chưa thành phase):** EXAM-01..05 (sảnh thi, phòng thi + QR, phiếu báo điểm, chấm thi thử, đợt thi + hệ số), PAY-01..03 (thanh toán hai đợt, khoá nửa sau bài giảng, học viên và học phí) và GOAL-03 (biểu đồ ba đợt, "Cần bao nhiêu điểm", lịch sử thi thử). Sẽ trở thành phase 31+ của v4.0, thêm bằng `/gsd:add-phase` khi PO trả lời câu 2, 3, 9 (và các câu 5, 6, 7, 8, 10, 11, 13 liên quan). Xem mục "Chờ PO chốt" trong REQUIREMENTS.md.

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
- [ ] 23-01-PLAN.md — Token hex mirror, WCAG contrast helper + test, useHandwritingFont hook
- [ ] 23-02-PLAN.md — Abu mascot: 5 SVG expressions, ABU_ART swap map, abuForRatio
- [ ] 23-03-PLAN.md — Tailwind config, Google Fonts URL, index.css v2 tokens/focus/motion + drift tests
- [ ] 23-04-PLAN.md — Light-only: Sonner v2, remove next-themes, strip dark: classes
- [ ] 23-05-PLAN.md — Button, Badge, Card, Input v2 variants
- [ ] 23-06-PLAN.md — Progress/RatioBar, Dialog, AlertDialog (locked) v2, formatPercent
- [ ] 23-07-PLAN.md — BmTile, BmSearchInput, BmLessonRow, BmVideoFrame, BmQaItem, BmEmptyState
- [ ] 23-08-PLAN.md — BmExamRoundCard, BmExamClock, BmQuestionCell, BmScoreSlip, BmDayBar
- [ ] 23-09-PLAN.md — /__ui showcase page (foundations + 17 sections)
- [ ] 23-10-PLAN.md — DEV-gated /__ui route + prod-leak audit
- [ ] 23-11-PLAN.md — Phase gate (ci:local, audits) + owner /__ui walkthrough
**UI hint**: yes

### Phase 24: Khung chung
**Goal**: Học sinh, tổ chấm và quản trị đều di chuyển trong khung bản 2 (thanh trên, cột trái, thanh đáy) trên mọi cỡ màn hình mà không bị tràn viewport
**Depends on**: Phase 23
**Requirements**: LAYOUT-01, LAYOUT-02, LAYOUT-03, LAYOUT-04
**Success Criteria** (what must be TRUE):
  1. Học sinh đăng nhập thấy thanh trên 62px nền Cam Abu dính khi cuộn, có logo + Abu, mục "Các đề thi đặc sắc trên cả nước" (rút gọn dưới 720px) kèm chỗ nhãn đếm đề mới, chuông và tài khoản hiện mã học sinh + trường mục tiêu
  2. Ở ≥1024px có cột trái 264px với thẻ cam "Thi thử định kỳ, mô phỏng thực chiến" trên cùng (trạng thái "sắp mở") và đủ các mục Trang chủ, Khoá học của tôi, Mục tiêu và kết quả, Câu hỏi của tôi, Thanh toán; nội dung không rộng quá 1120px
  3. Ở 720–1023px cột trái thay bằng thanh đáy 5 mục với Thi thử nổi giữa; dưới 720px một cột; dưới 480px thanh trên chỉ còn đầu mèo; mọi vùng chạm ≥44px
  4. Ở cả 375/768/1024/1440px, trang không xuất hiện thanh cuộn ở body (chỉ cuộn trong vùng nội dung) theo quy tắc không tràn viewport
  5. Tổ chấm và quản trị đăng nhập thấy khung cùng theme, menu theo §3.1 khu nội bộ và vẫn còn các mục chỉ có ở bản hiện tại (bài nộp, gói học, tài liệu)
**Plans**: TBD
**UI hint**: yes

### Phase 25: Công khai và tài khoản
**Goal**: Khách đến BuMath thấy giao diện bản 2, học thử được không cần tài khoản, và đăng ký/đăng nhập/lấy lại mật khẩu tự phục vụ
**Depends on**: Phase 23
**Requirements**: AUTH-01, AUTH-02, AUTH-03, PUB-01, PUB-02, PUB-03
**Success Criteria** (what must be TRUE):
  1. Khách mở `/` thấy landing theme bản 2 với Abu, cam trắng; khối lớp 7–8 và bảng giá vẫn đúng nội dung hiện tại; trang giới thiệu cùng theme
  2. Khách mở một bài học thử, xem được video mà không đăng nhập, và thấy lời mời đăng ký dẫn tới trang đăng ký
  3. Người dùng đăng ký và đăng nhập trên giao diện mới; luồng chờ admin duyệt và chuyển hướng theo vai trò hoạt động như trước
  4. Người dùng quên mật khẩu nhập email, nhận thư đặt lại, đặt mật khẩu mới và đăng nhập được bằng mật khẩu đó
**Plans**: TBD
**UI hint**: yes

### Phase 26: Kho đề thi đặc sắc và ngưỡng màu
**Goal**: Học sinh tìm, xem nhanh, tải và lưu đề thi đặc sắc cập nhật liên tục; quản trị đăng đề nhanh và cấu hình ngưỡng màu, mẫu câu cho kết quả sau này
**Depends on**: Phase 24
**Requirements**: BANK-01, BANK-02, BANK-03, BANK-04, ADM-03
**Success Criteria** (what must be TRUE):
  1. Học sinh mở kho đề thấy đề mới nhất ở trên, nhãn "Mới" trong 7 ngày đầu; gõ không dấu và lọc theo tỉnh thành, loại đề cho ra đúng đề; nhãn đếm đề mới trên thanh trên hiện đúng số đề mới 7 ngày
  2. Học sinh bấm Xem nhanh thấy đề trình bày như đề giấy, Tải PDF tải được tệp, Lưu thêm đề vào danh sách đề đã lưu và mở lại được
  3. Khách chỉ xem được đề, không tải được và không thấy lời giải; truy cập trực tiếp đường dẫn tệp lời giải khi không có quyền bị Storage/RLS từ chối; đổi cấu hình quyền khách không cần sửa code
  4. Quản trị đăng một đề mới (tiêu đề, trường, tỉnh, năm, loại, tệp đề, tệp lời giải) trong dưới một phút, sửa và ẩn được đề
  5. Quản trị sửa 4 mức ngưỡng (<50, 50–65, 65–80, ≥80) gồm màu, nhãn, sticker và mẫu câu thông báo; giá trị đã lưu đọc lại đúng
**Plans**: TBD
**UI hint**: yes

### Phase 27: Trang chủ và chọn trường
**Goal**: Học sinh vào trang chủ 4 ô, chọn nội dung ôn thi, tìm đúng trường (hoặc tỉnh) và vào khoá của trường đó; quản trị duy trì danh sách trường và gắn khoá
**Depends on**: Phase 24, Phase 26 (ô 4 hiện trạng thái sống của kho đề)
**Requirements**: HOME-01, HOME-02, SCHOOL-01, SCHOOL-02, SCHOOL-03, SCHOOL-04, SCHOOL-05, ADM-01
**Success Criteria** (what must be TRUE):
  1. Học sinh mở trang chủ thấy dải chào có Abu vẫy tay, tên, trường mục tiêu và nút học tiếp dẫn đúng bài đang xem dở; 4 ô bấm được toàn ô, ô 3 và ô 4 hiện trạng thái sống (thi thử "sắp mở", số đề mới)
  2. Bấm ô 1 hoặc ô 2 sang trang chọn trường; gõ "ams", "khtn", "le hong phong" lọc ra đúng trường ngay khi gõ, dưới 300ms, và lọc được theo miền
  3. Bấm thẻ trường thì vào khoá của trường đó và trường được đặt làm trường mục tiêu (hiện ở thanh trên và trang chủ); không tìm thấy thì thấy Abu đeo kính, "Học khoá chung toàn quốc" và "Đề xuất thêm trường này" (đề xuất được lưu cho quản trị xem)
  4. Ở nội dung 2, công tắc chuyển giữa chọn trường ("Toán điều kiện vào trường chuyên") và chọn tỉnh ("Toán thường theo tỉnh, thành")
  5. Dữ liệu 22 trường mẫu nằm trong DB; quản trị thêm/sửa trường và tỉnh, gắn khoá với trường và với nội dung ô 1/ô 2, thay đổi hiện ngay ở trang chọn trường
**Plans**: TBD
**UI hint**: yes

### Phase 28: Học bài và mục tiêu
**Goal**: Học sinh học khoá của mình trên trang học bản 2 (video dài/ngắn AI, tiến độ, nhớ vị trí, mờ nước), xem hồ sơ và trang mục tiêu khi chưa có điểm thi thử
**Depends on**: Phase 27
**Requirements**: LEARN-01, LEARN-02, LEARN-03, LEARN-04, LEARN-05, ADM-02, PROF-01, GOAL-01, GOAL-02
**Success Criteria** (what must be TRUE):
  1. Học sinh mở "Khoá học của tôi" thấy các khoá kèm tiến độ; vào khoá thấy trang hai cột: video + vùng hỏi đáp bên trái, danh sách bài 360px dính bên phải với trạng thái đã học / đang xem (% đã xem) / khoá
  2. Hai thẻ "Video dài" và "Video ngắn AI" mỗi thẻ có tiến độ riêng; thẻ video ngắn AI không có hỏi đáp mà có thẻ dẫn sang video dài cùng chuyên đề
  3. Rời bài rồi quay lại thì video phát tiếp từ vị trí cũ; xem tới 85% thời lượng thì bài chuyển sang "đã học"; khung video có mờ nước mã học sinh + số điện thoại trôi bốn góc, chọn được tốc độ 0,75x–2x, và URL video vẫn không lộ cho học sinh không có quyền
  4. Quản trị khi thêm/sửa bài giảng chọn được loại video (dài / ngắn AI) và đánh dấu nửa đầu / nửa sau (chưa khoá theo học phí)
  5. Học sinh mở hồ sơ thấy mã học sinh, trường mục tiêu, gói hiện có; mở "Mục tiêu và kết quả" thấy thẻ mục tiêu với "Chưa có điểm thi thử" + nút "Vào thi thử" và số video dài, video ngắn đã học
**Plans**: TBD
**UI hint**: yes

### Phase 29: Hỏi đáp dưới video dài
**Goal**: Chat trong bài hiện có trở thành hỏi đáp bản 2: học sinh hỏi kèm ảnh/tệp và mốc video, tổ chấm trả lời từ một hàng chờ chung, học sinh theo dõi mọi câu đã hỏi
**Depends on**: Phase 28
**Requirements**: QA-01, QA-02, QA-03, QA-04, QA-05, QA-06, QA-07
**Success Criteria** (what must be TRUE):
  1. Dưới video dài, học sinh gửi câu hỏi kèm tối đa 3 tệp JPG/PNG/WebP/PDF (≤5MB mỗi tệp; trên điện thoại mở máy ảnh/thư viện) với mốc mm:ss bật sẵn; tệp sai loại hoặc quá cỡ báo lỗi nói rõ cách sửa; bấm mốc thì video tua tới đó
  2. Câu hỏi mới hiện đầu danh sách với nhãn "Chờ giải đáp cuối tuần", công khai cho học viên cùng bài; học sinh xoá được câu của mình, trợ giảng ẩn được tin rác
  3. Trợ giảng mở "Hỏi đáp chờ trả lời" thấy mọi câu chưa trả lời kèm tên bài và mốc, lọc theo bài và tuần, trả lời có công thức và ảnh; khi một trợ giảng đang mở câu, người khác thấy câu bị khoá mềm; trả lời xong câu rời hàng chờ
  4. Khi được trả lời, câu đổi nhãn "Đã trả lời" với câu trả lời nền xanh nhạt ngay dưới, học sinh nhận thông báo ở chuông; trang "Câu hỏi của tôi" liệt kê mọi câu đã hỏi kèm trạng thái và lối về đúng bài, đúng mốc
  5. Tin chat cũ vẫn hiện dưới dạng hỏi đáp; tin đã có giảng viên trả lời hiện "Đã trả lời"
**Plans**: TBD
**UI hint**: yes

### Phase 30: Đổi theme các màn giữ lại
**Goal**: Các màn chỉ có ở bản hiện tại và trang 404 trông như một phần của bản 2 mà không mất chức năng nào
**Depends on**: Phase 24
**Requirements**: THEME-07
**Success Criteria** (what must be TRUE):
  1. `/huong-dan` và `/tai-lieu` hiển thị theo theme bản 2; duyệt, lọc và tải tài liệu vẫn chạy như trước
  2. `/quan-tri/bai-nop` và `/quan-tri/bai-nop/:id` theo theme mới; giảng viên vẫn lọc hàng đợi, chấm điểm và gửi nhận xét được
  3. `/quan-tri/goi-hoc` và `/quan-tri/tai-lieu` theo theme mới; tạo/sửa gói và tải tài liệu lên vẫn hoạt động
  4. Mở đường dẫn không tồn tại thấy trang 404 theme bản 2 (có Abu) với lối về trang chủ; không còn màn nào dùng theme glass/indigo cũ
**Plans**: TBD
**UI hint**: yes

## Progress

**Execution order:** 23 → 24 → (25, 26, 30 song song) → 27 → 28 → 29.

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 23. Theme bản 2 và mèo Abu | v4.0 | 0/TBD | Not started | - |
| 24. Khung chung | v4.0 | 0/TBD | Not started | - |
| 25. Công khai và tài khoản | v4.0 | 0/TBD | Not started | - |
| 26. Kho đề thi đặc sắc và ngưỡng màu | v4.0 | 0/TBD | Not started | - |
| 27. Trang chủ và chọn trường | v4.0 | 0/TBD | Not started | - |
| 28. Học bài và mục tiêu | v4.0 | 0/TBD | Not started | - |
| 29. Hỏi đáp dưới video dài | v4.0 | 0/TBD | Not started | - |
| 30. Đổi theme các màn giữ lại | v4.0 | 0/TBD | Not started | - |

### 📋 v5.0 Vận hành production (planned)

Kích hoạt production phần còn lại của Phase 22 (OPS-01..06). Số phase sẽ gán khi bắt đầu v5.0.

- Sentry DSN + smoke test lỗi thử trên production (OPS-01)
- Backup R2 chạy thật + diễn tập restore (OPS-02)
- Vercel `yarn build:seo` + Search Console + cập nhật `public-routes.json` cho route công khai mới (OPS-03)
- Security headers + Supabase Advisor (OPS-04)
- LHCI trong `ci.yml` (OPS-05)
- 22-UAT: hoàn tất 10 mục (OPS-06)
