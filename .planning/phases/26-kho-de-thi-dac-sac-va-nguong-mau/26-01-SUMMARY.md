---
phase: 26-kho-de-thi-dac-sac-va-nguong-mau
plan: 01
status: complete
---

# Summary: 26-01 — Schema, Provinces & APIs

## Implemented
- Added idempotent SQL migration [20261217_43_phase26_exam_bank_and_thresholds.sql](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/supabase/migrations/20261217_43_phase26_exam_bank_and_thresholds.sql):
  - `profiles.tuition_status` (`free`, `installment_1_active`, `installment_1_overdue`, `paid_full`) and `profiles.tuition_due_at`.
  - `public.has_active_tuition()` SECURITY DEFINER helper (staff, `paid_full`, active `installment_1_active`, plus temporary `@deprecated` `user_packages` fallback until Phase 31).
  - `exam_bank_papers`, `exam_bank_papers_view` (masking `solution_file_path` unless `has_active_tuition()` is true), `count_new_exam_bank_papers()`, and `saved_exam_papers`.
  - Private Storage buckets `exam-bank-papers` (anon/auth read for quick view) and `exam-bank-solutions` (`has_active_tuition()` read-only).
  - `score_thresholds` table seeded with the 4 §5.2 tiers (`red`, `orange`, `yellow`, `green`).
- Added 34 current Vietnam provinces & accent-insensitive helpers in [provinces.ts](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/lib/constants/provinces.ts) and [provinces.test.ts](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/lib/constants/provinces.test.ts).
- Added [exam-bank.ts](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/lib/api/exam-bank.ts) and [score-thresholds.ts](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/lib/api/score-thresholds.ts) with unit tests.

## Verified
- `yarn test:fast src/lib/constants/provinces.test.ts src/lib/api/exam-bank.test.ts src/lib/api/score-thresholds.test.ts`: 13/13 passed.
- `yarn audit:api`: 0 unallowlisted findings.
