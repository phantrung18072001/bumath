# Phase 22: Monitor, Backup Data Daily, CI/CD Workflow, SEO, and System Scans - Research

**Researched:** 2026-05-29  
**Domain:** Operations, backup, CI/CD, SEO, performance, and security hardening for a Vite React Supabase LMS  
**Confidence:** HIGH for repo facts and official-doc-backed recommendations; MEDIUM for exact production backup destination because no production infra target is configured in repo

## User Constraints

No `22-CONTEXT.md` exists for this phase. Locked decisions, discretion areas, and deferred ideas were not provided by `/gsd:discuss-phase`.

User-provided phase scope:

- Monitoring and operational health for a Vite React/Supabase app.
- Daily data backup strategy for Supabase-facing data and env/config safety.
- CI/CD and git workflow suitable for Yarn 4/Vite/Vitest/ESLint.
- SEO optimization for public landing/content pages.
- Systematic scans for logic bugs, slow APIs, and security issues.
- Concrete repo files likely affected and verification commands.

## Project Constraints (from CLAUDE.md and AGENTS.md)

- Use Yarn 4.11.0. Prefer `yarn`; avoid mixing package managers or lockfile updates.
- Commands: `yarn dev`, `yarn build`, `yarn build:dev`, `yarn lint`, `yarn test`, `yarn test:watch`, `yarn preview`.
- React components use TypeScript `.tsx`, two-space indentation, double quotes, semicolons where existing style uses them.
- Use `@/` alias for imports from `src` when it improves readability.
- Prefer shadcn/ui or Radix primitives before custom UI. Add missing shadcn components with `yarn dlx shadcn@latest add <name>`.
- Invoke `ui-ux-pro-max` before designing or significantly changing UI.
- Public product focus is Vietnamese THCS math grades 7-9 and specialized math exam prep.
- Tests are Vitest + React Testing Library in jsdom, colocated as `*.test.ts` or `*.test.tsx`; setup is `src/test/setup.ts`.
- Run `yarn test` before submitting changes; run `yarn lint` for TypeScript and React Hooks rule coverage.
- Do not commit real secrets. Required env vars include `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_APPS_SCRIPT_ENDPOINT`.
- Supabase migrations live in `supabase/migrations/` and are named `YYYYMMDD_NN_description.sql`.
- Existing RLS convention: use `get_my_role()` and existing SECURITY DEFINER helpers where needed; avoid recursive direct profile subqueries in policies.
- Fixed viewport shell rule: root uses `h-screen overflow-hidden flex flex-col`; main uses `flex-1 min-h-0 overflow-y-auto`; do not add wrapper borders/padding/margins that create body scroll.

## Summary

Phase 22 should be planned as five coordinated hardening tracks: observability, backup/restore, CI/CD governance, public SEO, and audit scans. The app is already a Vite React SPA with Supabase Auth/Postgres/Storage, many RLS migrations, and an existing `.github/workflows/ci.yml` that runs install, lint, test, and build on `main` and PRs. The planning work should extend this baseline instead of replacing it.

The biggest planning risk is backup scope. Supabase database dumps protect Postgres data, but this app also stores user submissions, course thumbnails, exam images, and study materials in Supabase Storage buckets. A valid daily backup plan must include both database dumps and Storage object export plus a documented restore drill. Supabase's official CLI backup guide uses `supabase db dump` for roles, schema, and data, and its restore guidance separately calls out auth/storage schema diffs and Storage object migration scripts.

The SEO track should not rely only on `react-helmet-async` in a client-rendered SPA. Google says JavaScript content can be seen, but also documents limitations and recommends server-side rendering, static rendering, or hydration instead of dynamic rendering workarounds. For this Vite app, the practical plan is route-level metadata plus static prerendered HTML snapshots for public routes (`/`, `/gioi-thieu`, `/thanh-toan`, `/huong-dan`, `/tai-lieu`, `/danh-muc`, public course pages) and generated `sitemap.xml`/`robots.txt`.

**Primary recommendation:** Split Phase 22 into separate plans for CI/CD baseline, backups, monitoring, SEO/prerendering, and security/performance audit, with each plan ending in an automated verification command.

## Standard Stack

### Core

