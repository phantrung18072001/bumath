# Plan 22-05 Summary — Security/Performance Audit

**Status**: ✅ Complete  
**Committed**: `3e8c7aa`, `d715f0d`

## What was built

### Task 1: API Query Audit Script
- `scripts/audit-api-queries.mjs` — static scanner for 4 risky Supabase patterns:
  - `select('*')` wildcard column selects
  - `createSignedUrl` inside `.map()` fan-out
  - `fetch*Paginated` functions missing `.range()`
  - `fetchAll*` / `fetch*ForAdmin` functions missing `.range()` or `.limit()`
- `scripts/audit-api-queries.test.ts` — 7 unit tests for scanner logic
- `docs/operations/security-performance-audit.md` — findings, allowlist rationale, Supabase Advisor notes, remediation log
- `package.json`: added `"audit:api": "node scripts/audit-api-queries.mjs"` script

### Task 2: Hotspot Fixes + Security Regression Tests
- **`courses.ts`** `fetchAllCourses()`: added `.limit(500)` — was a true unbounded table scan
- **`exams.ts`** `fetchExamSessionsForAdmin()`: added `.limit(200)` — was a true unbounded table scan
- **`src/lib/supabase.test.ts`**: 2 new security regression tests asserting no service-role env vars leak into the browser bundle
- **`src/lib/api/exams.test.ts`**: 4 new tests asserting student exam functions (`startExamAttempt`, `submitExamAttempt`, `saveExamAttemptAnswers`, `fetchOpenExamSessionsForStudent`) use RPCs only, never direct table access

### Task 3: Supabase Advisor Triage
- **Security**: `lessons_view` SECURITY DEFINER warning — reviewed, accepted as false positive (view uses `security_invoker=true`; SECURITY DEFINER scoped to `has_grade_access()` helper only)
- **Performance**: warnings only, no HIGH/CRITICAL findings — deferred to future milestone

## Verification

- `yarn audit:api` → exit 0, all 22 findings allowlisted
- `yarn test` → 9 new tests pass (total: 178 passing, 19 pre-existing failures unchanged)
- All hotspot fixes applied and documented in audit doc
