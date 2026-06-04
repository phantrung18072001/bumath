# Bundle Loading Audit Handoff

## Current State

Implementation paused after Task 2 at the user's request so Copilot can continue.

Use this plan as the source of truth:

- `docs/superpowers/plans/2026-06-04-bundle-loading-audit.md`

The original approved spec is:

- `docs/superpowers/specs/2026-06-04-bundle-loading-audit-design.md`

## Completed Work

### Task 1: Public Bundle Audit Script

Completed and reviewed.

Commits:

- `c31228d` — `test: add public bundle preload audit`
- `b1c7c55` — `fix: harden public bundle audit script`
- `41db163` — `test: cover bundle audit cli failure`

Created/modified:

- `scripts/audit-public-bundle.mjs`
- `scripts/audit-public-bundle.test.ts`
- `package.json`

Result:

- Audit script checks `dist/index.html` for forbidden public initial modulepreloads:
  - `vendor-heic`
  - `vendor-katex`
  - `vendor-dnd`
  - `vendor-sentry`
- Tests cover parser robustness, import guard, and CLI non-zero failure.

### Task 2: ErrorBoundary/Sentry Decoupling

Completed and reviewed.

Commits:

- `b2d36aa` — `fix: decouple error boundary from eager sentry runtime`
- `f223b3d` — `fix: make route error boundary wrap children`
- `336093b` — `fix: guard sentry boundary capture helper`
- `a32711a` — `fix: harden sentry boundary capture tests`

Modified:

- `src/main.tsx`
- `src/lib/monitoring/sentry.ts`
- `src/components/shared/AppErrorBoundary.tsx`
- `src/components/shared/AppErrorBoundary.test.tsx`

Result:

- App shell no longer statically imports `@sentry/react`.
- `initMonitoring()` is dynamic and gated by production + `VITE_SENTRY_DSN`.
- `AppErrorBoundary` is a custom React boundary.
- `RouteErrorBoundary` wraps children and shows route-level fallback copy.
- `captureReactBoundaryError()` is internally guarded and initializes Sentry before capture.

## Verification Completed

Use Node 22 for verification because default Node `v18.20.8` fails current Vite/Rolldown startup.

```bash
PATH=/home/trungpd-teko-pro/.nvm/versions/node/v22.15.0/bin:$PATH yarn test src/lib/monitoring/sentry.test.ts src/components/shared/AppErrorBoundary.test.tsx
```

Result: PASS, 2 files, 14 tests.

```bash
PATH=/home/trungpd-teko-pro/.nvm/versions/node/v22.15.0/bin:$PATH yarn build
```

Result: PASS.

```bash
PATH=/home/trungpd-teko-pro/.nvm/versions/node/v22.15.0/bin:$PATH yarn audit:bundle:public
```

Result after Task 2: FAIL expected, only `vendor-katex` and `vendor-dnd` remain. `vendor-sentry` is no longer listed.

## Continue From Here

Start at:

- Task 3 in `docs/superpowers/plans/2026-06-04-bundle-loading-audit.md`

Pending:

1. Task 3: Add `RouteLoadingFallback` and wrap high-impact routes with `RouteErrorBoundary`.
2. Task 4: Move KaTeX CSS out of `src/index.css`.
3. Task 5: Patch confirmed async loading gaps.
4. Task 6: Final audit, operations summary, and Phase 22 verification.

## Phase 22 Integration

This work is an add-on to Phase 22 production hardening. When Tasks 3-6 are complete, update:

- `.planning/phases/22-monitor-backup-data-daily-ci-cd-workflow-git-workflow-public-pages-need-strong-seo-optimization-for-the-system-scan-logic-bugs-slow-apis-and-security-issues/22-SUMMARY.md`

Recommended additions:

- Add `scripts/audit-public-bundle.mjs` to key artifacts.
- Add bundle/loading audit to notable decisions.
- Add test count delta from new tests.
- Record final `yarn audit:bundle:public`, `yarn build`, and relevant test results.

## Scope Reminder

Do not add:

- build-time gzip/Brotli precompression
- self-host/Nginx config
- broad UI redesign
- Supabase RLS/API behavior changes