| Library / Service | Version | Purpose | Why Standard |
|---|---:|---|---|
| React | 18.3.1 in repo | UI runtime | Existing app standard; do not upgrade during this hardening phase. |
| Vite | 5.4.19 in repo | Build/dev server | Existing production build path; Vite official static deployment assumes `dist/` and build scripts. |
| TypeScript | 5.8.3 in repo | Type checking | Existing config; strict mode is off, so scans/tests need to compensate. |
| Yarn | 4.11.0 in repo and local | Package manager | Required by CLAUDE.md/AGENTS.md and current `packageManager`. |
| Supabase JS | 2.78.0 pinned | Auth, database, storage, realtime | Existing data/auth/storage layer. Keep pinned because project state notes Node 18 compatibility concern. |
| GitHub Actions | Existing `.github/workflows/ci.yml` | CI and scheduled backup automation | Already configured for PR/main checks and Node 20 CI. |
| Supabase CLI | Current upstream v2.101.0 observed in release search; not installed locally | DB dump, linked diff, backup/restore operations | Official Supabase backup docs use CLI `db dump` for roles/schema/data. Install in CI, do not require local manual install for phase implementation. |
| Sentry React SDK | 10.55.0 verified by `npm view` on 2026-05-29 | Browser error and performance monitoring | Mature browser monitoring with source maps and React integration. Use only when DSN/project exists. |
| @sentry/vite-plugin | 5.3.0 verified by `npm view` on 2026-05-29 | Vite source map upload | Pairs with Sentry releases so production stack traces are readable. |

### Supporting

| Library / Tool | Version | Purpose | When to Use |
|---|---:|---|---|
| react-helmet-async | 3.0.0 verified by `npm view` on 2026-05-29 | Route-level title/meta/canonical tags during hydration | Use for client-side metadata, but pair with prerender/static HTML for SEO-critical routes. |
| @lhci/cli | 0.15.1 verified by `npm view` on 2026-05-29 | Lighthouse CI budgets for performance, SEO, accessibility | Add after route metadata/prerendering so budgets reflect target pages. |
| Existing Vitest | 3.2.4 in repo | Logic, API wrapper, route behavior tests | Add focused tests for SEO route config, backup script dry-run helpers, security-sensitive API behavior. |
| Existing ESLint | 9.32.0 in repo | Static quality gate | Keep current `yarn lint`; add targeted checks/scripts rather than enabling strict TS globally in this phase. |
| GitHub Dependabot / code scanning | GitHub-native | Dependency and supply-chain visibility | Add config if repository settings allow it; otherwise document setup. |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|---|---|---|
| Sentry | LogRocket, Datadog RUM, Supabase Logflare | Sentry is lower-friction for React errors/perf and source maps; Datadog is heavier and costlier. |
| Static prerender for public routes | Migrate public pages to Next.js/Astro | Migration is larger than this phase; prerendering is the smallest SEO improvement compatible with Vite SPA. |
| GitHub Actions scheduled backups | Supabase built-in paid daily backups only | Built-in DB backups do not document repo-specific Storage export or restore drill; scheduled export gives project-owned copy. |
| LHCI | Manual Lighthouse checks | CI budgets prevent SEO/perf regressions from shipping silently. |

**Installation:**

```bash
yarn add @sentry/react react-helmet-async
yarn add -D @sentry/vite-plugin @lhci/cli
```

Use `yarn`, not `npm`. The repo currently contains `package-lock.json` and `bun.lockb`; the planner should include a lockfile hygiene task to either remove stale non-Yarn lockfiles intentionally or document why they remain.

**Version verification performed:**

```bash
npm view @sentry/react version time.modified       # 10.55.0, modified 2026-05-28
npm view @sentry/vite-plugin version time.modified # 5.3.0, modified 2026-05-12
npm view react-helmet-async version time.modified  # 3.0.0, modified 2026-03-03
npm view @lhci/cli version time.modified           # 0.15.1, modified 2025-06-25
```

## Architecture Patterns

### Recommended Project Structure

```text
.github/
├── workflows/
│   ├── ci.yml                 # existing quality gate, extend with permissions/cache/artifacts
│   ├── deploy.yml             # add only if deployment is not handled by Vercel/GitHub Pages setting
│   └── supabase-backup.yml    # scheduled daily DB + Storage export
├── dependabot.yml             # optional dependency/security updates
└── CODEOWNERS                 # protect workflow, package, and Supabase changes

scripts/
├── backup-supabase-storage.mjs # service-role Storage export, no client secrets in Vite
├── verify-backup-manifest.mjs  # checks dump/files/checksums exist
├── generate-sitemap.mjs        # emits public/sitemap.xml from route constants
└── audit-public-routes.mjs     # optional static route/metadata assertion

src/
├── components/shared/Seo.tsx   # Helmet wrapper for title/description/canonical/OG/JSON-LD
├── lib/seo/
│   ├── routes.ts              # public route metadata source of truth
│   └── structured-data.ts     # Organization, Course, Breadcrumb JSON-LD helpers
├── lib/monitoring/
│   └── sentry.ts              # guarded Sentry.init
└── test/
    └── seo-test-utils.tsx     # route metadata render helper
```

