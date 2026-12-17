# CLAUDE.md

Guidance for coding agents working in **BuMath-X (BuMath LMS v4.0)** — Vietnamese grade-10 math entrance exam prep (Chuyên Toán & Toán điều kiện), built with Vite, React, TypeScript, Tailwind CSS, shadcn/ui, and Supabase on Vercel (`bumath.vn`).

## Strict Harness & Token-Efficiency Protocol

0. **Never Guess — Ask First (CRITICAL):** Whenever any requirement is ambiguous, information is missing (URLs, copy, data, env/config, edge cases), or a system/UI/logic design decision needs locking down, STOP and ask the user to clarify/confirm before planning or coding. Never invent placeholders, silent defaults, or assumptions. Ask **one topic/decision at a time**, written clearly with full codebase context and concrete options; wait for the user to confirm before moving to the next item (never batch multiple questions in one turn).
1. **Progressive Spec Loading:** Start at `docs/specs/v2/INDEX.md` and read **only** the 1–2 files mapped to the active phase. Never read `docs/specs/archive/`, `docs/archive/`, or old `README-v3.md` unless explicitly requested.
2. **GSD Workflow Discipline (`.planning/config.json`):** For every roadmap phase, MUST execute the GSD skill sequence in order: `gsd-discuss-phase` → `gsd-plan-phase` → `gsd-execute-phase` → `gsd-verify-work`. Produce `.planning/phases/<phase>/` artifacts (`XX-CONTEXT.md`, `XX-NN-PLAN.md`, `XX-NN-SUMMARY.md`, `XX-VERIFICATION.md`, `XX-UAT.md`) and atomic per-plan commits; never freehand-implement a phase in one pass or mark it `Complete` before human UAT sign-off. Keep `research`, `plan_check`, `nyquist_validation`, and `ui_phase` `false` for clear-spec phases; keep `verifier: true`. Selectively enable `research: true` only for Phase 30 (QR exam room) and Phase 31 (SePay webhook + mandatory PO flow/design gate first).
3. **Low-Noise Verification:** Run `yarn test:fast src/path/to/file.test.ts` while iterating; run full `yarn ci:local` once before closing a phase or pushing.
4. **Diff-First Review:** Inspect `git diff --stat` first, then read only relevant changed hunks.
5. **Subagent & Session Hygiene:** Subagent summaries must stay concise (changed files, pass/fail, blockers — no raw log dumps). Target **1 Phase per conversation** (use `/compact` or a fresh chat at phase boundaries).
6. **Always-on Caveman (full):** Respond terse per caveman skill (default full). Drop filler/pleasantries/articles; preserve user's language (Vietnamese/English); keep code, symbols, commands, commits, and errors exact. Auto-Clarity for destructive ops, security warnings, or ambiguous steps. Disable only on "stop caveman" or "normal mode".
7. **Ponytail YAGNI Discipline:** Reuse existing helpers/components; write minimum code needed without unrequested abstractions or new deps; never skip validation, RLS, security, or a11y.
8. **Open-Source Research First:** For unfamiliar or complex features, research existing open-source projects on GitHub before implementing. Compare their approaches, architecture, licenses, and trade-offs. Choose the most suitable solution for the current project instead of reinventing the wheel.

## Commands

```bash
nvm use                              # Node 20+ required (.nvmrc); Vitest fails on Node 18
yarn dev                             # Dev server at http://localhost:8080
yarn test:fast src/path/file.test.ts # Targeted fast Vitest (--reporter=dot)
yarn test                            # Full Vitest suite once
yarn lint                            # ESLint
yarn ci:local                        # lint + test + build (run before phase close / push)
yarn build:seo                       # Production build + sitemap + prerender (Vercel)
yarn audit:api                       # Scan unbounded Supabase queries
yarn audit:bundle:public             # Ensure heavy vendors (KaTeX) stay off public pages
```

Use **Yarn 4** only (`yarn`, never `npm`, do not modify `package-lock.json` or `bun.lockb`).

## Architecture & Guardrails

- **English-Only Code Identifiers:** Only user-facing UI text (labels, copy, error messages, aria-labels) may be in Vietnamese. All variable/function/type/file names, CSS custom properties, Tailwind color tokens, component variant names, branch names, and commit messages MUST be in English.
- **Structure:** `src/pages/{admin,student}/`, `src/components/{landing,auth,student,admin,shared,ui}/`, `src/lib/api/*.ts` (all Supabase calls live here — never query Supabase directly from pages/components), `src/contexts/AuthContext.tsx` (`student` | `teacher` | `admin`), `src/lib/seo/public-routes.json`, `supabase/migrations/`.
- **Security & Privacy:** Never expose raw video URLs (`lessons_view` + RLS enforce server-side masking). Sensitive flows must use `SECURITY DEFINER` RPCs. Never expose non-`VITE_*` secrets to client code (`src/lib/supabase.test.ts`). Every new table requires RLS policies in the same migration. Bound admin list queries with `.range()` / `.limit()` (`yarn audit:api`).
- **UI & Design System (v4.0 — locked):**
  - Follow `docs/specs/v2/05-design-system.md` and existing v2 primitives in `src/components/ui/` (shadcn/Radix first; `yarn dlx shadcn@latest add <name>` if missing). **Do NOT run `ui-ux-pro-max` scripts** — v2 design system is already locked.
  - **Light mode only** (no `dark:` classes, no `prefers-color-scheme`), ink text on Cam Abu, `≥44px` tap targets, Vietnamese numbers (`62,8%`, `2.000.000đ`), lazy KaTeX (never globally imported on public pages).
  - Centralized brand config (**"BuMath-X"**) and Abu assets via `ABU_ART`.
- **Viewport NO-SCROLL Rule (fixed shells like StudentLayout):**
  - `root → h-screen overflow-hidden flex flex-col` | `header → shrink-0` | `main → flex-1 min-h-0 overflow-y-auto`
  - Never put `border*`, `padding`, or `margin` on viewport-filling `<main>`/layout wrappers (causes 1px body scrollbar).
- **TypeScript & Tests:** Strict mode & `noImplicitAny` are off; ESLint `no-unused-vars` is off. Tests use Vitest (`jsdom`, globals enabled, `src/test/setup.ts`); mock Supabase and `react-helmet-async`. Keep baseline green — fix rather than skip.
- **Deployment (Vercel):** Vercel runs `yarn build:seo`. Never add Nginx, self-host configs, or `.br`/`.gz` precompression unless the user explicitly starts a self-host deployment task (if moving off Vercel, remind about SPA fallback, compression, `Content-Encoding`/`Vary`, hashed asset caching, and `index.html` no-cache). Ops docs: `docs/operations/`.

## Pre-Commit & Git Rules

- Always work on a dedicated phase/feature branch (`gsd/phase-XX-english-slug`); never commit phase work directly to `main`.
- Branch names and commit messages MUST be in English.
- Run `yarn lint` before committing; run `yarn ci:local` before pushing.
- Never commit `.env*` or credentials.
- Conventional Commits (`feat`, `fix`, `docs`, `test`, `refactor`, `chore` + optional scope). **Never** add AI tool attribution/signatures.
