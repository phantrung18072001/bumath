# Bundle Boundary and Async Loading Audit Design

## Status

Approved design for implementation planning.

## Goal

Audit and fix two production-quality concerns in the BuMath Vite React app:

1. Heavy libraries must not be loaded on landing/public paths unless those paths actually need them.
2. Every async UI path that calls an API, performs an upload/download, runs a mutation, or waits for a lazy route must show a clear loading state.

This is an audit-first, targeted-fix effort. The implementation should change only places with evidence of a bundle boundary or loading-state gap.

## Current Context

The app already uses Vite/Rolldown code-splitting groups in `vite.config.ts` for heavy packages:

- `vendor-katex`
- `vendor-heic`
- `vendor-motion`
- `vendor-dnd`
- `vendor-sentry`
- `vendor-radix`
- `vendor-query`
- `vendor-react`
- shared `vendor`

`src/App.tsx` already lazy-loads most route pages with `React.lazy`. A current concern is that `Suspense fallback={null}` can leave a blank transition while lazy routes load.

Observed risk points from initial source inspection:

- `heic2any` is dynamically imported in `src/lib/api/submissions.ts`, which is the desired pattern.
- KaTeX is route-specific for exam/math rendering, but `src/index.css` imports `katex/dist/katex.min.css` globally.
- `@dnd-kit` appears in admin/course editing surfaces and lesson sidebar code.
- Sentry is imported statically by `src/components/shared/AppErrorBoundary.tsx`; build output should be checked to ensure `vendor-sentry` is not loaded on public paths unnecessarily.
- Framer Motion is used heavily on landing/public pages. It is intentionally visual and should be audited but not removed unless a later explicit design decision says to do so.

## Approach

Use Approach 2: audit first, then targeted fixes.

Do not start by refactoring all imports or all loading states. First collect evidence from source and build artifacts, then fix confirmed gaps.

## Bundle Boundary Design

### Source Import Audit

Audit all static and dynamic imports for these libraries:

- `heic2any`
- `katex`
- `react-katex`
- `rehype-katex`
- `@dnd-kit/*`
- `@sentry/react`
- `framer-motion`

Rules:

- `heic2any` must remain dynamic and action-scoped to HEIC upload/conversion.
- KaTeX JS/CSS must not be globally loaded on landing/public paths unless there is a confirmed need for math rendering there.
- `@dnd-kit` must stay out of landing/public page initial load.
- Sentry runtime code should not be eagerly loaded on public paths unless required for the error-boundary strategy. If the build proves `vendor-sentry` is preloaded from `dist/index.html`, redesign the boundary to avoid eager Sentry loading while preserving error capture where possible.
- Framer Motion may remain on landing/public pages because it is part of the current visual experience. Record its impact, but do not remove it in this task.

### Build Artifact Audit

Run a fresh production build and inspect generated HTML and assets:

- `yarn build`
- inspect `dist/index.html`
- inspect largest `dist/assets/*.js` and gzip sizes where useful

The public initial HTML should not preload these chunks:

- `vendor-heic`
- `vendor-katex`
- `vendor-dnd`
- `vendor-sentry`

If a heavy chunk exists but is not preloaded and only loads through route/action-level dynamic import, that is acceptable.

### Expected Output

Produce an implementation summary table:

| Library | Current loading path | Decision | Fix |
|---|---|---|---|
| heic2any | dynamic upload path | keep | none unless regression found |
| KaTeX | exam/math route, possible global CSS | audit/fix | remove global CSS if safe |
| @dnd-kit | admin/course editing path | audit | fix only if public preload found |
| Sentry | app boundary/monitoring | audit/fix | avoid eager preload if found |
| Framer Motion | landing/public animation | keep for now | no removal in this task |

## Async UI Loading Audit Design

Audit all async UI, not just page-level queries.

### Query Loading

Every `useQuery` or `useInfiniteQuery` that controls visible page content must have a clear loading state:

- table/list pages: skeleton table rows or card skeletons
- detail pages: skeleton content blocks
- small status widgets: spinner or compact skeleton
- query states should not silently render empty content while loading

### Mutation Loading

Every `useMutation` that submits, uploads, deletes, publishes, saves, or reorders must:

- disable the relevant button/control while pending
- show spinner or pending text
- avoid duplicate submit/delete/upload actions
- preserve existing toast/error behavior

### Manual Async Handlers

Manual async flows must have local loading state when user-visible:

- login/register/form submit
- consultation form submit
- signed URL download/open actions
- file upload/conversion
- manual Supabase calls in handlers

For per-item actions, prefer per-item state such as `downloadingId` instead of one global loading flag when the UI shows multiple rows/cards.

### Lazy Route Loading

Replace `Suspense fallback={null}` with a light, shell-safe loading fallback.

The fallback should:

- be visually restrained
- use an accessible label or visible Vietnamese loading copy
- avoid layout shifts where possible
- not import heavy dependencies

## Verification Design

### Bundle Verification

Run:

```bash
yarn build
```

Then verify:

- `dist/index.html` does not preload `vendor-heic`
- `dist/index.html` does not preload `vendor-katex`
- `dist/index.html` does not preload `vendor-dnd`
- `dist/index.html` does not preload `vendor-sentry`
- if KaTeX CSS is moved out of `src/index.css`, landing/public base CSS still renders correctly

### Loading Verification

For every file changed:

- run targeted tests if existing tests cover the page/component
- add or update tests when the loading state is important and practical to test
- source-audit the changed async paths for `isLoading`, `isPending`, local loading state, or skeleton/loader rendering

### Full Verification

Run:

```bash
yarn test
yarn build
```

Run `yarn lint` if feasible. If lint reports pre-existing unrelated failures, document exact affected paths instead of fixing unrelated files.

## Scope Boundaries

In scope:

- source/build audit for heavy package loading boundaries
- targeted import/code-splitting fixes proven by the audit
- loading/skeleton/spinner states for async UI gaps
- lightweight tests or checks for changed behavior
- implementation summary of audit findings

Out of scope:

- adding build-time gzip/Brotli precompressed assets
- adding self-host/Nginx config
- removing Framer Motion from landing pages
- changing Supabase RLS or API behavior
- large route/layout refactors
- broad visual redesign
- lowering Lighthouse thresholds or changing deployment strategy

## Success Criteria

The work is complete when:

- heavy libraries in the audit list are either not loaded on landing/public initial paths or have a documented intentional reason
- confirmed unwanted preloads are removed
- all user-visible async API/action paths touched by the audit have loading feedback
- `Suspense fallback={null}` is replaced by an accessible lightweight fallback
- targeted tests/checks pass
- `yarn build` passes
- final summary lists audit findings, fixes made, and any pre-existing verification failures