### Pattern 1: Observability Boundary

**What:** Initialize monitoring once near `src/main.tsx`, guarded by env vars and production mode. Add a React error boundary around the app shell and route-level breadcrumbs/tags for role and route, but never attach PII such as student names, phone numbers, submission contents, or file URLs.

**When to use:** Browser runtime errors, failed route renders, slow route transitions, and Supabase API failures that need production visibility.

**Example:**

```typescript
// Source: Sentry React docs, adapted for Vite env gating
import * as Sentry from "@sentry/react";

export function initMonitoring() {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!dsn || !import.meta.env.PROD) return;

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0.1,
    beforeSend(event) {
      delete event.user;
      return event;
    },
  });
}
```

### Pattern 2: Project-Owned Daily Backup

**What:** Add a scheduled GitHub Actions workflow that exports database roles/schema/data and Storage bucket objects, writes a manifest with counts/checksums, uploads encrypted output to a configured backup destination, and fails loudly on partial backup.

**When to use:** Daily production backup, pre-migration backup, and restore-drill artifact generation.

**Example:**

```yaml
# Source: Supabase CLI backup docs + GitHub Actions scheduled workflow pattern
name: Supabase backup

on:
  schedule:
    - cron: "0 19 * * *" # 02:00 Asia/Ho_Chi_Minh
  workflow_dispatch:

permissions:
  contents: read

jobs:
  backup:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: yarn
      - run: corepack enable
      - run: yarn install --immutable
      - run: supabase db dump --db-url "$SUPABASE_DB_URL" -f backup/schema.sql
        env:
          SUPABASE_DB_URL: ${{ secrets.SUPABASE_DB_URL }}
```

Planner should flesh this out with roles/data dumps, Storage export, encryption/upload target, and retention policy.

### Pattern 3: SEO Metadata Source of Truth

**What:** Keep public route metadata in typed route constants; `Seo` renders Helmet tags; sitemap generation and tests read the same constants.

**When to use:** Any public route or course/category page that should rank or produce social previews.

**Example:**

```typescript
export const publicSeoRoutes = [
  {
    path: "/",
    title: "BuMath-X | Học Toán Online Lớp 7-9 & Ôn Thi Chuyên",
    description: "Nền tảng học Toán online cho học sinh THCS và ôn thi chuyên Toán.",
  },
  {
    path: "/tai-lieu",
    title: "Kho tài liệu Toán THCS miễn phí | BuMath-X",
    description: "Tải tài liệu Toán lớp 7, 8, 9 và ôn thi chuyên theo từng chủ đề.",
  },
] as const;
```

### Pattern 4: Audit-First Bug and Slow API Scan

**What:** Inventory Supabase calls in `src/lib/api`, identify `.select('*')`, unbounded list queries, sequential waterfall patterns, Storage signed URL fan-out, and RLS-sensitive RPCs. Convert high-risk findings into tests before code changes.

**When to use:** Performance/security scan plan and regression prevention.

**Repo signals found:** `src/lib/api/courses.ts`, `src/lib/api/study-materials.ts`, `src/lib/api/exams.ts`, `src/lib/api/submissions.ts`, `src/pages/TaiLieuPage.tsx`, and `src/pages/student/CoursesPage.tsx` contain relevant query and signed URL paths.

### Anti-Patterns to Avoid

