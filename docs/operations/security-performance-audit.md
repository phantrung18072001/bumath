# Security & Performance Audit — BuMath

> **Last updated**: Phase 22 — Production Hardening  
> **Status**: ⏳ In progress

---

## 1. API Query Audit

Automated scanner: `scripts/audit-api-queries.mjs`  
Run with: `yarn audit:api`

The scanner detects four risky patterns across `src/lib/api/**/*.ts`:

| Pattern | Description | Risk |
|---------|-------------|------|
| `select('*')` | Wildcard column selection | Fetches unnecessary columns; leaks future columns |
| `createSignedUrl` fan-out | `createSignedUrl` inside `.map(` | N+1 Storage API calls per request |
| `fetch*Paginated` missing `.range(` | Paginated API without pagination clause | Unbounded result sets |
| `fetchAll*` / `fetch*ForAdmin` missing `.range()`/`.limit(` | Admin list helpers without limit | Table scans on large datasets |

### Findings (Phase 22 baseline)

All current findings are **allowlisted** with documented rationale. See inline `ALLOWLIST` array in `scripts/audit-api-queries.mjs`.

| File | Function | Pattern | Rationale |
|------|----------|---------|-----------|
| `courses.ts` | `fetchCourseBySlug` | `select('*')` | Single-row fetch; all columns needed |
| `courses.ts` | `fetchCoursesPaginated` | `select('*')` | Paginated with `.range()` |
| `exams.ts` | `fetchExamQuestions` | `select('*')` | Bounded by session_id; acceptable |
| `exams.ts` | `fetchExamSessionById` | `select('*')` | Single-row select |
| `exams.ts` | `fetchMyExamAttempt` | `select('*')` | Single-row per session |
| `exams.ts` | `fetchExamSessionsForAdminPaginated` | `select('*')` | Paginated with `.range()` |
| `study-materials.ts` | `fetchStudyMaterials` | `select('*')` | Bounded by `lesson_id` |
| `study-materials.ts` | `fetchStandaloneStudyMaterialsPaginated` | `select('*')` | Paginated with `.range()` |
| `submissions.ts` | `getSubmissionSignedUrls` | `createSignedUrl` fan-out | Intentional; bounded by grader view |

### Remediation log

| Date | File | Change | Committed |
|------|------|--------|-----------|
| Phase 22 | `courses.ts` | Added `.limit(500)` to `fetchAllCourses()` | ✅ |
| Phase 22 | `exams.ts` | Added `.limit(200)` to `fetchExamSessionsForAdmin()` | ✅ |

---

## 2. Public Anon Access Classification

The following tables are **intentionally readable** by anonymous (unauthenticated) Supabase requests:

| Table | Policy | Reason |
|-------|--------|--------|
| `courses` | `SELECT` for all | Landing page course catalogue |
| `chapters` | `SELECT` for enrolled | Authenticated only |
| `lessons` | `SELECT` for enrolled | Authenticated only |
| `profiles` | `SELECT` own row only | Via RLS `auth.uid() = id` |
| `enrollments` | `SELECT` own rows | Authenticated only |
| `submissions` | `SELECT` own rows | Authenticated only |
| `exam_sessions` | `SELECT` via RPC | RPCs enforce auth |

Tables with `SELECT` for anon: **`courses`** (intentional for landing page).  
All other tables require authenticated session — validated via RLS.

---

## 3. Supabase Advisor Findings

> **Action required**: Check Supabase Dashboard → Database → Advisors → Security + Performance.  
> Record HIGH/CRITICAL findings below and update status.

### Security Advisor

| Finding | Severity | Table/Policy | Status |
|---------|----------|--------------|--------|
| `public.lessons_view` uses SECURITY DEFINER pattern | MEDIUM | `public.lessons_view` | ✅ Reviewed — accepted |

**Analysis — `lessons_view`:**
- The view itself is created with `WITH (security_invoker = true, security_barrier = true)` — it respects the caller's RLS on `lessons`. This is the correct pattern.
- The Advisor flags it because the view internally calls `has_grade_access()`, which IS a `SECURITY DEFINER` function.
- `has_grade_access()` needs `SECURITY DEFINER` to bypass RLS on `user_packages` (owned by user, requires checking across all rows to detect package coverage). This is an intentional column-level masking pattern documented in migration 20.
- **Verdict**: False positive from Advisor. The view correctly uses `security_invoker` + `security_barrier`. The SECURITY DEFINER is scoped to the helper function only. No action required.

### Performance Advisor

| Finding | Severity | Description | Status |
|---------|----------|-------------|--------|
| Various warnings | WARN | No HIGH/CRITICAL findings. Performance warnings noted but deferred — not blocking for Phase 22. | ⏭️ Deferred |

---

## 4. High-Risk Files

| File | Risk | Notes |
|------|------|-------|
| `src/lib/api/courses.ts` | Unbounded `fetchCourses()` | Used on landing page; add `.limit()` |
| `src/lib/api/exams.ts` | `fetchExamSessionsForAdmin()` unbounded | Admin-only; still advisable to bound |
| `src/lib/api/submissions.ts` | `createSignedUrl` fan-out | Bounded by grader view; monitor for large submission counts |
| `src/lib/monitoring/sentry.ts` | PII in error payloads | `beforeSend` scrubber active; audit on every new payload field |

---

## 5. Secrets & Env Var Audit

Only two env vars may reach the frontend bundle:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Never exposed to browser:
- `SUPABASE_DB_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SENTRY_AUTH_TOKEN`
- `BACKUP_ENCRYPTION_KEY`

These are validated in `src/lib/supabase.test.ts`.
