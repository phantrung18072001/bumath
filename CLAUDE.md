# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BuMath is a Vietnamese online math learning platform (LMS) for secondary-school students (grades 7–9, THCS). It is a single-page React application backed by Supabase, deployed on Vercel at `bumath.vn`.

Product focus:
- **Ưu tiên**: Toán lớp 7, 8, 9 (THCS) và **Ôn thi chuyên Toán** — đây là 2 mảng trọng điểm.
- Khi thiết kế tính năng mới hoặc viết nội dung mẫu, ưu tiên trải nghiệm cho học sinh THCS và học sinh ôn thi chuyên.

Key features (v3.0):
- Courses → chapters → lessons with video (YouTube unlisted behind a provider-abstract `VideoPlayer`)
- Package-based access control: video URLs masked via `lessons_view` + RLS unless the student owns a package
- Homework submission + teacher grading with notifications
- In-lesson realtime chat (Supabase Realtime)
- Mock exam system: timed attempts, server-side deadline, one submission per session
- Public study materials page (`/tai-lieu`) + admin upload
- Production hardening: CI, daily encrypted backup, Sentry, SEO prerender, API/bundle audits

Next milestone requirements (v2 redesign spec): `_MConverter.eu_Ban_Thao_Thiet_Ke_Web_Hoc_Toan.md` at repo root — school selection, two-installment tuition unlocking, 3-round mock exams with pass-rate formula, Abu cat mascot, orange/white theme.

## Commands

```bash
yarn dev                  # Dev server at http://localhost:8080
yarn build                # Production build (vite build)
yarn build:seo            # build + sitemap + prerender public routes (use for production)
yarn build:dev            # Dev-mode build (for debugging)
yarn preview              # Preview production build
yarn lint                 # ESLint
yarn test                 # Vitest once
yarn test:watch           # Vitest watch mode
yarn test src/path/to/file.test.ts   # Single test file
yarn ci:local             # lint + test + build (run before push)
yarn audit:api            # Static scan for risky Supabase query patterns
yarn audit:bundle:public  # Ensure no heavy vendor preloads on public pages
yarn lhci                 # Lighthouse CI budgets for public routes
```

**Package manager**: Yarn 4 (use `yarn`, not `npm`; do not update `package-lock.json` / `bun.lockb`).

**Node**: 20 (`.nvmrc`). Run `nvm use` first — Vitest fails to start on Node 18 (`styleText` export error).

## Architecture

### Frontend (Vite + React + TypeScript)
- **Routing** (`src/App.tsx`, lazy-loaded, Vietnamese URLs):
  - Public: `/`, `/dang-nhap`, `/dang-ky`, `/gioi-thieu`, `/thanh-toan`, `/huong-dan`, `/tai-lieu`, `/danh-muc`
  - Student: `/khoa-hoc`, `/khoa-hoc/:courseSlug`, `/de-thi`, `/de-thi/:sessionId`, `/ho-so`
  - Admin/teacher: `/quan-tri/{nguoi-dung,khoa-hoc,goi-hoc,bai-nop,tai-lieu,de-thi}`
- **Pages**: `src/pages/` (public at root, `admin/`, `student/`)
- **Components**: `src/components/{landing,auth,student,admin,shared,ui}`
  - `ui/` — shadcn/ui components (do not modify manually; use the shadcn CLI)
  - `shared/` — `AppErrorBoundary`, `RouteLoadingFallback`, `Seo`, `ScrollToTop`
- **Data access**: `src/lib/api/*.ts` — one module per domain (courses, lessons, exams, submissions, packages, lesson-chat, study-materials…). Pages/components never query Supabase directly.
- **Auth**: `src/contexts/AuthContext.tsx`; roles `student`, `teacher`, `admin`
- **SEO**: `src/lib/seo/public-routes.json` is the single source for metadata, sitemap and prerender
- **Monitoring**: `src/lib/monitoring/sentry.ts` (prod-only, env-gated, PII scrubber)

### Backend (Supabase)
- Postgres + RLS, Storage, Realtime, Auth. No custom server.
- Schema changes live in `supabase/migrations/` (dated, numbered SQL). Seeds/UAT SQL in `supabase/*.sql`.
- Sensitive operations go through `SECURITY DEFINER` RPCs (exam start/submit, chat delete, unread counts). Students must use RPCs, never direct table writes, for exam flows.

### Key libraries
- **UI**: shadcn/ui (Radix primitives) + Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Server state**: TanStack React Query
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Math**: KaTeX (lazy — never import globally on public pages)
- **Font**: "Be Vietnam Pro" (Vietnamese language support)

## Key Implementation Notes

### Security Considerations
- Video access is enforced server-side (`lessons_view` masks `video_url`; direct `lessons` reads are blocked by RLS). Never expose raw video URLs from the client.
- Only `VITE_*` env vars reach the browser. Service-role keys, DB URLs, backup and Sentry upload credentials are GitHub/Vercel secrets only — never `VITE_*` (regression test in `src/lib/supabase.test.ts`).
- Every new table needs RLS policies in the same migration.
- Bound admin list queries with `.range()` / `.limit()` (`yarn audit:api` checks this).