- **Client-only SEO for important public pages:** Helmet-only metadata appears after JS execution; pair with prerender/static HTML for crawl-critical pages.
- **Backing up only Postgres:** Storage buckets contain learning/submission files and thumbnails; database backups only store object metadata, not enough for full recovery.
- **Putting service role keys in Vite env:** `VITE_*` values are browser-exposed. Service role, DB URL, Sentry auth token, and backup destination credentials belong only in GitHub environment secrets.
- **Global CI write permissions:** GitHub recommends least-privilege `GITHUB_TOKEN`; use `contents: read` by default and elevate only deploy jobs.
- **Turning on strict TypeScript globally as part of this phase:** Too broad. Add targeted tests and lint/audit scripts first.
- **Bulk public Storage permissions without route-level need:** Public materials may be intended, but submissions/exam/admin data must remain private and signed.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---|---|---|---|
| Browser error/performance telemetry | Custom `window.onerror` and console log collector | Sentry React SDK + source maps | Handles stack traces, releases, sampling, browser context, and issue grouping. |
| Database dumps | Manual SQL export through dashboard copy/paste | Supabase CLI `db dump` / `pg_dump` in scheduled workflow | Official path; repeatable and automatable. |
| Query performance diagnosis | Guess indexes from code alone | Supabase Performance Advisor and `index_advisor` | Official advisor detects missing indexes and RLS/setup issues. |
| Security audit of RLS | Manual skim only | Supabase Security Advisor plus migration review tests | Advisors automatically flag common RLS and security setup issues. |
| SEO quality gate | Human-only Lighthouse checks | Lighthouse CI (`@lhci/cli`) | Repeatable budgets in PRs/main. |
| Sitemap XML string concatenation in components | Route-specific hand-edited XML | Script generated from typed SEO route constants | Prevents public route drift. |
| Git workflow safety | Informal branch rules | GitHub branch protection, CODEOWNERS, required CI checks | Protects `.github/`, `supabase/`, `package.json`, and production deploy workflow. |

**Key insight:** This phase is mostly about repeatability. Manual dashboards, one-off local checks, and browser-only metadata are the failure modes.

## Common Pitfalls

### Pitfall 1: Supabase Backup Scope Is Incomplete

**What goes wrong:** Database dump succeeds, but restored project has missing submission images, course thumbnails, study material PDFs/images, and exam images.  
**Why it happens:** Storage object bytes are separate operational data even when `storage.objects` metadata exists in Postgres.  
**How to avoid:** Plan DB dump plus recursive Storage bucket export for `assignments` and `study-materials`, then restore-test both.  
**Warning signs:** Backup manifest only lists `.sql` files; no object counts/checksums by bucket.

### Pitfall 2: Secrets Leak Through Frontend Env or CI Logs

**What goes wrong:** Service role key, database URL, Sentry token, or backup cloud key enters bundled JS or GitHub logs.  
**Why it happens:** Vite exposes `VITE_*` variables to the browser; shell commands can echo secrets on failure.  
**How to avoid:** Keep privileged values in GitHub environment secrets without `VITE_`; avoid printing env; audit workflow logs. GitHub docs recommend auditing secret handling and rotating secrets periodically.  
**Warning signs:** Backup scripts read `import.meta.env`; workflow has `set -x`; secrets appear in build output or logs.

### Pitfall 3: SEO Is Implemented But Not Crawlable Enough

**What goes wrong:** Page title changes in the browser but raw HTML for public routes still has one generic title/description, no canonical, no route-specific OG, and no sitemap.  
**Why it happens:** SPA metadata is generated after JS loads. Google can render JS but documents limitations and recommends SSR/static rendering/hydration for JS-generated content.  
**How to avoid:** Add route metadata constants, Helmet, generated sitemap, and prerendered HTML for public routes.  
**Warning signs:** `curl /tai-lieu` returns the same `<title>` as `/`; Lighthouse SEO passes only the homepage.

### Pitfall 4: CI/CD Mixes Package Managers

**What goes wrong:** CI installs with Yarn, but `package-lock.json` or `bun.lockb` causes confusion and accidental dependency drift.  
**Why it happens:** Repo contains `yarn.lock`, `package-lock.json`, and `bun.lockb`.  
**How to avoid:** Plan a lockfile hygiene decision; keep Yarn-only unless there is a documented reason.  
**Warning signs:** PRs modify multiple lockfiles; Actions cache key uses npm while install uses Yarn.

### Pitfall 5: Performance Fixes Are Not Verified Against Real Supabase Behavior

**What goes wrong:** Code looks faster locally but production still has slow list pages or signed URL fan-out.  
**Why it happens:** jsdom tests do not measure database cost, and `.select('*')`/fan-out patterns can hide in API wrappers.  
**How to avoid:** Use Supabase Performance Advisor, `index_advisor`, API wrapper tests, and Lighthouse route budgets.  
**Warning signs:** No `.range()` on list queries; signed URLs generated for every card at once; no count/index review.

