# Bundle Loading and Async UI Audit

## Status

Complete. (Phase 22 add-on, committed after 22-06.)

## Heavy Library Audit

| Library | Current loading path | Decision | Result |
|---|---|---|---|
| heic2any | Dynamic import in `src/lib/api/submissions.ts` during HEIC conversion | Keep dynamic | Not preloaded on public initial HTML |
| KaTeX | Exam/math routes only (`MockExamAttemptPage`, `ExamSessionDetailPage`) | Removed global CSS import from `src/index.css` | Not preloaded on public initial HTML |
| @dnd-kit | Admin/course editing surfaces (`ExamSessionDetailPage`, `CourseDetailPage`, `LessonSidebar`) | Keep route-scoped | Not preloaded on public initial HTML |
| Sentry | Dynamic production monitoring/error capture | Decoupled from app shell via `captureBoundaryError` dynamic import | Not preloaded on public initial HTML |
| Framer Motion | Landing/public animation (`HeroSection`, `ClassGrid`, etc.) | Keep intentionally — visual dependency accepted | Accepted; not in forbidden list |

**Note on Rolldown behavior:** `codeSplitting.groups` in Rolldown promotes matched vendor chunks into the initial bundle's dependency graph even when all consumers are lazy routes. A `modulePreload.resolveDependencies` filter in `vite.config.ts` prevents `vendor-katex` and `vendor-dnd` from being emitted as `<link rel="modulepreload">` in `dist/index.html`.

## Error Boundaries

- App-level boundary (`AppErrorBoundary`) remains in place with Vietnamese fallback copy and full-screen layout.
- Route-level boundaries (`RouteErrorBoundary`) added for 4 high-impact routes in `src/App.tsx` via `BoundedRoute` component (keyed on `location.pathname` to reset on navigation).
- `ErrorFallback` has branched styling: `route` variant = compact rose card; `app` variant = full-screen.
- Sentry capture is guarded (`import.meta.env.PROD && VITE_SENTRY_DSN`) and uses dynamic import — no static `@sentry/react` in the app shell.

## Loading States

- Lazy route transitions show `RouteLoadingFallback` (Loader2 spinner, `role="status"`, `aria-label="Đang tải nội dung"`).
- **ConsultationForm**: submit button shows Loader2 spinner and "Đang gửi..." while pending.
- **MockExamAttemptPage**: initial skeleton covers all three loading states (`isAttemptLoading || isSessionLoading || isQuestionsLoading`); autosave shows "Đang lưu nháp..." indicator; submit button shows spinner and "Đang nộp...".
- **ExamSessionDetailPage**: per-question upload/delete pending state (`uploadingQuestionId`, `deletingQuestionId`); upload input disabled during upload; "Đang upload ảnh..." status copy; delete button shows "Đang xóa..."; save-all button shows Loader2 and "Đang lưu..." when saving.

## Verification

| Command | Result | Notes |
|---|---|---|
| `yarn build` | PASS | Production build completed after all bundle boundary changes. |
| `yarn audit:bundle:public` | PASS | `Public bundle audit passed: no forbidden heavy vendor preloads found.` |
| Targeted tests (audit, AppErrorBoundary, RouteLoadingFallback, sentry) | PASS | 4 files, 24 tests. |
| `yarn test` (full suite) | 193 passed, 19 pre-existing failures | Failing files: `admin/CoursesPage.test.tsx` (9), `admin/UsersPage.test.tsx` (6), `admin/ExamSessionsPage.test.tsx` (1), `student/MockExamsPage.test.tsx` (1), `student/CataloguePage.test.tsx` (1), `student/CoursesPage.test.tsx` (1). All failures pre-exist and are unrelated to this audit. |
| `yarn lint` | 20 errors, 71 warnings (pre-existing) | 1 error in `AuthContext.test.tsx` (`prefer-const`), rest in shadcn/ui generated files or pre-existing warnings. None introduced by this audit. |

## Commits

| Commit | Description |
|---|---|
| `f5647bb` | fix: add lazy route fallback and route boundaries |
| `7b8fb1d` | fix: restore route fallback styling and reset boundary on navigation |
| `5b024f4` | fix: keep katex styles out of global css |
| `37e650d` | fix: add loading feedback for async actions |
