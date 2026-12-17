# Repository Guidelines

## Project Structure & Module Organization

This is a Vite, React, TypeScript, Tailwind CSS, and shadcn-ui application. Main source files live in `src/`; static assets live in `public/`. Route-level screens are in `src/pages`, grouped by audience (`admin`, `student`) where needed. Reusable UI primitives are in `src/components/ui`, while domain components are split across `src/components/admin`, `src/components/student`, `src/components/auth`, `src/components/landing`, and `src/components/shared`. API and utility code belongs in `src/lib`, with Supabase-facing modules under `src/lib/api`. Tests are colocated with implementation as `*.test.ts` or `*.test.tsx`, plus shared test setup in `src/test/setup.ts`.

## Build, Test, and Development Commands

Use the package manager already configured for the repo, preferably Yarn 4.

- `yarn install` installs dependencies.
- `yarn dev` starts the local Vite development server.
- `yarn build` creates a production build in `dist/`.
- `yarn build:dev` builds with Vite development mode.
- `yarn preview` serves the built app locally.
- `yarn lint` runs ESLint across the repository.
- `yarn test` runs Vitest once.
- `yarn test:watch` runs Vitest in watch mode.

Equivalent `npm run ...` commands generally work, but avoid mixing lockfile updates unless intentional.

## Coding Style & Naming Conventions

Write React components in TypeScript with `.tsx` files and use the `@/` alias for imports from `src` when it improves readability. **English-only code identifiers:** only user-facing UI text (labels, copy, error messages, aria-labels) may be in Vietnamese; all code identifiers — variable/function/type/file names, CSS custom properties, Tailwind color tokens, component variant names, branch names, and commit messages — MUST be in English. Follow existing formatting: two-space indentation, double quotes, semicolons, and functional React components. Keep component files in PascalCase (`AdminLayout.tsx`), hooks in camelCase starting with `use` (`use-mobile.tsx` exports `useMobile`), and library helpers in descriptive kebab or camel case (`slugify.ts`, `validators.ts`). Prefer Tailwind utility classes and existing shadcn/Radix primitives over custom widget implementations.

## Testing Guidelines

Vitest runs in `jsdom` with Testing Library matchers from `src/test/setup.ts`. Add tests next to the code they cover using `ComponentName.test.tsx` or `helper.test.ts`. Mock Supabase and browser APIs when behavior depends on external services. Run `yarn test` before submitting changes; run `yarn lint` for TypeScript and React Hooks rule coverage.

## Commit & Pull Request Guidelines

Recent history uses Conventional Commit-style messages such as `feat(chat): implement reply threading in UI`, `fix: replace solid bg-white...`, and `docs(20): research phase...`. Always work on a dedicated phase/feature branch (never commit phase work directly to `main`), and write all branch names and commit messages in English (`gsd/phase-XX-english-slug`). Use `feat`, `fix`, `docs`, `test`, `refactor`, or `chore`, with an optional scope. PRs should include a short behavior summary, test results, linked issue or planning reference when applicable, and screenshots for visible UI changes.

## Security & Configuration Tips

Copy `.env.example` to a local env file and provide `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as needed. Do not commit real secrets or local credentials.

## Deployment & Compression Context

Current deployment is Vercel-managed static hosting/CDN, not self-hosted Nginx/VPS. Do not add self-hosting config, Nginx config, or build-time precompressed assets (`.br`/`.gz`) unless the user explicitly starts a self-host deployment task.

If the user later moves away from Vercel to self-hosting, remind them to revisit:

- SPA fallback routing, e.g. Nginx `try_files $uri $uri/ /index.html`.
- Static asset compression strategy: either server/CDN gzip/Brotli or Vite build-time precompression with server support for `gzip_static`/`brotli_static`.
- Correct `Content-Encoding`, `Content-Type`, and `Vary: Accept-Encoding` headers for precompressed assets.
- Long-lived cache headers for hashed `dist/assets/*` files and safe no-cache behavior for `index.html`.
- Keeping original `.js`/`.css` files when generating `.br`/`.gz` fallbacks.

## Spec Loading & Harness Rules

- **Never guess — ask first (CRITICAL):** Whenever any requirement is unclear, information is missing (URLs, copy, data, env/config, edge cases), or a system/UI/logic design decision needs locking down, STOP and ask the user to clarify/confirm before planning or writing code. Never invent placeholders, silent defaults, or assumptions. Ask **one topic/decision at a time**, written clearly with full codebase context and concrete options; wait for the user to confirm before moving to the next item (never batch multiple questions in one turn).
- **Mandatory GSD phase workflow:** For any roadmap phase ("triển khai phase X", "start phase X"), MUST follow the GSD skills in order — `gsd-discuss-phase` → `gsd-plan-phase` → `gsd-execute-phase` (atomic plan commits + `XX-NN-PLAN.md` / `XX-NN-SUMMARY.md`) → `gsd-verify-work` (`XX-VERIFICATION.md` + `XX-UAT.md`). Never freehand-implement a phase in one pass, and never mark a phase `Complete` in `STATE.md`/`ROADMAP.md`/`REQUIREMENTS.md` before human UAT passes.
- **Progressive spec loading:** Start at `docs/specs/v2/INDEX.md` and read only the 1–2 files mapped to the active phase. Do not read `docs/specs/archive/` or `docs/archive/` unless explicitly requested.
- **Fast local testing:** Use `yarn test:fast src/path/to/file.test.ts` (`--reporter=dot`) while iterating; run `yarn ci:local` once when closing a phase or before pushing.
- **Phase 31 payment gate:** Before planning/executing Phase 31 (Tuition & SePay webhook), prompt the PO to review and lock down detailed payment flow & UI design (`PAY-01..03`).
- **Session & diff hygiene:** Review via `git diff --stat` before reading hunks; keep 1 phase per conversation (`/compact` or new chat at phase transitions).
- **Always-on Caveman (full):** Respond terse per caveman skill (default full). Drop filler/pleasantries/articles; preserve user's language (Vietnamese/English); keep code, symbols, commands, commits, and errors exact. Auto-Clarity for destructive ops, security warnings, or ambiguous steps. Disable only on "stop caveman" or "normal mode".
- **Ponytail YAGNI discipline:** Reuse existing helpers/components; write minimum code needed without unrequested abstractions or new deps; never skip validation, RLS, security, or a11y.
- **Open-source research first:** For unfamiliar or complex features, research existing open-source projects on GitHub before implementing. Compare their approaches, architecture, licenses, and trade-offs. Choose the most suitable solution for the current project instead of reinventing the wheel.
