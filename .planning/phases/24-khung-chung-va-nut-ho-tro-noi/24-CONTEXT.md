# Phase 24: Khung chung và nút hỗ trợ nổi - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Rebuild the authenticated student shell (`StudentLayout`), internal teacher/admin shell (`AdminLayout`), shared top bar (`AppTopBar`), bell notifications (`BellNotification`), floating support widget (`FloatingSupportButton`), and 404 v2 page (`NotFound`) under the **BuMath-X** v2 design system (`docs/specs/v2/01-overview-roles-layout.md` §3.1, §4.1, §4.14 and `05-design-system.md` §7).

Out of scope: public landing/auth pages (Phase 25), exam bank CRUD & PDF viewer (Phase 26), 4-tile home & school picker (Phase 27), lesson/goal/QA/essay-exam/SePay screens (Phases 28–31), legacy route/CSS deletion (Phase 32).

</domain>

<decisions>
## Implementation Decisions

### Support Links & Brand Config (`LAYOUT-05`)
- **D-01:** Centralize brand name (`"BuMath-X"`) and support contact links in `src/lib/config/brand.ts` (`BRAND_CONFIG`). Default Zalo is `https://zalo.me/0379172879` (`0379 172 879`); default Facebook is `https://www.facebook.com/profile.php?id=61580702137180`. Both can be overridden via `VITE_SUPPORT_ZALO_URL` and `VITE_SUPPORT_FACEBOOK_URL` (hide a channel button if its env override is explicitly set to empty string).

### Unbuilt Phase 26–30 Menu Destinations
- **D-02:** All v2 navigation targets for future phases (`/trang-chu`, `/kho-de`, `/muc-tieu`, `/cau-hoi`, `/quan-tri/cham-thi`, `/quan-tri/hoi-dap`, `/quan-tri/kho-de`, `/quan-tri/nguong-mau`) mount a v2 `ComingSoonPage` (`BmEmptyState` with Abu + back CTA) inside `StudentLayout`/`AdminLayout` so every shell link works cleanly without 404. Legacy routes (`/quan-tri/goi-hoc`, `/quan-tri/bai-nop*`, `/quan-tri/tai-lieu`) remain mounted until Phases 30–32, but are removed from `AdminLayout` sidebar navigation.

### Fixed Viewport NO-SCROLL Shell (`LAYOUT-01..03`)
- **D-03:** Per `CLAUDE.md` Viewport NO-SCROLL rule, both `StudentLayout` and `AdminLayout` use `h-screen overflow-hidden flex flex-col` on the outer shell, `shrink-0` on the `62px` `AppTopBar`, and `flex-1 min-h-0` on the body row with independent `overflow-y-auto` on the `264px` sidebar (`lg+`) and `<main>` (zero border/padding/margin on viewport-filling wrappers; inner content padded inside `max-w-[1120px] mx-auto px-4 tab:px-6`). Below `1024px`, `<main>` leaves bottom clearance for the fixed `64px` 5-item bottom nav.

### Internal Navigation & Role Scope (`LAYOUT-04` — §3.1)
- **D-04:** `AdminLayout` becomes a standalone v2 shell (no longer nested inside `StudentLayout`) with two grouped sections matching §3.1:
  - **Cổng tổ chấm** (`teacher` + `admin`): `Chấm thi thử` (`/quan-tri/cham-thi`), `Hỏi đáp chờ trả lời` (`/quan-tri/hoi-dap`), `Đợt thi và hệ số` (`/quan-tri/de-thi`).
  - **Trang quản trị** (`admin` only): `Học viên và học phí` (`/quan-tri/nguoi-dung`), `Trường và khoá học` (`/quan-tri/khoa-hoc` — `Bài giảng` managed inside course detail), `Kho đề` (`/quan-tri/kho-de`), `Ngưỡng màu và mẫu câu` (`/quan-tri/nguong-mau`).

</decisions>

<specifics>
## Specific Ideas

- Top bar (`62px`, `bg-bm-cam` `#FF7A1A`, `border-b-2 border-bm-muc`): ink text only (`#2A1A0E`, 6.4:1 contrast — never white on orange). Below `480px`, hide `"BuMath-X"` text leaving only Abu head (`44px`). Below `720px`, shorten `"Các đề thi đặc sắc trên cả nước"` to `"Đề thi đặc sắc"`.
- Focused exam room (`/de-thi/:sessionId` or `focused` prop): hides `AppTopBar`, left sidebar, bottom nav, and `FloatingSupportButton`.
- All touch targets `>= 44px` (`min-h-[44px]`, `min-w-[44px]` for icon buttons), zero horizontal overflow at `375/768/1024/1440px`, light mode only.

</specifics>

<canonical_refs>
## Canonical References

- `docs/specs/v2/01-overview-roles-layout.md` (§3.1, §4.1, §4.14)
- `docs/specs/v2/05-design-system.md` (§7.1–§7.8)
- `docs/specs/image/system_version2/1797386922576.png` & `1797387472551.png`
- `CLAUDE.md` (Viewport NO-SCROLL, Always-on Caveman, Ponytail YAGNI)

</canonical_refs>

<code_context>
## Existing Code Insights

- `src/components/shared/Abu.tsx`, `src/components/shared/BmEmptyState.tsx`, `src/components/ui/button.tsx`, `src/components/ui/badge.tsx` (Phase 23 v2 primitives ready to reuse)
- `src/components/student/StudentLayout.tsx` & `src/components/admin/AdminLayout.tsx` (currently wrapped in `App.tsx` as `<StudentLayout><AdminLayout>...</AdminLayout></StudentLayout>` — must decouple)
- `src/lib/api/exams.ts` (`fetchOpenExamSessionsForStudent` provides open/done/closed exam statuses)
- Node 22 binary at `/home/trungpd-teko-pro/.nvm/versions/node/v22.23.2/bin` required for Vite/Vitest (`rolldown` uses `node:util` `styleText`).

</code_context>

<deferred>
## Deferred Ideas

- Live 7-day `exam_bank` new-count query in `useShellStatus` (Phase 26 when `exam_bank` table ships; `useShellStatus` accepts an override/hook point in Phase 24).
- Real `student_code`, `target_school_name`, `tuition_status` DB columns populated by Phase 27 & Phase 31 (optional fields added on `Profile` in Phase 24 with clean fallbacks).

</deferred>

---

*Phase: 24-khung-chung-va-nut-ho-tro-noi*
*Context gathered: 2026-12-16*
