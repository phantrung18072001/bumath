---
gsd_state_version: 1.0
milestone: v4.0
milestone_name: BuMath-X (Bản 2)
status: ready_for_next_phase
stopped_at: Completed Phase 27 (4/4 plans + 5/5 human UAT passed)
last_updated: "2026-12-17T13:10:00.000Z"
progress:
  total_phases: 10
  completed_phases: 5
  total_plans: 27
  completed_plans: 27
---

# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-12-16 — start milestone v4.0)

**Core value:** Học sinh có thể tự học theo tiến độ và nhận phản hồi cụ thể từ giảng viên trên từng bài làm
**Current focus:** Phase 27 Complete — Ready for Phase 28 (Học bài và mục tiêu)

## Current Position

Phase: 27 (Trang chủ và chọn trường) — COMPLETE (4/4 plans; 5/5 UAT passed)
Plan: 4 of 4 (xong: 27-01..27-04)

## Performance Metrics

**Velocity:**

- Total plans completed: 30
- Average duration: ~7min
- Total execution time: ~3.5 hours

**By Phase:**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| Phase 18 | 4/4 | complete | - |
| Phase 19 | 1/1 | complete | - |
| Phase 20 | 5/5 | complete | - |
| Phase 23 P01 | 5min | 2 tasks | 5 files |

## Accumulated Context

### Roadmap Evolution

- Phase 6 added: UX Polish — grading filters, student course discovery, nav fixes, progress bar color
- Phase 12.1 inserted after Phase 12: UI fix - error states typography touch targets (URGENT)
- v3.0 Phases 14–19 created 2026-05-03: 31 requirements mapped across 6 phases
- Phase 20 added: Thay đổi UI/UX: Landing page hiện đại theo phong cách AI EdTech SaaS
- Phase 20 completed P04 (2026-05-18): exam pages glassmorphism — covers all student/admin screens
- Phase 20 reopened (2026-05-25): P05 added — redesign toàn hệ thống theo model `/danh-muc` (white-first, image-first, minimal)
- Phase 21 added: Tài liệu Page public browse + admin upload
- Phase 22 added: Monitor daily backup + CI/CD & git workflow; optimize SEO for public pages; scan logic bugs, slow APIs, and security issues

### v3.0 Phase Map

| Phase | Name | Requirements | Key Risk |
|-------|------|--------------|----------|
| 14 | Pricing + Access Control | PRICE-01–03, PRICE-05, VIDEO-01 | ✅ Complete |
| 15 | Admin UX + Audit | AUDIT-01, ADMIN-01–03 | ✅ Complete |
| 16 | Lesson Tabs + Study Materials | LESSON-01–03, MAT-01–03 | ✅ Complete |
| 17 | In-Lesson Chat | CHAT-01–03 | ✅ Complete |
| 18 | Mock Exam System | EXAM-01–06 | ✅ Complete (4/4 plans) |
| 19 | Landing + Navigator + Video | NAV-01–02, LAND-03, VIDEO-02, PRICE-04 | ✅ Complete (1 plan) |
| 20 | UI/UX Redesign | TBD | ✅ Complete (5/5 plans; no formal UAT — owner confirmed 2026-12-15) |
| 21 | Tài liệu Page | D-01–D-10 | ✅ Complete (4/4 plans) |
| 22 | Production Hardening | PH22-CI/BACKUP/MON/SEO/PERF/SEC | 🟡 Code done (6/6), ops + UAT pending |

### Phase Audit (2026-12-15)

Owner confirmed all phases 01–21 complete. Stale statuses closed: 01/02/11/21 VERIFICATION → passed, 11/18 UAT → complete, 10 UAT/VERIFICATION → superseded (claymorphism UI replaced by Phase 20), ROADMAP checkboxes 17/18 ticked, REQUIREMENTS traceability → Complete. Only Phase 22 remains open.

### Decisions

Decisions are logged in PROJECT.md Key Decisions table.
Recent decisions affecting current work: (see previous STATE.md content — all Phase 17–20 decisions preserved)

- [Phase 17-in-lesson-chat]: No UPDATE/DELETE RLS policies on lesson_chat_messages — soft-delete exclusively via SECURITY DEFINER RPC delete_chat_message
- [Phase 17-in-lesson-chat]: REPLICA IDENTITY FULL on lesson_chat_messages — required for Supabase Realtime UPDATE/DELETE to deliver full old row for client state reconciliation
- [Phase 17-04]: enabled: isTeacherOrAdmin gates chat unread poll — students never trigger get_teacher_unread_chat_count RPC
- [Phase 20 context]: Phase 20 CONTEXT: out of scope = landing page. UI-only overhaul. bm-glass-card, glassmorphism, indigo #4F46E5.
- [Phase 20 P04]: Exam system pages (MockExamsPage, MockExamAttemptPage, ExamSessionsPage, ExamSessionDetailPage) added to Phase 20 scope — these were built in Phase 18 after original P01–P03 were planned.
- [Phase 21 P01]: lesson_id nullable (not separate table) for standalone materials — simpler schema, single RLS boundary with IS NULL predicate
- [Phase 21 P01]: standalone/ storage prefix separates lesson-linked vs standalone objects
- [Phase 21 P02]: Fetch all grades once at mount, filter client-side — avoids N+1 queries on grade change
- [Phase 21 P02]: Route /tai-lieu added without ProtectedRoute per D-01 (public access)
- [Phase 21 P04]: Nav item 'Tài liệu' added to AdminLayout without adminOnly — teachers see it per D-05, D-10
- [Deployment]: Current hosting is Vercel-managed static hosting/CDN, not self-hosted Nginx/VPS. Do not add self-host config or Vite precompressed asset generation unless the user starts a self-host deployment task. If moving away from Vercel, remind user to revisit SPA fallback routing, gzip/Brotli or build-time `.br`/`.gz` precompression, `Content-Encoding`/`Content-Type`/`Vary` headers, hashed asset cache headers, and `index.html` no-cache behavior.

