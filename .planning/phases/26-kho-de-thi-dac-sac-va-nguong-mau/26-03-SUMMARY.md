---
phase: 26-kho-de-thi-dac-sac-va-nguong-mau
plan: 03
status: complete
---

# Summary: 26-03 — Admin Exam Bank & Score Thresholds

## Implemented
- Created [ExamBankAdminPage.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/pages/admin/ExamBankAdminPage.tsx) and [ExamBankAdminPage.test.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/pages/admin/ExamBankAdminPage.test.tsx): quick-publish & edit modal (title, school, 34 provinces, year, 4 exam types, exam PDF, optional solution PDF, publish switch), accent-insensitive admin filters, show/hide toggle, and delete confirmation.
- Created [ThresholdsAdminPage.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/pages/admin/ThresholdsAdminPage.tsx) and [ThresholdsAdminPage.test.tsx](file:///home/trungpd-teko-pro/Desktop/In%20another%20life/BumathX/bumath/src/pages/admin/ThresholdsAdminPage.test.tsx): 4-tier §5.2 editor with locked WCAG color pairs & cutoffs, editable labels, Abu expressions, advice, and `{ratio}` headline templates, sticky live `BmScoreSlip` preview, and default reset.

## Verified
- `yarn test:fast src/pages/admin/ExamBankAdminPage.test.tsx src/pages/admin/ThresholdsAdminPage.test.tsx`: 4/4 passed.
