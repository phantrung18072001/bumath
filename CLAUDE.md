# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev          # Start dev server at http://localhost:8080
yarn build        # Production build
yarn build:dev    # Dev-mode build (for debugging)
yarn lint         # Run ESLint
yarn test         # Run all tests once
yarn test:watch   # Run tests in watch mode
yarn preview      # Preview production build
```

**Package manager**: Yarn 4.11.0 (use `yarn`, not `npm`).

## Architecture

Single-page React application for a Vietnamese math education platform (grades 7–9).

## Product Focus

- **Ưu tiên**: Toán lớp 7, 8, 9 (THCS) và **Ôn thi chuyên Toán** — đây là 2 mảng trọng điểm.
- Khi thiết kế tính năng mới hoặc viết nội dung mẫu, ưu tiên trải nghiệm cho học sinh THCS và học sinh ôn thi chuyên.

### Routing (`src/App.tsx`)
- `/` → `pages/Index.tsx` (landing page)
- `*` → `pages/NotFound.tsx`
- Providers: `QueryClientProvider`, `TooltipProvider`, `Toaster` (both shadcn and Sonner)

### Component structure
- `src/components/landing/` — Marketing landing page sections: `Header`, `HeroSection`, `ClassGrid`, `IntensiveSection`, `TestimonialsSection`, `ConsultationForm`, `Footer`
- `src/components/ui/` — shadcn/ui components (do not modify these manually; use the shadcn CLI to add/update)

### UI Component Rule
**Always use shadcn/ui or Radix primitives before implementing custom components.** Check `src/components/ui/` and https://ui.shadcn.com/docs/components first. If a component is missing, install it with `yarn dlx shadcn@latest add <name>` before building from scratch.

### UI Design Rule
**Always invoke the `ui-ux-pro-max` skill before designing or significantly changing UI.**

Run the design system query before implementing any new page, component, or visual change:
```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<product_type> <keywords>" --design-system -p "BuMath"
```
Follow the pre-delivery checklist (no emoji icons, cursor-pointer on clickables, 4.5:1 contrast, smooth transitions 150–300ms, focus states, responsive at 375/768/1024/1440px).
- `src/hooks/` — Custom hooks (`use-toast`, `use-mobile`)
- `src/lib/utils.ts` — `cn()` utility (clsx + tailwind-merge)

### Key libraries
- **UI**: shadcn/ui (Radix primitives) + Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Server state**: TanStack React Query
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Font**: "Be Vietnam Pro" (Vietnamese language support)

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
3. Pages that need full-viewport two-column layout (like `CourseDetailPage`) still use `h-[calc(100vh-80px)]` or equivalently `h-full` (since `main` is now exactly `calc(100vh-80px)` via `flex-1`).
4. Pages that need normal scrolling (course list, profile…) work naturally because `main` has `overflow-y-auto`.

### Styling conventions
- Tailwind utility classes with CSS variables for theming (HSL format, defined in `src/index.css`)
- Dark mode via class strategy
- Path alias: `@/` maps to `src/`

### Deployment and compression context
- Current deployment is Vercel-managed static hosting/CDN, not self-hosted Nginx/VPS.
- Do not add Nginx config, self-host deployment config, or Vite build-time precompressed assets (`.br`/`.gz`) unless the user explicitly starts a self-host deployment task.
- If the project moves away from Vercel, remind the user to set up SPA fallback routing, gzip/Brotli or build-time precompression, correct `Content-Encoding`/`Content-Type`/`Vary: Accept-Encoding` headers, long-lived cache headers for hashed assets, and safe no-cache behavior for `index.html`.

### Testing
- Vitest + React Testing Library; jsdom environment; globals enabled (no imports needed for `describe`, `it`, `expect`)
- Test files: `src/**/*.{test,spec}.{ts,tsx}`
- Setup: `src/test/setup.ts` (includes `matchMedia` polyfill required for component tests)
- Run a single test file: `yarn test src/path/to/file.test.ts`

### TypeScript
- Strict mode is **disabled**; `noImplicitAny` is off
- ESLint `@typescript-eslint/no-unused-vars` is off