- [v4.0]: Phase 22 ops leftovers (ops activation + UAT) go to milestone v5.0
- [v4.0]: Theme bản 2 (§7) replaces glass/indigo theme; light mode only
- [v4.0]: lesson_chat_messages extended into v2 Q&A (attachments, timestamp, status) — not a new feature
- [v4.0 PO Confirmed 2026-12-16]: All 17 questions in `docs/specs/current-vs-v2-gap-analysis.md` and 16 items in `docs/specs/v2/INDEX.md` (`docs/specs/archive/system_version2-full.md`) locked in:
  - Brand name locked to **"BuMath-X"** (centralized config); 5 Abu expressions to be custom SVG → WebP in Phase 32 (`LAUNCH-01`).
  - Product scope switched completely to grade 10 entrance exam prep (drop grades 7–8, old 6 class packages, homework `/quan-tri/bai-nop*`, MCQ exams, `/tai-lieu` 7–8, Google Sheets consultation form).
  - Replace consultation form with floating **"Hỗ trợ"** widget (Chat Zalo + Facebook trang chủ, hidden inside focused exam room).
  - Remove admin account approval gate (`AUTH-03`); access governed by tuition status.
  - Mock exams: keep v2 essay + QR + server clock + 10-min upload grace + 2 tracks + optional per-school benchmark `m` (default `7,0`), but rounds & durations are dynamically configured by admin/teachers (not hardcoded 3 rounds / 150 min).
  - Q&A: extend `lesson_chat_messages`, labels `Chờ trả lời` / `Đã trả lời`, no weekend SLA lock.
  - Tuition & payment: configurable 2 installments (default `2.000.000đ`/installment, `20 days`), allow 1-shot full payment, keep Phase 31 SePay webhook + VietQR + manual approval fallback + manual due-date extension.
  - Pre-launch Phase 32: redesign `/huong-dan` last, remove legacy code/routes, wipe all test data cleanly before importing official school list.
- [Phase 24 UAT]: Brand set to `BuMath-X` (`BRAND_CONFIG`); English-only code/token rule enforced (`bm-*` tokens refactored). Deferred to Phase 25: distinct block separation on Landing `/` + `bm-grid-paper` Hero + `BuMath-X` landing header. Deferred to Phase 30: invalid `/de-thi/:sessionId` routes to 404 v2 instead of 400 Alert.
- [Phase 25 UAT]: Dual Email/Phone login (`resolve_login_email` RPC + `@bumath.local` fallback), Resend SMTP recommended for prod password reset, `is_free_preview` guest playback inside `/khoa-hoc/:courseSlug`, light parent-consent checkbox + single shared phone on `/dang-ky`, pure grade-10 Landing `/` & `/gioi-thieu`, and `VITE_APPS_SCRIPT_ENDPOINT` / `ConsultationForm` removed (`7/7` UAT passed).
- [Phase 26 UAT]: Searchable 34-province combobox (`ProvinceCombobox`), server-side accent-insensitive `pg_trgm` `search_text` + `BmPagination`, `@react-pdf-viewer/core` + `pdf-lib` multi-image-to-PDF unification, private `exam-bank-solutions` bucket gated by `has_active_tuition()`, and 4-tier WCAG-locked `score_thresholds` (`5/5` UAT passed).
- [Phase 27 UAT]: 4-tile Student Home (`/trang-chu`) + School/Province Picker (`/chon-truong/:track`), DB `provinces` (34) + `schools` (22) + many-to-many `school_courses`/`province_courses` with smart-routing & national fallback, `set_student_target` RPC, 4-tab Admin `/quan-tri/khoa-hoc` with Popover+Command lazy-scroll `CourseMultiSelect`, shadcn pagination, and global `Checkbox` `rounded-[4px]` fix (`5/5` UAT passed).

### Pending Todos

- Install all shadcn/radix components (`.planning/todos/pending/2026-04-27-install-all-shadcn-radix-components.md`)

### Blockers/Concerns

- Before Phase 31 (Payment): remind PO to review and lock down detailed SePay webhook + VietQR flow & design (`PAY-01..03`).
- Node upgraded to 22.15.0; `@supabase/supabase-js` unpinned (^2.107.0), `jsdom` upgraded to ^29.0.0.

## Session Continuity

Last session: 2026-12-16T03:34:49.208Z
Stopped at: Completed 23-04-PLAN.md

  - Sentry: no account yet → VITE_SENTRY_DSN not set, smoke test not run (22-03)
  - Backup: R2 bucket + GitHub secrets missing → workflow never ran for real; restore drill not done (22-02)
  - SEO: verify Vercel build command runs `yarn build:seo` (vite build alone skips prerender/sitemap); submit sitemap to Search Console (22-04)
  - Security: review audit allowlist; add CSP/HSTS/nosniff/Referrer-Policy headers; rerun Supabase Advisor (22-05)
  - LHCI not wired into ci.yml (22-06)
  - 22-UAT.md: 10 items pending
  - 19 pre-existing failing tests

Resume file: None
