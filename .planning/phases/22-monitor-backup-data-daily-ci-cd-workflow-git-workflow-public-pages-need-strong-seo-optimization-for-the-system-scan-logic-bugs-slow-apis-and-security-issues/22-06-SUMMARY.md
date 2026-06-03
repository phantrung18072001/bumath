# Plan 22-06 Summary: Lighthouse CI Budgets

## Status: COMPLETE ✅

## Commit
- `7d6ba3a` — feat(22-06): add Lighthouse CI budget config for public routes

## Files Created/Modified
| File | Change |
|------|--------|
| `.lighthouserc.cjs` | LHCI config: 6 routes, 4 budget categories, skipAudits |
| `package.json` | Added `"lhci": "lhci autorun"` script |
| `yarn.lock` | Updated with `@lhci/cli` devDependency |

## Budget Results (all PASS)

| Route | SEO | Perf | A11y | BP |
|-------|-----|------|------|----|
| `/` | 1.00 ✅ | 0.81 ✅ | 0.92 ✅ | 0.95 ✅ |
| `/gioi-thieu` | 1.00 ✅ | 0.85 ✅ | 0.94 ✅ | 1.00 ✅ |
| `/thanh-toan` | 1.00 ✅ | 0.83 ✅ | 0.98 ✅ | 1.00 ✅ |
| `/huong-dan` | 1.00 ✅ | 0.83 ✅ | 0.94 ✅ | 1.00 ✅ |
| `/tai-lieu` | 1.00 ✅ | 0.78 ✅ | 0.98 ✅ | 1.00 ✅ |
| `/danh-muc` | 1.00 ✅ | 0.79 ✅ | 0.98 ✅ | 1.00 ✅ |

Thresholds: SEO≥0.95, Performance≥0.75, Accessibility≥0.90, Best-Practices≥0.90

## Key Technical Notes
- **skipAudits**: `third-party-cookies` (Google Fonts CDN — outside our control) and `valid-source-maps` (source maps are only built when `SENTRY_AUTH_TOKEN` is set — intentional design).
- **preset: desktop**: Static site optimized for desktop; mobile emulation would give false performance penalties on a dev machine.
- **Chrome found**: Chrome was present in the CI environment; no binary failure documented.
- **PWA off**: App is not a PWA; disabling avoids noise.
