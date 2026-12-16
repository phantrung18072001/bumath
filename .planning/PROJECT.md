# BuMath LMS

## Current Milestone: v4.0 Toán Abu — BuMath bản 2

**Goal:** Chuyển sản phẩm sang bản thiết kế 2.0 dưới tên thương hiệu tạm **"Toán Abu"** (`docs/specs/v2/INDEX.md` + `docs/specs/image/system_version2/` + 17 quyết định PO đã chốt ngày 2026-12-16; bản gốc lưu tại `docs/specs/archive/system_version2-full.md`): chỉ ôn thi vào lớp 10 (Chuyên Toán & Toán điều kiện), toàn bộ giao diện theo theme bản 2 (cam Abu, chỉ chế độ sáng), bỏ bước admin duyệt tài khoản, nút nổi Hỗ trợ Zalo/Facebook, thi thử tự luận linh hoạt, thanh toán 2 đợt qua SePay webhook, bộ mèo Abu SVG→WebP, trang `/huong-dan` mới và clear toàn bộ dữ liệu test trước go-live.

**Target features:**
- Theme bản 2 (§7): token màu, font Baloo 2 / Be Vietnam Pro / Patrick Hand / Times New Roman, 17 component, mèo Abu 5 biểu cảm (hoàn thiện SVG → WebP ở Phase 32), khung chung sidebar 264px + bottom bar + nút nổi Hỗ trợ (Zalo + Facebook)
- Công khai: landing mới thuần ôn thi vào 10 (bỏ lớp 7–8, bảng giá 6 gói, form Google Sheets), giới thiệu, học thử, đăng nhập, quên mật khẩu, đăng ký vào ngay (bỏ bước duyệt)
- Học sinh: trang chủ 4 ô, chọn trường (kèm điểm mốc `m` tuỳ chọn) & Toán thường theo tỉnh, khoá học của tôi, học bài (video dài/ngắn AI + hỏi đáp không ràng buộc cuối tuần), câu hỏi của tôi, mục tiêu và kết quả, kho đề đặc sắc (khách xem đề, học viên tải PDF & lời giải), hồ sơ
- Thi thử & Thanh toán: thi thử tự luận linh hoạt (admin tạo đợt & cấu hình phút/hệ số/nội dung, QR nộp ảnh, chấm 0–10 bước 0,25, phiếu báo điểm), thanh toán 2 đợt qua VietQR + webhook SePay + duyệt tay dự phòng
- Tổ chấm / quản trị: hỏi đáp chờ trả lời, chấm thi thử, đợt thi & hệ số, trường và khoá học, bài giảng trong khoá, kho đề, ngưỡng màu và mẫu câu, học viên & học phí
- Hoàn thiện ra mắt (Phase 32): `/huong-dan` thiết kế lại sau cùng, mèo Abu SVG→WebP, gỡ bỏ route cũ, clear toàn bộ data test sẵn sàng go-live
- Phần vận hành còn lại của Phase 22 (Sentry, backup R2, build:seo, security headers, LHCI, UAT) chuyển sang milestone v5.0

Tài liệu so sánh gửi PO: https://claude.ai/artifact/AG8daHfpTnx5EESSAdgwbn

## What This Is

Nền tảng học toán trực tuyến dành cho học sinh THCS (lớp 7–9) và ôn thi chuyên Toán. Admin và giảng viên quản lý khóa học, upload bài giảng dạng video (YouTube embed), giao bài tập; học sinh đăng ký tài khoản, theo dõi tiến độ học, nộp bài dưới dạng ảnh chụp bài làm tay và nhận kết quả chấm trực tiếp trên hệ thống.

## Core Value

Học sinh có thể tự học theo tiến độ và nhận phản hồi cụ thể từ giảng viên trên từng bài làm — giữ được chất lượng dạy học 1-1 trong môi trường online.

## Requirements

### Validated

- ✓ Landing page marketing với thông tin khóa học (grades 7, 8, 9, ôn chuyên) — existing
- ✓ Form tư vấn/đăng ký quan tâm gửi về Google Sheets — existing
- ✓ Responsive design, hỗ trợ tiếng Việt (font Be Vietnam Pro) — existing
- ✓ Navigation header với placeholder cho login/register — existing
- ✓ Vercel SPA hosting với deep-link routing — v1.0
- ✓ Supabase client singleton (`src/lib/supabase.ts`) với env var plumbing — v1.0
- ✓ Đăng ký / đăng nhập / đăng xuất từ mọi trang — v1.0
- ✓ Admin approval gate cho học sinh (pending → approved → /courses) — v1.0
- ✓ Role-based access control (student / teacher / admin) — v1.0
- ✓ Profiles table RLS (học sinh không thấy data của nhau) — v1.0
- ✓ Admin CRUD khóa học, chương, bài học với YouTube embed — v1.0
- ✓ Admin đính kèm đề bài (PDF/image) vào bài học — v1.0
- ✓ Admin gán học sinh vào khóa học — v1.0
- ✓ Học sinh xem và phát video bài giảng (YouTube embed) — v1.0
- ✓ Học sinh đánh dấu bài đã xem → tự động tính % hoàn thành — v1.0
- ✓ Học sinh nộp bài tập bằng ảnh chụp (compress < 500KB) — v1.0
- ✓ Trạng thái bài tập: Chưa nộp / Đã nộp / Đã chấm — v1.0
- ✓ Giảng viên xem hàng đợi bài nộp, nhập điểm + comment — v1.0
- ✓ Teacher role: đăng nhập → redirect /admin/submissions, thấy sidebar "Chấm bài" — v1.0
- ✓ Học sinh nhận bell notification khi bài được chấm — v1.0
- ✓ Admin grading queue với bộ lọc (lớp, khóa học, bài học, học sinh) — v1.0
- ✓ Student course catalogue tại /catalogue với badge đã/chưa đăng ký — v1.0
- ✓ CourseDetailPage preview mode cho học sinh chưa đăng ký — v1.0
- ✓ Responsive 375px, tap targets 48px, giao diện tiếng Việt — v1.0

