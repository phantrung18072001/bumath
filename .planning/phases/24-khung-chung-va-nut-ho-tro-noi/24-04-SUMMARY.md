---
phase: 24-khung-chung-va-nut-ho-tro-noi
plan: 04
subsystem: routing-and-404
tags: [not-found, routing, coming-soon, gate, verification]
requires: [24-03]
provides:
  - "NotFound v2 with Abu encourage illustration"
  - "ComingSoonPage placeholder for Phase 26–30 shell links"
  - "Decoupled /quan-tri/* routes and global FloatingSupportButton in App.tsx"
  - "Phase 24 automated gate + 24-VERIFICATION.md + 24-UAT.md"
key-files:
  created:
    - src/pages/ComingSoonPage.tsx
    - .planning/phases/24-khung-chung-va-nut-ho-tro-noi/24-VERIFICATION.md
    - .planning/phases/24-khung-chung-va-nut-ho-tro-noi/24-UAT.md
  modified:
    - src/pages/NotFound.tsx
    - src/pages/NotFound.test.tsx
    - src/contexts/AuthContext.tsx
    - src/contexts/AuthContext.test.tsx
    - src/components/shared/RouteLoadingFallback.tsx
    - src/App.tsx
metrics:
  completed: 2026-12-16
---

# Phase 24 Plan 04: Routing, 404 v2 & Gate Summary

Implemented 404 v2 (`NotFound.tsx`), `ComingSoonPage.tsx`, v2 loading states (`AuthContext.tsx`, `RouteLoadingFallback.tsx`), unwrapped `<StudentLayout>` from `/quan-tri/*` routes, mounted v2 shell routes + global `<FloatingSupportButton />` in `App.tsx`, and ran the full Phase 24 verification gate.

## Verification

- `yarn ci:local` (Node 22): ESLint `0 errors` (`12 warnings`), Vitest `54/54` files (`364 passed | 20 todo (384)`), Vite build green.
- `yarn audit:bundle:public`: passed (0 forbidden preloads, 0 showcase leaks).
- `yarn audit:api`: passed (22/22 allowlisted).
- Next: Human UAT walkthrough (`24-UAT.md`, 10 cases).
