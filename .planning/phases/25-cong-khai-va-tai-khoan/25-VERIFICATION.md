---
phase: 25-cong-khai-va-tai-khoan
verified: 2026-12-17T00:25:00Z
status: automated_passed_awaiting_human_uat
score: 6/6 requirements automated verified; awaiting human browser UAT
---

# Phase 25: Công khai và tài khoản — Verification Report

**Phase Goal:** Khách đến BuMath-X thấy giao diện bản 2 thuần ôn thi vào lớp 10 (không còn lớp 7–8 hay form Google Sheets), học thử được không cần tài khoản, và đăng ký vào ngay không cần admin duyệt.

## Requirement & Decision Coverage

| Requirement / Decision | Automated Evidence | Status |
|---|---|---|
| `AUTH-01` (Đăng nhập v2 + giữ luồng hiện có) | `AuthShell.tsx`, `Login.tsx`, `auth.ts`, `Login.test.tsx`, `ProtectedRoute.test.tsx` | Automated passed |
| `AUTH-02` + `D-01` (Quên mật khẩu qua email thật + đăng nhập kép Email/SĐT + fallback `@bumath.local`) | `20261217_41_phase25_auth_and_free_preview.sql` (`resolve_login_email`), `validators.ts`, `auth.ts`, `ForgotPassword.tsx`, `ResetPassword.tsx`, `auth.test.ts`, `ForgotPassword.test.tsx`, `ResetPassword.test.tsx` | Automated passed |
| `AUTH-03` + `D-03` (Đăng ký v2: Email + 1 SĐT chung + tick phụ huynh đồng ý, vào thẳng mức miễn phí) | `Register.tsx`, `Register.test.tsx`, `auth.ts` (`signUpStudent`) | Automated passed |
| `PUB-01` + `D-04` (Landing `/` thuần BuMath-X ôn vào 10, 4.000.000đ chia 2 đợt, bỏ lớp 7–8 / 6 gói / form Google Sheets) | `Header.tsx`, `Footer.tsx`, `HeroSection.tsx`, `TracksSection.tsx`, `HighlightsSection.tsx`, `TuitionSection.tsx`, `TestimonialsSection.tsx`, `Index.tsx`, `Index.test.tsx` | Automated passed |
| `PUB-02` + `D-04` (Trang `/gioi-thieu` v2 thuần ôn vào 10 + SEO) | `GioiThieu.tsx`, `public-routes.json`, `structured-data.ts`, `GioiThieu.test.tsx`, `Seo.test.tsx` | Automated passed |
| `PUB-03` + `D-02` (Khách xem bài học thử `is_free_preview` ngay trong `/khoa-hoc/:courseSlug` + nút gạt admin) | `20261217_41_phase25_auth_and_free_preview.sql` (`lessons_view`, `get_first_free_preview_lesson`), `lessons.ts`, `useFreePreviewLink.ts`, `LessonInlineForm.tsx`, `LessonSidebar.tsx`, `CourseDetailPage.tsx`, `CourseDetailPage.test.tsx` | Automated passed |

## Automated Gate Summary

- `yarn ci:local` (Node 22):
  - ESLint: `0 errors`, `13 warnings`
  - Vitest: `60 passed (60)` test files, `383 passed | 20 todo (403)` tests
  - `vite build`: built cleanly in `1.96s`
- `yarn audit:bundle:public`: passed (`Public bundle audit passed: no forbidden heavy vendor preloads found.`)
- `yarn audit:api`: passed (`22 total, 22 allowlisted`)
- `dark:` class scan across Phase 25 diff: `0` production `dark:` classes introduced.

## Pre-UAT Database Note

- Apply `supabase/migrations/20261217_41_phase25_auth_and_free_preview.sql` on Supabase Dashboard SQL Editor before testing live free-preview playback, phone-to-email login lookup, and password reset emails.