### Validated (v3.0 — Platform Expansion)

- ✓ AUDIT — Thống kê và fix các button/link chưa có URL tương ứng
- ✓ ADMIN UX — Tách form "Thêm chuyên đề" + "Thêm bài giảng" ra trang riêng, reuse student-side UI
- ✓ YOUTUBE PRIVACY — Implement cơ chế video YouTube private/unlisted an toàn
- ✓ LANDING PAGE — Nâng cấp nội dung giới thiệu (Toán 7/8 cơ bản-nâng cao; ôn chuyên 9→10: A→Z, cấp tốc, Tứ trụ PTNK/CNN/CSP/KHTN)
- ✓ LESSON TABS — 3 tabs ở mỗi bài học: Chat với giảng viên, Chấm bài, Tài liệu+Kiểm tra
- ✓ SCHOOL NAVIGATOR — "Ôn thi chuyên toán" → scroll → chọn trường → Tìm → dẫn đến khóa học phù hợp
- ✓ MOCK EXAMS — Thi thử hàng tháng/quý; học sinh làm bài → xem điểm
- ✓ STUDY MATERIALS — Tài liệu thi giữa kỳ/cuối kỳ 7,8,9; vào 10; HSG; đội tuyển; trường chuyên
- ✓ PRICING + ACCESS CONTROL — Bảng giá theo gói (1.5tr–4tr), cấp quyền xem bài học theo gói mua

### Active (v4.0 — Toán Abu / BuMath bản 2)

- [ ] THEME — Theme bản 2 (§7), chỉ chế độ sáng, thương hiệu **"Toán Abu"**, mèo Abu SVG→WebP
- [ ] LAYOUT & PUB — Khung chung, nút nổi Hỗ trợ (Zalo + Facebook), Landing/Giới thiệu/Học thử/Auth (bỏ duyệt tài khoản)
- [ ] SCHOOL & LEARN — Trang chủ 4 ô, Chọn trường/tỉnh, Kho đề đặc sắc, Học bài (Video dài/ngắn AI + Hỏi đáp nâng cấp), Mục tiêu & kết quả
- [ ] EXAM & PAY — Thi thử tự luận linh hoạt (admin tạo đợt, QR nộp ảnh, chấm tay, phiếu báo điểm) & Thanh toán 2 đợt (SePay webhook + VietQR + duyệt tay; chốt flow & design trước Phase 31)
- [ ] LAUNCH — `/huong-dan` thiết kế mới sau cùng + gỡ bỏ tàn dư v1 + clear toàn bộ data test trước go-live
- [ ] OPS — Kích hoạt production phần còn lại của Phase 22 (milestone v5.0)

### Validated (v2.0 — UI Refactor)

- ✓ Toàn bộ UI ngoài landing page refactor với design system hiện đại — Phase 13: student-pages
- ✓ Các trang danh sách có pagination — Phase 11: admin-pages
- ✓ Các trang danh sách có bộ filter — Phase 11: admin-pages + Phase 13: student-pages
- ✓ URL tiếng Việt đồng nhất — Phase 9

### Out of Scope

- Khối lớp 7, lớp 8 & 6 gói học theo lớp — chuyển hẳn sang Toán Abu bản 2 (chỉ ôn thi vào lớp 10, 1 tài khoản 2 đợt)
- Bước admin duyệt tài khoản mới — thay bằng phân quyền theo trạng thái học phí
- Bài tập về nhà theo bài học (`/quan-tri/bai-nop*`), đề trắc nghiệm tự chấm, tài liệu lớp 7–8 (`/tai-lieu` cũ) — thay bằng Thi thử tự luận linh hoạt & Kho đề thi đặc sắc vào 10
- Form tư vấn Google Sheets trên Landing — thay bằng nút nổi "Hỗ trợ" (Zalo + Facebook)
- Self-hosted video storage — YouTube embed + private strategy đủ dùng
- Mobile app (iOS/Android) — web-first, mobile later
- Thống kê/analytics nâng cao — v4+
- Email notification khi bài được chấm — bell notification đủ dùng cho v3
- Đổi công nghệ (v4.0) — giữ Vite + React + Supabase, xem lại sau
- Dark mode (v4.0) — theme bản 2 chỉ có chế độ sáng

