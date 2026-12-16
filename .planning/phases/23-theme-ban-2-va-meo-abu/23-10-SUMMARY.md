---
phase: 23-theme-ban-2-va-meo-abu
plan: 10
subsystem: build
tags: [audit, dev-route, bundle]
requires: [23-09]
provides:
  - "DEV-gated /__ui route; findShowcaseLeak in audit-public-bundle"
key-files:
  modified:
    - src/App.tsx
    - scripts/audit-public-bundle.mjs
    - scripts/audit-public-bundle.test.ts
metrics:
  duration: ~5min
  completed: 2026-12-16
---

# Phase 23 Plan 10: Dev-only Route and Leak Audit Summary

`/__ui` is mounted only when `import.meta.env.DEV`; `findShowcaseLeak` fails the audit on showcase chunk names, the sentinel in JS, `/__ui` in index.html or public-routes.json. Verified: yarn test (347 pass), lint 0 errors, build:seo ok, audit:bundle:public passes, sentinel absent from dist.

## Deviations from Plan

None. `yarn build:seo` rewrote public/sitemap.xml (lastmod); reverted, not committed.

Requirements: THEME-04

## Self-Check: PASSED
