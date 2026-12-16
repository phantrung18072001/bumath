---
phase: 24-khung-chung-va-nut-ho-tro-noi
verified: 2026-12-16T23:11:00Z
status: human_needed
score: 5/5 automated truths verified; human browser UAT pending
---

# Phase 24: Khung chung và nút hỗ trợ nổi — Verification Report

**Phase Goal:** Học sinh, tổ chấm và quản trị đều di chuyển trong khung bản 2 thương hiệu **"Toán Abu"** (thanh trên, cột trái, thanh đáy, nút nổi Hỗ trợ Zalo/Facebook, trang 404 v2) trên mọi cỡ màn hình mà không bị tràn viewport.

## Requirement & Decision Coverage

| Requirement / Decision | Automated Evidence | Status |
|---|---|---|
| `LAYOUT-01` (Thanh trên 62px Cam Abu, logo Abu + "Toán Abu", đề đặc sắc, chuông, tài khoản) | `AppTopBar.tsx`, `BellNotification.tsx`, `StudentLayout.test.tsx`, `BellNotification.test.tsx` | ✅ Automated pass (human visual check in `24-UAT.md` #2, #3) |
| `LAYOUT-02` (Cột trái 264px, thẻ cam thi thử động, 5 mục + gợi ý Zalo) | `StudentLayout.tsx`, `useShellStatus.ts`, `useShellStatus.test.ts`, `StudentLayout.test.tsx` | ✅ Automated pass (human visual check in `24-UAT.md` #4) |
| `LAYOUT-03` (Responsive ≥1024 / 720–1023 thanh đáy 5 mục / <720 / <480 đầu mèo; Viewport NO-SCROLL) | `StudentLayout.tsx`, `AppTopBar.tsx`, `StudentLayout.test.tsx` (NO-SCROLL classes verified) | ✅ Automated pass (human viewport check in `24-UAT.md` #5, #6) |
| `LAYOUT-04` (Khung quản trị/tổ chấm cùng theme, menu §3.1 gọn) | `AdminLayout.tsx`, `navigation.ts`, `AdminLayout.test.tsx`, `App.tsx` | ✅ Automated pass (human visual check in `24-UAT.md` #9) |
| `LAYOUT-05` + `D-01` (Nút nổi Hỗ trợ Zalo `0379 172 879` + Facebook `61580702137180`, ẩn ở phòng thi) | `brand.ts`, `FloatingSupportButton.tsx`, `FloatingSupportButton.test.tsx`, `MockExamAttemptPage.tsx` | ✅ Automated pass (human visual check in `24-UAT.md` #7, #8) |
| `THEME-07` partial (Trang 404 v2) | `NotFound.tsx`, `NotFound.test.tsx` | ✅ Automated pass (human visual check in `24-UAT.md` #10) |

## Automated Gate Summary

- `yarn ci:local` (Node 22): ESLint `0 errors` (`12 warnings`), Vitest `54/54` test files green, `vite build` green.
- `yarn audit:bundle:public`: green (no forbidden heavy vendor preloads, no `/__ui` leaks).
- `yarn audit:api`: green (`22/22` findings allowlisted).

## Human Verification Required

Complete all 10 cases in `.planning/phases/24-khung-chung-va-nut-ho-tro-noi/24-UAT.md` at `1440px`, `1024px`, `768px`, and `375px` before marking `LAYOUT-01..05` and Phase 24 `Complete`.
