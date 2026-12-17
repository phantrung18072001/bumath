---
phase: 26-kho-de-thi-dac-sac-va-nguong-mau
plan: 02
status: complete
---

# Summary: 26-02 — Exam Bank Page, Quick View Modal & Live New-Exam Badge

## Implemented
- Updated [useShellStatus.ts](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/lib/hooks/useShellStatus.ts) and [StudentLayout.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/components/student/StudentLayout.tsx) to query `countNewExamBankPapers()` for the live 7-day badge on the top bar.
- Created [ExamBankQuickViewModal.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/components/exam-bank/ExamBankQuickViewModal.tsx): paper-framed quick view (`font-serif`), zoom controls (`85%`/`100%`/`125%`), embedded exam PDF tab (`#toolbar=0&navpanes=0` when unpaid), and gated solution tab with Abu focus lock CTA for guests/free users.
- Created [ExamBankPage.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/pages/ExamBankPage.tsx) and [ExamBankPage.test.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/pages/ExamBankPage.test.tsx): adaptive Public `Header`+`Footer` vs `StudentLayout`, accent-insensitive search, 34-province & 4-type filters, 7-day `Mới` badge, paid-only PDF download & bookmarks, and saved-papers filter.

## Verified
- `yarn test:fast src/pages/ExamBankPage.test.tsx src/components/student/StudentLayout.test.tsx src/lib/hooks/useShellStatus.test.ts`: 17/17 passed.