### UI Component Rule
**Always use shadcn/ui or Radix primitives before implementing custom components.** Check `src/components/ui/` and https://ui.shadcn.com/docs/components first. If a component is missing, install it with `yarn dlx shadcn@latest add <name>` before building from scratch.

### UI Design Rule
**Always invoke the `ui-ux-pro-max` skill before designing or significantly changing UI.**

Run the design system query before implementing any new page, component, or visual change:
```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<product_type> <keywords>" --design-system -p "BuMath"
```
Follow the pre-delivery checklist (no emoji icons, cursor-pointer on clickables, 4.5:1 contrast, smooth transitions 150–300ms, focus states, responsive at 375/768/1024/1440px).

### Viewport-filling layout rule (NO-SCROLL BUG — has occurred 6× times)

**Root cause**: Any `border`, `padding`, or `margin` on a wrapper that uses `min-h-[calc(100vh-Xpx)]` causes 1 px overflow → body scrollbar.

**Correct pattern** for `StudentLayout` (and any fixed-viewport shell):
```
root   → h-screen overflow-hidden flex flex-col
header → h-20 shrink-0          (fixed 80px)
main   → flex-1 min-h-0 overflow-y-auto   (fills remainder; scrolls inside, NOT at body)
```

**Rules**:
1. **Never** put `border-t`, `padding`, or `margin` on `<main>` / layout wrappers that wrap viewport-height content. Let the page component own its own borders.
2. **Never** use `min-h-screen` on the root of a full-screen layout — use `h-screen overflow-hidden` instead.
3. Pages that need full-viewport two-column layout (like `CourseDetailPage`) use `h-full` (since `main` is exactly `calc(100vh-80px)` via `flex-1`).
4. Pages that need normal scrolling (course list, profile…) work naturally because `main` has `overflow-y-auto`.

### Styling conventions
- Tailwind utility classes with CSS variables for theming (HSL format, defined in `src/index.css`)
- Dark mode via class strategy
- Path alias: `@/` maps to `src/`
- UI copy in Vietnamese; decimals with comma (62,8%), thousands with dot (2.000.000đ)

### TypeScript
- Strict mode is **disabled**; `noImplicitAny` is off
- ESLint `@typescript-eslint/no-unused-vars` is off

## Deployment

- Vercel-managed static hosting/CDN. Push to `releases` branch → `.github/workflows/deploy.yml` deploys production. `main` is protected (PR + CI check required).
- Vercel must run `yarn build:seo` (plain `vite build` skips prerender/sitemap).
- Do not add Nginx config, self-host deployment config, or Vite build-time precompressed assets (`.br`/`.gz`) unless the user explicitly starts a self-host deployment task.
- If the project moves away from Vercel, remind the user to set up SPA fallback routing, gzip/Brotli or build-time precompression, correct `Content-Encoding`/`Content-Type`/`Vary: Accept-Encoding` headers, long-lived cache headers for hashed assets, and safe no-cache behavior for `index.html`.
- Ops runbooks: `docs/operations/` (git workflow, backup/restore, monitoring, security audit, bundle audit).

## Testing Approach

- Vitest + React Testing Library; jsdom environment; globals enabled (no imports needed for `describe`, `it`, `expect`)
- Test files colocated: `src/**/*.{test,spec}.{ts,tsx}`; scripts tested in `scripts/*.test.ts`
- Setup: `src/test/setup.ts` (includes `matchMedia` polyfill required for component tests)
- Mock Supabase in unit tests; `react-helmet-async` must be mocked in jsdom
- Baseline (2026-12-15): 209 passing, 3 failing in 2 files — do not add new failures; fix rather than skip

## Development Rules

### General
- Planning lives in `.planning/` (GSD workflow: `ROADMAP.md`, `STATE.md`, `phases/`). Update it when finishing phase work.
- Update existing docs in `./docs` before refactoring; add new docs after implementing a feature (no duplicates).
- Use `context7` MCP tools for library/package docs.
- Work directly on `main` locally; no long-lived worktrees.

### Code Quality Guidelines
- Don't be too harsh on code linting and formatting
- Prioritize functionality and readability over strict style enforcement
- Follow existing style: two-space indent, double quotes, semicolons, functional components, PascalCase component files

### Pre-commit/Push Rules
- Run `yarn lint` before commit
- Run `yarn ci:local` (lint + test + build) before push (DO NOT ignore failed tests just to pass the build or GitHub Actions)
- Keep commits focused on the actual code changes
- **DO NOT** commit and push any confidential information (such as `.env*` files, API keys, Supabase service-role keys, database credentials, etc.) to the git repository!
- NEVER automatically add AI attribution signatures like:
  "🤖 Generated with [Claude Code]"
  "Co-Authored-By: Claude noreply@anthropic.com"
  Any AI tool attribution or signature
- Create clean, professional commit messages without AI references. Use conventional commit format (`feat`, `fix`, `docs`, `test`, `refactor`, `chore`, optional scope).
