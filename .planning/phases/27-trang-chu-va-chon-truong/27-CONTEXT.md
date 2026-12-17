# Phase 27: Trang chủ và chọn trường - Context

**Gathered:** 2026-12-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the v2 **BuMath-X** 4-tile Student Home (`/trang-chu`), School & Province Picker (`/chon-truong/chuyen-toan` and `/chon-truong/toan-dieu-kien`), database-backed 34 provinces + 22 sample specialized schools with optional per-school benchmark score `m` (default `7,0`), student school suggestions, and the unified 4-tab Admin *"Trường và khoá học"* page (`/quan-tri/khoa-hoc`) per `docs/specs/v2/02-home-school-learn-qa.md` (§4.2–§4.3).

Out of scope: dual Long/AI-Short video player tabs, 85% completion & `position_seconds` resume tracking, video watermark, and Profile/Goal pages (Phase 28); Q&A upgrade (Phase 29); essay mock exams consuming `benchmark_score` (Phase 30); SePay 2-installment payment (Phase 31); legacy cleanup & pre-launch data wipe (Phase 32).

</domain>

<decisions>
## Implementation Decisions

### School/Province ↔ Course Mapping (`ADM-01`, `SCHOOL-02`)
- **D-01:** Use **Option B** (many-to-many join tables with smart routing).
  - Create `public.provinces` (34 current Vietnam provinces synced with `src/lib/constants/provinces.ts`), `public.schools` (seeded with 22 sample specialized high schools, `short_aliases text[]`, optional `benchmark_score numeric(4,2) NULL` where `NULL` defaults to `7.0`), `public.school_courses (school_id, course_id, track: 'specialized' | 'conditional', sort_order)`, and `public.province_courses (province_code, course_id, sort_order)`.
  - Add `track ('specialized' | 'conditional' | 'regular' | null)` and `is_national_fallback boolean DEFAULT false` (unique per track when `true`) on `public.courses`.
  - **Smart routing on card click:** 1 linked course → navigate directly to `/khoa-hoc/:courseSlug`; ≥2 linked courses → navigate to `/khoa-hoc?school=<slug>&track=<track>` (or `?province=<code>&track=regular`). School/province cards display aggregated lesson counts from linked courses.

### Target Selection & Unlinked Fallback (`SCHOOL-02`, `SCHOOL-03`)
- **D-02:** Use **Option A** (smooth fallback to national course).
  - Add `target_school_id uuid REFERENCES public.schools(id) ON DELETE SET NULL` and `target_province_code text REFERENCES public.provinces(code) ON DELETE SET NULL` to `public.profiles`, updated via `SECURITY DEFINER` RPC `set_student_target(...)` which also syncs `target_school_name` for `AppTopBar` and Home display.
  - Clicking a school or province card always persists the student's target first. If 0 specific courses are linked, automatically open the track's national fallback course (`is_national_fallback = true`) with a subtle toast (*"Trường chưa có khoá riêng — đang mở khoá chung toàn quốc"*); if no national fallback exists yet, display a clean *"Khoá học đang được cập nhật"* notice.
  - Empty search state displays Abu wearing glasses with two actions: *"Học khoá chung toàn quốc"* and *"Đề xuất thêm trường này"* (persisted to `public.school_suggestions`).

### Admin Management Layout (`ADM-01`, `SCHOOL-03`, `SCHOOL-05`)
- **D-03:** Use **Option A** (4 tabs inside `/quan-tri/khoa-hoc` synced with `?tab=`):
  1. **Khoá học** (`courses`): existing course CRUD + `track`, `is_national_fallback`, and quick school/province overview.
  2. **Trường chuyên** (`schools`): CRUD + active/hide toggle, aliases (`ams, khtn`), province, optional `benchmark_score` (`m`, blank = `7,0`), and multi-course linking for *Chuyên Toán* & *Toán điều kiện*.
  3. **Tỉnh, thành** (`provinces`): CRUD + active/hide toggle for 34 provinces, region, and multi-course linking for *Toán thường*.
  4. **Đề xuất từ học sinh** (`suggestions`): review student school suggestions with pending badge, 1-click *"Tạo trường"* (prefills school form), and *"Bỏ qua"*.

### Home Resume CTA & Picker Routes (`HOME-01`, `HOME-02`, `SCHOOL-04`)
- **D-04:** Use **Option A** (always-actionable welcome strip CTA + clean Vietnamese routes).
  - Picker routes: `/chon-truong/chuyen-toan` (Tile 1) and `/chon-truong/toan-dieu-kien` (Tile 2, with toggle *"Toán điều kiện vào trường chuyên"* / *"Toán thường theo tỉnh, thành"*); register `/chon-truong` in `STUDENT_SHELL_PREFIXES`.
  - Welcome strip Resume button:
    - If student has `lesson_progress`: link to the next/latest lesson in that course (`/khoa-hoc/:courseSlug?lesson=:lessonId`) — slot ready for Phase 28's `position_seconds` remaining-minutes display.
    - Else if student has a target school/province with a course: *"Bắt đầu học · {Tên khoá}"* → `/khoa-hoc/:courseSlug`.
    - Else (brand-new student): *"Chọn trường mục tiêu"* → `/chon-truong/chuyen-toan`.

</decisions>

<canonical_refs>
## Canonical References

- `docs/specs/v2/02-home-school-learn-qa.md` (§4.2–§4.3)
- `docs/specs/image/system_version2/1797386933977.png` (Figure 2 — 4-tile Home)
- `docs/specs/image/system_version2/1797386953199.png` (Figure 3 — School Picker: Chuyên Toán)
- `docs/specs/image/system_version2/1797386962738.png` (Figure 4 — School/Province Picker: Toán điều kiện / Toán thường)
- `AGENTS.md` (English-only code identifiers, Always-on Caveman, Ponytail YAGNI, light-mode only)

</canonical_refs>

<deferred>
## Deferred Ideas

- Phase 28: Add `last_position_seconds` / `duration_seconds` to `lesson_progress` to display *"Đang xem dở, còn khoảng X phút"* on the Home resume button and split video counts into exact Long vs AI-Short counts.
- Phase 30: Consume `schools.benchmark_score` (default `7.0`) in mock exam grading and pass-rate score slips.
- Phase 32: Wipe sample 22 schools and import official PO school list before go-live.

</deferred>

---

*Phase: 27-trang-chu-va-chon-truong*
*Context gathered: 2026-12-17*
