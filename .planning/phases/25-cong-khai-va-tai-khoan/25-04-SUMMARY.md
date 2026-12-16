---
phase: 25-cong-khai-va-tai-khoan
plan: 04
subsystem: public-pages-v2
tags: [landing, header, footer, about, seo, v2-theme]
requires:
  - phase: 25-02
    provides: "getPostAuthRoute role redirects"
  - phase: 25-03
    provides: "useFreePreviewLink hook for public Trial CTAs"
provides:
  - "Public Cam Abu Header (4 nav links + BuMath-X + Abu) and v2 Footer"
  - "Pure grade-10 Landing / (bm-grid-paper Hero, 2 tracks, 4 highlights, 4.000.000đ 2-installment tuition, testimonials + Abu CTA band)"
  - "V2 /gioi-thieu keeping Lê Hoàng Anh profile & achievements without grades 6-8 or /#tu-van"
  - "Updated SEO route metadata and JSON-LD for / and /gioi-thieu"
key-files:
  created:
    - src/components/landing/TracksSection.tsx
    - src/components/landing/HighlightsSection.tsx
    - src/components/landing/TuitionSection.tsx
    - src/pages/Index.test.tsx
    - src/pages/GioiThieu.test.tsx
  modified:
    - src/components/landing/Header.tsx
    - src/components/landing/Footer.tsx
    - src/components/landing/HeroSection.tsx
    - src/components/landing/TestimonialsSection.tsx
    - src/pages/Index.tsx
    - src/pages/GioiThieu.tsx
    - src/lib/seo/public-routes.json
    - src/lib/seo/structured-data.ts
metrics:
  completed: 2026-12-17
---

# Phase 25 Plan 04: Public Header, Landing, About & SEO Summary

Redesigned public `Header`, `Footer`, Landing `/` (`HeroSection`, `TracksSection`, `HighlightsSection`, `TuitionSection`, `TestimonialsSection`), `/gioi-thieu`, and SEO metadata under the **BuMath-X** v2 design system — purely focused on grade-10 entrance prep, removing grades 7–8, 6-package pricing, and the Google Sheets consultation form.

## Verification

- `yarn test:fast src/pages/Index.test.tsx src/pages/GioiThieu.test.tsx src/components/shared/Seo.test.tsx`: 3/3 files, 11/11 tests passed.
