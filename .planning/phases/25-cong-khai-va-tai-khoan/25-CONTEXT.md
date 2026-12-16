# Phase 25: Công khai và tài khoản - Context

**Gathered:** 2026-12-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Rebuild BuMath-X public entry points (`/`, `/gioi-thieu`, public `Header`, `Footer`), guest free-preview lesson playback inside `/khoa-hoc/:courseSlug`, and authentication pages (`/dang-nhap`, `/dang-ky`, `/quen-mat-khau`, `/dat-lai-mat-khau`) under the v2 **BuMath-X** design system (`docs/specs/v2/01-overview-roles-layout.md` §2–§3, `05-design-system.md` §7), purely focused on grade-10 entrance exam prep without admin account approval.

Out of scope: exam bank CRUD & PDF viewer (Phase 26), 4-tile home `/trang-chu` & school picker (Phase 27), dual long/short-AI video tabs & watermark & profile tuition breakdown (Phase 28), Q&A upgrade (Phase 29), essay mock exams (Phase 30), SePay 2-installment tuition flow (Phase 31), legacy route/CSS deletion & `/huong-dan` redesign (Phase 32).

</domain>

<decisions>
## Implementation Decisions

### Auth Email, Dual Login & Password Reset (`AUTH-01`, `AUTH-02`, `AUTH-03`)
- **D-01:** Require a real **Email** on registration (`auth.users.email`) alongside a single shared Vietnamese phone number (`profiles.phone`). Login (`/dang-nhap`) accepts **Email or Vietnamese phone**: email signs in directly via `signInWithPassword`; phone resolves the associated email via `SECURITY DEFINER` RPC `resolve_login_email(p_phone)` with fallback to legacy `phoneToEmail(phone)` (`+84...@bumath.local`) so existing test accounts continue working. `/quen-mat-khau` (`resetPasswordForEmail`) and `/dat-lai-mat-khau` (`updateUser`) use Supabase Auth (production SMTP recommended: Resend free tier on Supabase Dashboard; Confirm email remains off for immediate free-tier access). Centralize all auth calls in `src/lib/api/auth.ts` for future backend portability.

### Free Preview inside `/khoa-hoc/:courseSlug` (`PUB-03`)
- **D-02:** No separate `/hoc-thu` page (option **2A-1**). Add `lessons.is_free_preview BOOLEAN NOT NULL DEFAULT false`, expose it in `lessons_view`, grant `SELECT` on `lessons_view` to `anon, authenticated` (published courses only for non-staff), and unmask `video_url` when `is_free_preview = true OR public.has_grade_access(...)`. Add `get_first_free_preview_lesson()` RPC so "Học thử miễn phí" CTAs navigate straight to `/khoa-hoc/:slug?lesson=:id` (falling back to `/danh-muc` if none is flagged). Add an admin toggle (`"Cho học thử miễn phí"`) in `LessonInlineForm.tsx`. Guests and unenrolled users play `is_free_preview` lessons inside `/khoa-hoc/:courseSlug` using `BmVideoFrame` + `VideoPlayer` with a `/dang-ky` invitation card below; non-preview lessons remain locked.

### Light Parent Consent & Single Shared Phone (`AUTH-03`)
- **D-03:** Keep **one shared phone field** on `/dang-ky` (never split student vs. parent phone). Do not add a heavy tuition-summary box or multi-step wizard; add one lightweight required checkbox right above submit: *"Phụ huynh đã biết và đồng ý cho mình tạo tài khoản học tập trên BuMath-X."* Validate client-side in Zod only — no extra `profiles` column or `handle_new_user()` trigger change. Confirm no admin-approval wait messaging remains; registration lands directly in the free tier.

### Public Landing, About & Post-Login Redirects (`PUB-01`, `PUB-02`)
- **D-04:**
  - **Public `Header`** (shared by `/`, `/gioi-thieu`, and unauthenticated `/khoa-hoc/:courseSlug`, `/danh-muc`): `62px` Cam Abu `#FF7A1A`, `border-b-2 border-bm-ink`, Abu head + `"BuMath-X"`, 4 nav links (**Giới thiệu** `/gioi-thieu`, **Học thử**, **Kho đề đặc sắc** `/kho-de`, **Học phí** `/#hoc-phi`), plus **Đăng nhập** / **Đăng ký** (or **Vào học** + account dropdown when signed in).
  - **Landing `/`**: Pure grade-10 entrance prep in v2 light theme (`#FFF7EE` alternating with white/cam-nhạt blocks separated by `2px` ink borders): `bm-grid-paper` Hero with Abu `welcome`, 2 tracks (*Ôn thi Chuyên Toán từ A–Z* & *Ôn thi Toán điều kiện, Toán thường*), v2 platform highlights, `#hoc-phi` block (`4.000.000đ` split into 2 installments of `2.000.000đ`, 20-day term, full access to both tracks & all schools), testimonials + Abu `celebrate` CTA band, and v2 `Footer`. Remove `ClassGrid` (grades 7–8), 6-package pricing, and Google Sheets `ConsultationForm` (replaced by `FloatingSupportButton` from Phase 24).
  - **About `/gioi-thieu`**: V2 theme keeping teacher profile (`Lê Hoàng Anh`), `/gioithieu.webp`, stats, and achievement timeline, with copy cleaned to pure grade-10 prep (remove grades 6–8, THCS, HSG THPT, and `/#tu-van` links).
  - **Post-auth redirects** (`Login.tsx`, `Register.tsx`, `ProtectedRoute.tsx`): `admin` → `/quan-tri/nguoi-dung`, `teacher` → `/quan-tri/de-thi`, `student` → `/khoa-hoc` (until Phase 27 ships `/trang-chu`).

</decisions>

<canonical_refs>
## Canonical References

- `docs/specs/v2/01-overview-roles-layout.md` (§2–§3)
- `docs/specs/v2/05-design-system.md` (§7.1–§7.8)
- `CLAUDE.md` & `AGENTS.md` (Never Guess — one item at a time, Always-on Caveman, Ponytail YAGNI, light-mode only)

</canonical_refs>

<deferred>
## Deferred Ideas

- `/trang-chu` 4-tile student landing after login (Phase 27).
- Full school/province picker & `is_free_preview` replacement by 2-installment half-course gating (`403` on second half) (Phase 27, Phase 28, Phase 31).
- Deletion of legacy `/tai-lieu`, `/quan-tri/goi-hoc`, `/quan-tri/bai-nop*` routes and `/huong-dan` v2 rewrite (Phases 30–32).

</deferred>

---

*Phase: 25-cong-khai-va-tai-khoan*
*Context gathered: 2026-12-17*
