# 22-03 SUMMARY — Sentry Monitoring

**Status**: COMPLETE (Sentry DSN pending production configuration)

## What was delivered

### Core monitoring module
- `src/lib/monitoring/sentry.ts` — env-gated Sentry init with PII scrubber
  - Only fires when `VITE_SENTRY_DSN` is non-empty AND `import.meta.env.PROD` is true
  - Strips PII fields before every event: `phone`, `sdt`, `full_name`, `submission`, `answer`, `file_url`
  - `initMonitoring()` called from `src/main.tsx` before `createRoot`

### Error boundary
- `src/components/shared/AppErrorBoundary.tsx` — `Sentry.ErrorBoundary` wrapper with Vietnamese fallback ("Đã có lỗi xảy ra" + "Tải lại trang" button)
- Wraps entire app tree in `src/App.tsx`

### Build integration
- `vite.config.ts` — `sentryVitePlugin` conditionally enabled (requires `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`)
- `build.sourcemap` enabled only when Sentry upload vars are present

### Documentation & config
- `docs/operations/monitoring.md` — Sentry setup guide, Non-PII event policy, source maps, Staging smoke test
- `.env.example` — added `VITE_SENTRY_DSN=` and `VITE_PUBLIC_SITE_URL=https://bumath.vn` placeholders

## Tests
- 10 unit tests for `sentry.ts` (init guard + PII scrubber)
- 3 unit tests for `AppErrorBoundary.tsx` (fallback renders, button present, healthy children)
- **13 tests total — all passing**

## Human checkpoint outcome
User does not yet have a Sentry account. DSN and smoke test deferred to when Sentry is provisioned.

## Commits
- `feat(22-03): add Sentry monitoring module with PII scrubber and tests`
- `feat(22-03): wire Sentry into app — ErrorBoundary, main.tsx, vite plugin, monitoring docs`