## Context

**Shipped v1.0 (2026-05-01):** 8 phases, 38 plans, ~12,128 LOC TypeScript. Full async LMS — auth with role-based access, admin course/enrollment management, student learning + submission, teacher grading + bell notifications, UX polish, security hardening.

**Current routes:**
- `/` — Landing page (marketing, untouched)
- `/login`, `/register` — Public auth pages
- `/pending` — Approval pending screen
- `/admin/users` — Admin: user management
- `/admin/courses` — Admin: course list
- `/admin/courses/:courseSlug` — Admin: course detail / chapters
- `/admin/courses/:courseSlug/chapters/:chapterSlug` — Admin: chapter detail / lessons
- `/admin/submissions` — Admin+Teacher: grading queue
- `/admin/submissions/:submissionId` — Admin+Teacher: grade submission
- `/courses` — Student: enrolled courses
- `/courses/:courseSlug` — Student: course detail / lesson view
- `/catalogue` — Student: all courses catalogue

**Backend strategy:** Supabase — Auth, PostgreSQL, Storage, RLS. All policies implemented. No server to maintain.

**Deployment:** Vercel (SPA routing). Live at production URL.

**Target users:** Học sinh THCS lớp 7–9 và ôn thi chuyên Toán — UX đơn giản, mobile-first. Giảng viên và admin — dashboard gọn gàng, nhanh.

**Known tech debt:** `requireApproved` dead code in ProtectedRoute; `GRADE_BADGE` duplicated in UserEnrollmentDialog; hardcoded ADMIN_ZALO_NUMBER in Pending.tsx.

## Constraints

- **Stack**: React + TypeScript + Vite + shadcn/ui — không thay đổi stack frontend
- **Backend**: Supabase — auth, DB, storage đều qua Supabase client
- **Video MVP**: YouTube embed only — không upload video trực tiếp trong v1
- **Package manager**: Yarn 4.11.0 — không dùng npm
- **Language**: Giao diện tiếng Việt, code comments có thể tiếng Anh

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Supabase làm backend | Auth + DB + Storage trong một, không cần tự maintain server, RLS cho phân quyền | ✓ Good — no issues, all RLS policies delivered |
| YouTube embed cho video MVP | Tiết kiệm storage/bandwidth, đủ dùng cho giai đoạn đầu | ✓ Good — works well, students have no issues |
| Bài tập nộp ảnh → chấm thủ công | Phù hợp với bài toán tự luận, dễ triển khai nhanh | ✓ Good — fits Vietnamese handwritten math |
| Admin duyệt tài khoản học sinh | Kiểm soát chất lượng học sinh, tránh truy cập không mong muốn | ✓ Good — approval flow works, simplified in Phase 7 |
| GRADE-04 email → bell notification | Email phức tạp hơn dự kiến; in-app bell đủ dùng cho MVP | ✓ Good — accepted scope adjustment |
| ProtectedRoute `allowedRoles` array API | Backward-compatible extension; teacher+admin share routes cleanly | ✓ Good — clean DX, 0 regressions |
| Phase 22 ops leftovers → milestone v5.0 | v4.0 giữ cho giao diện bản 2 và các màn chờ PO | — Pending |
| v4.0: chat trong bài = hỏi đáp bản 2 | Cùng chức năng; mở rộng bảng `lesson_chat_messages`, không ràng buộc cuối tuần | ✓ Confirmed (2026-12-16) |
| v4.0: theme bản 2 thay toàn bộ theme cũ | Spec §7, chỉ chế độ sáng, thương hiệu tạm "Toán Abu", 5 biểu cảm Abu SVG→WebP | ✓ Confirmed (2026-12-16) |
| v4.0: chuyển hẳn bản 2 (chỉ vào 10), bỏ duyệt tài khoản | Bỏ lớp 7–8, gói học, bài tập, trắc nghiệm cũ, form Google Sheets; thêm nút nổi Hỗ trợ (Zalo+FB) | ✓ Confirmed (2026-12-16) |
| v4.0: thi thử tự luận linh hoạt | Giữ luồng tự luận + QR + chấm tay, admin tự tạo đợt & cấu hình thời gian/hệ số/`m` tuỳ chọn | ✓ Confirmed (2026-12-16) |
| v4.0: thanh toán 2 đợt qua SePay webhook | VietQR 1 chạm + SePay Edge Function + duyệt tay/gia hạn tay (chốt flow & design trước Phase 31) | ✓ Confirmed (2026-12-16) |
| v4.0: go-live cleanup & `/huong-dan` | Chưa lên production: thiết kế `/huong-dan` cuối cùng (Phase 32) và clear toàn bộ data test trước nạp trường thật | ✓ Confirmed (2026-12-16) |

## Evolution

This document evolves at phase transitions and milestone boundaries.

Last updated: Phase 20 complete — UI/UX redesign rollout finalized with P05 white-first normalization on authenticated surfaces.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-16 — PO confirmed all 17 gap-analysis decisions for v4.0 Toán Abu (Phases 23–32)*