### Pitfall 6: RLS Changes Break Public Pages

**What goes wrong:** SEO/public browsing pages silently lose data because anon policies are tightened incorrectly.  
**Why it happens:** Public routes rely on anon read policies for courses/catalogue and standalone study materials.  
**How to avoid:** Add smoke tests for public data APIs and document which anon policies are intentional before security hardening.  
**Warning signs:** Security plan says "remove all anon access" without route-by-route classification.

## Code Examples

### Route-Level SEO Component

```tsx
// Source: react-helmet-async pattern, adapted for this Vite SPA
import { Helmet } from "react-helmet-async";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd?: object;
}

export function Seo({ title, description, path, image = "/bumathx.png", jsonLd }: SeoProps) {
  const origin = import.meta.env.VITE_PUBLIC_SITE_URL ?? "https://bumath.vn";
  const canonical = `${origin}${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${origin}${image}`} />
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
```

### Supabase DB Dump Commands

```bash
# Source: Supabase official "Backup and Restore using the CLI"
supabase db dump --db-url "$SUPABASE_DB_URL" -f backup/roles.sql --role-only
supabase db dump --db-url "$SUPABASE_DB_URL" -f backup/schema.sql
supabase db dump --db-url "$SUPABASE_DB_URL" -f backup/data.sql --use-copy --data-only -x "storage.buckets_vectors" -x "storage.vector_indexes"
```

### CI Hardening Baseline

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: yarn
      - run: corepack enable
      - run: yarn install --immutable
      - run: yarn lint
      - run: yarn test
      - run: yarn build
```

## Runtime State Inventory

This phase is an operations/security/CI migration-style phase. Runtime state matters.

| Category | Items Found | Action Required |
|---|---|---|
| Stored data | Supabase Postgres tables from migrations: `profiles`, `courses`, `chapters`, `lessons`, `enrollments`, `lesson_progress`, `submissions`, `packages`, `user_packages`, `study_materials`, `lesson_chat_messages`, exam tables, and migration history. | Database backup/export plus restore drill. Include auth/storage schema diffs if dashboard-side changes exist. |
| Live service config | Supabase project settings, Auth settings, RLS/advisor state, Storage buckets/policies, Realtime publication, Vercel/GitHub Pages deployment settings, GitHub branch protection/secrets/environments. | Document manual inventory and add setup checklist because not all state lives in git. |
| OS-registered state | None found in repo. Local `vercel`, `supabase`, and Docker CLIs are not installed/detected; no systemd/pm2/cron files found. | None for implementation; CI should install required tools explicitly. |
| Secrets/env vars | `.env.example` lists browser-safe public values only: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APPS_SCRIPT_ENDPOINT`. Phase 22 will need non-browser secrets: `SUPABASE_DB_URL`, service role key for Storage backup, backup destination credentials, optional `SENTRY_AUTH_TOKEN`. | Add GitHub environment secrets; never prefix privileged values with `VITE_`; update `.env.example` only for browser-safe optional `VITE_SENTRY_DSN` and `VITE_PUBLIC_SITE_URL`. |
| Build artifacts | `dist/` ignored; repo contains multiple lockfiles (`yarn.lock`, `package-lock.json`, `bun.lockb`) and Yarn node-modules linker. | Plan lockfile hygiene. Build artifact backup is not needed; production deploy should rebuild from source. |

## State of the Art

| Old Approach | Current Approach | When Changed / Verified | Impact |
|---|---|---|---|
| Manual dashboard DB export | Supabase CLI `db dump` for roles/schema/data | Official docs checked 2026-05-29 | Backup becomes scriptable and restorable. |
| Built-in daily backup only | Built-in backup plus project-owned DB/Storage export and restore drill | Research conclusion | Covers Storage files and configuration drift. |
| Helmet-only SPA SEO | Route metadata + sitemap + static prerender for public routes | Google Search docs checked 2026-05-29 | Crawlers see useful metadata/content before JS. |
| PR checks only | Required CI, least-privilege permissions, CODEOWNERS, optional deploy workflow | GitHub docs checked 2026-05-29 | Safer git workflow and deployment gate. |
| Manual Lighthouse | Lighthouse CI in GitHub Actions | LHCI docs checked 2026-05-29 | Prevents SEO/performance regression. |
| Guessing slow APIs | Supabase Performance Advisor + `index_advisor` + code audit | Supabase docs checked 2026-05-29 | Index/API decisions become evidence-based. |

**Deprecated/outdated:**

- Dynamic rendering as the primary SEO solution: Google documents it as a workaround, not a recommended long-term solution.
- Dashboard-only migration/backup process: too manual and does not cover repeatability or restore verification.
- Global write permissions in Actions: least-privilege `GITHUB_TOKEN` is the current recommendation.

## Open Questions

1. **What is the production hosting target: Vercel or GitHub Pages?**
   - What we know: `vercel.json` exists with SPA rewrite and `X-Frame-Options`; older docs mention GitHub Pages; `vite.config.ts` currently has no GitHub Pages `base` logic.
   - What's unclear: Whether production deploy is Vercel, GitHub Pages, or manual.
   - Recommendation: Planner should add a first task to confirm hosting, then configure deploy workflow and `VITE_PUBLIC_SITE_URL` accordingly.

2. **Where should backups be stored?**
   - What we know: GitHub Actions can schedule export, but repo has no S3/R2/GCS destination configured.
   - What's unclear: Preferred storage provider, retention, encryption policy, and restore SLA.
   - Recommendation: Default to Cloudflare R2 or S3-compatible storage with lifecycle retention and encrypted archives; if unavailable, use short-retention GitHub artifacts only as a temporary fallback.

3. **Is Supabase project on Free, Pro, Team, or Enterprise?**
   - What we know: Supabase native backup capability/retention depends on plan.
   - What's unclear: Current production plan and PITR status.
   - Recommendation: Inventory Supabase backup settings before implementation; do not assume native backups are sufficient.

4. **Can the repo use paid monitoring?**
   - What we know: Sentry is recommended technically.
   - What's unclear: Whether a Sentry org/project and DSN are available.
   - Recommendation: Implement Sentry behind env guards and make it no-op without `VITE_SENTRY_DSN`.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|---|---|---:|---|---|
| Node.js | Vite/Yarn local verification | yes | 18.20.8 local; CI uses 20 | CI already uses Node 20; local can still run current pinned Supabase JS. |
| Yarn | Install/build/test | yes | 4.11.0 | None; required by project. |
| Git | Git workflow and commit | yes | 2.34.1 | None. |
| GitHub CLI (`gh`) | Optional branch/protection inspection | yes | 2.92.0 | Use GitHub web UI/manual docs. |
| Supabase CLI | DB backup/diff | no | not installed locally | Install in GitHub Actions; local manual install optional. |
| Vercel CLI | Optional deploy inspection | no | not installed locally | Use Vercel dashboard/GitHub integration. |
| Docker | Supabase local/CLI restore drills | not checked as available; no output from CLI probe | unknown | Restore drill can run in CI or against throwaway Supabase project. |
| Backup storage CLI | Daily backup upload | no configured provider found | unknown | Add provider-specific setup after choosing S3/R2/GCS. |

**Missing dependencies with no fallback:**

- Backup destination credentials/provider are not defined. Planner must choose or request them before a real daily backup can be completed.

**Missing dependencies with fallback:**

- Supabase CLI not local: install in CI workflow.
- Vercel CLI not local: use dashboard/GitHub integration unless deploy workflow requires CLI.

## Validation Architecture

### Test Framework

| Property | Value |
|---|---|
| Framework | Vitest 3.2.4 + Testing Library + jsdom |
| Config file | `vitest.config.ts`, setup `src/test/setup.ts` |
| Quick run command | `yarn test` |
| Full suite command | `yarn lint && yarn test && yarn build` |

### Phase Requirements -> Test Map

No formal phase requirement IDs are mapped yet. Use these planning requirements:

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|---|---|---|---|---|
| PH22-MON-01 | Monitoring initializes only when configured and does not attach PII | unit | `yarn test src/lib/monitoring/sentry.test.ts` | no - Wave 0 |
| PH22-BACKUP-01 | Backup scripts produce manifest and fail on missing DB/Storage output | unit/smoke | `yarn test scripts/backup-supabase-storage.test.ts` or script dry run | no - Wave 0 |
| PH22-CI-01 | CI uses Yarn immutable install, lint, test, build, least-privilege permissions | config review | `yarn lint && yarn test && yarn build` plus workflow lint/manual review | partial |
| PH22-SEO-01 | Public routes have title, description, canonical, OG image, sitemap entry | unit/build | `yarn test src/lib/seo/routes.test.ts && yarn build` | no - Wave 0 |
| PH22-PERF-01 | Public pages meet Lighthouse SEO/performance budgets | CI smoke | `yarn build && yarn lhci autorun` after adding script | no - Wave 0 |
| PH22-SEC-01 | Public/anon Supabase access is intentional and privileged secrets are not browser-exposed | unit/manual advisor | `yarn test src/lib/supabase.test.ts` plus Supabase Security Advisor | partial |

### Sampling Rate

- **Per task commit:** `yarn test` for code changes; `yarn lint && yarn build` for CI/SEO build changes.
- **Per wave merge:** `yarn lint && yarn test && yarn build`.
- **Phase gate:** Full suite green, backup workflow dry-run/manual dispatch documented, Lighthouse CI passing on public routes, Supabase Security/Performance Advisor findings triaged.

### Wave 0 Gaps

- [ ] `src/lib/seo/routes.ts` and `src/lib/seo/routes.test.ts` - public route metadata source and coverage.
- [ ] `src/components/shared/Seo.tsx` and route render tests - Helmet tags.
- [ ] `scripts/generate-sitemap.mjs` and test/dry run - sitemap generation.
- [ ] `scripts/backup-supabase-storage.mjs` and manifest validation - Storage backup.
- [ ] `.github/workflows/supabase-backup.yml` - daily scheduled backup.
- [ ] `.lighthouserc.cjs` - Lighthouse CI budgets for `/`, `/gioi-thieu`, `/thanh-toan`, `/huong-dan`, `/tai-lieu`, `/danh-muc`.

## Sources

### Primary (HIGH confidence)

- Supabase Backup and Restore using CLI: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
  - Checked DB dump commands for roles/schema/data and restore concerns.
- Supabase logical backups with physical/PITR enabled: https://supabase.com/docs/guides/troubleshooting/download-logical-backups
  - Checked that CLI/pg_dump remains the route for downloadable logical backups.
- Supabase Performance and Security Advisors: https://supabase.com/docs/guides/database/database-advisors
  - Checked advisor purpose: missing indexes and improperly configured RLS.
- Supabase `index_advisor`: https://supabase.com/docs/guides/database/extensions/index_advisor
  - Checked index recommendation workflow.
- Google Search Central dynamic rendering guidance: https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering
  - Checked that dynamic rendering is a workaround; static/SSR/hydration is recommended.
- Vite static deployment docs: https://github.com/vitejs/vite/blob/main/docs/guide/static-deploy.md
  - Checked `dist`, `vite preview` caveat, and GitHub Pages base/workflow guidance.
- GitHub Actions secure use: https://docs.github.com/en/actions/reference/security/secure-use
  - Checked least-privilege `GITHUB_TOKEN` and secret audit guidance.
- Lighthouse CI getting started: https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/getting-started.md
  - Checked `lhci autorun` CI pattern.
- Project files read: `AGENTS.md`, `CLAUDE.md`, `.planning/STATE.md`, `.planning/ROADMAP.md`, `.planning/REQUIREMENTS.md`, `.planning/codebase/*.md`, `.github/workflows/ci.yml`, `package.json`, `vite.config.ts`, `vercel.json`, `src/App.tsx`, `src/lib/api/*`, public route pages.

### Secondary (MEDIUM confidence)

- Sentry JavaScript/React docs and npm registry version checks:
  - `@sentry/react` 10.55.0, `@sentry/vite-plugin` 5.3.0 verified via npm registry on 2026-05-29.
  - Sentry docs used for SDK/source map direction, but exact organization/project settings depend on deployment account.

### Tertiary (LOW confidence)

- Backup destination recommendation (R2/S3-compatible storage) is operationally standard but not chosen by repo configuration or user decision.

## Metadata

**Confidence breakdown:**

- Standard stack: HIGH - package versions verified from repo and npm registry; official docs checked for Supabase/GitHub/Vite/Google/LHCI.
- Architecture: HIGH - based on current repo structure and official docs.
- Backup strategy: MEDIUM-HIGH - official DB and Storage migration docs are clear; destination/retention is not defined.
- SEO strategy: MEDIUM-HIGH - Google guidance is clear; exact prerender implementation should be selected during planning after hosting target is confirmed.
- Security/performance scan: HIGH - repo API/migration inventory and Supabase advisor docs align.

**Research date:** 2026-05-29  
**Valid until:** 2026-06-28 for stable repo architecture; re-check package versions and Supabase/GitHub docs after 30 days.
