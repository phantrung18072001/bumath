# Phase 26: Kho đề thi đặc sắc và ngưỡng màu - Context

**Gathered:** 2026-12-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver the v2 **BuMath-X** featured exam bank (`/kho-de` for guests and students, `/quan-tri/kho-de` for admins), live 7-day new-paper count badge on the top bar, Storage/RLS gating for PDF downloads & detailed solutions, and admin configuration for the 4 pass-rate color thresholds & message templates (`/quan-tri/nguong-mau`) per `docs/specs/v2/04-exam-bank-payment.md` (§4.11) and `docs/specs/v2/03-exam-goal-scoring.md` (§5.2).

Out of scope: 4-tile student home `/trang-chu` & school/province DB tables (Phase 27), dual video tabs & watermark (Phase 28), Q&A upgrade (Phase 29), essay mock exams & score slips consuming thresholds (Phase 30), SePay 2-installment payment & full removal of `user_packages` (Phase 31–32).

</domain>

<decisions>
## Implementation Decisions

### Quick View & Storage/RLS Gating (`BANK-02`, `BANK-03`, `BANK-04`)
- **D-01:** Use **Option B** (no `pdfjs-dist` dependency). Store detailed solution PDFs in a private bucket `exam-bank-solutions` whose Storage/RLS `SELECT` policy is restricted exclusively to `public.has_active_tuition()` (paid students + admin/teacher); guests and free-tier users are strictly blocked at Storage/RLS level and `exam_bank_papers_view` masks `solution_file_path` to `NULL` for unpaid callers while exposing `has_solution` boolean. Store exam paper PDFs in `exam-bank-papers` (`anon, authenticated` SELECT for signed-URL embedded paper-frame Quick View `#toolbar=0&navpanes=0` when unpaid; direct PDF download action shown and enabled only for paid students + staff).

### Tuition Access Helper (`BANK-03`)
- **D-02:** Add `tuition_status` (`free` | `installment_1_active` | `installment_1_overdue` | `paid_full`, default `'free'`) and `tuition_due_at TIMESTAMPTZ` to `public.profiles`. Add `SECURITY DEFINER` function `public.has_active_tuition()` returning `true` for `admin`/`teacher`, `paid_full`, `installment_1_active` within due date (`tuition_due_at IS NULL OR tuition_due_at > now()`), OR temporary `@deprecated` fallback `EXISTS (SELECT 1 FROM public.user_packages WHERE user_id = auth.uid())` so existing test accounts keep working until Phase 31 removes `user_packages`.

### Categories, Provinces & Guest Shell (`BANK-01`, `BANK-02`)
- **D-03:**
  - **4 exam types:** `chuyen_toan` (*Chuyên Toán*), `toan_dieu_kien` (*Toán điều kiện*), `thi_thu` (*Thi thử*), `hsg` (*Học sinh giỏi*).
  - **34 current Vietnam provinces/municipalities** stored in shared constant `src/lib/constants/provinces.ts` (aligned with `SCHOOL-05` for Phase 27 DB sync) with accent-insensitive Vietnamese normalization helpers.
  - **Shell behavior on `/kho-de`:** Guests (unauthenticated) render inside Public `Header` + `Footer` (clicking *Lưu* prompts `/dang-nhap`; clicking *Tải PDF* or viewing *Lời giải* prompts `/dang-ky`); signed-in users render inside `StudentLayout` with an added *"Tất cả đề"* / *"Đề đã lưu"* filter.

### Color Thresholds & Message Templates (`ADM-03`)
- **D-04:** Use **Option B** (minimalist locked cutoffs & WCAG pairs). Create `public.score_thresholds` seeded with the 4 §5.2 tiers (`red` `<50%`, `orange` `50–<65%`, `yellow` `65–<80%`, `green` `≥80%`) and their locked WCAG-verified hex colors (`#DC2626/#FFFFFF`, `#FF7A1A/#2A1A0E`, `#FACC15/#2A1A0E`, `#15803D/#FFFFFF`). On `/quan-tri/nguong-mau`, admins edit `label`, `abu_expression` (from the 5 `ABU_ART` expressions), `advice`, `headline_specialized` (`{ratio}`), and `headline_regular` (`{ratio}`), with a live `BmScoreSlip` preview and a *"Khôi phục mặc định"* reset button.

</decisions>

<canonical_refs>
## Canonical References

- `docs/specs/v2/04-exam-bank-payment.md` (§4.11)
- `docs/specs/v2/03-exam-goal-scoring.md` (§5.2)
- `docs/specs/image/system_version2/1797387359078.png` (Figure 20 — Exam Bank UI)
- `AGENTS.md` (English-only code identifiers, Always-on Caveman, Ponytail YAGNI, light-mode only)

</canonical_refs>

<deferred>
## Deferred Ideas

- Phase 27: Sync `VIETNAM_PROVINCES` into `provinces` DB table and wire Home Tile 4 live status.
- Phase 30: Consume `score_thresholds` in `MockExamAttemptPage` / `BmScoreSlip` / `GoalPage`.
- Phase 31: Drop `user_packages` fallback from `has_active_tuition()` and manage `tuition_status` via SePay webhook + admin controls.

</deferred>

---

*Phase: 26-kho-de-thi-dac-sac-va-nguong-mau*
*Context gathered: 2026-12-17*
