# Phase 23: Theme bản 2 và mèo Abu - Research

**Researched:** 2026-12-16
**Domain:** Tailwind 3.4 + shadcn CSS-variable theming, Google Fonts, inline SVG mascot, Vitest contrast tests, Vite DEV-only route
**Confidence:** HIGH (codebase facts verified by grep/read; contrast numbers computed locally)

<user_constraints>
## User Constraints (from 23-UI-SPEC.md; no CONTEXT.md exists, UI-SPEC is the approved contract and treated as locked)

### Locked Decisions
- Global shadcn token overwrite in `src/index.css` (single token source); `components.json` unchanged.
- Light only: remove `.dark` block, `darkMode: ["class"]`; leftover `dark:` classes are inert, do not rewrite screens.
- Dev-only `/__ui` showcase, `import.meta.env.DEV` gated, lazy, must not reach prod bundle / SEO / sitemap / prerender.
- Abu = placeholder inline SVG, 5 expressions, swappable through one `ABU_ART` map; `abuForRatio` thresholds <50/50/65/80.
- Fonts via Google Fonts: Be Vietnam Pro 400/500/600/700 + Baloo 2 700/800 (drop Baloo 400, BVP 800/900); Patrick Hand lazy via `useHandwritingFont()` hook, NOT in index.html.
- Add `xs: 480px`, `tab: 720px` under `theme.extend.screens`; sm/md/lg untouched.
- Legacy classes `.bm-glass-card`, `.bm-clay-card`, `.bm-clay-card-student`, `.bm-chalk-bg`, `.bm-float-symbol*`, `.bm-btn-cta`, `.bm-progress-teal` keep names, re-pointed to v2, marked DEPRECATED (remove in Phase 30).
- Old `--bm-primary/secondary/cta/bg/text/card/border/muted` become aliases of v2 tokens; `.app-student, .app-admin` hardcoded #402FF9 override block deleted.
- Only allowed manual edits to `src/components/ui/*`: cva variant edits on button, badge, card, input, progress, dialog, alert-dialog, sonner.
- 17 components of spec §7.5, Abu component, a11y §7.7 (contrast test, 3px ink focus ring, reduced motion).
- Typography scale of 9 roles must NOT be trimmed; letter-spacing -0.01em on headings removed.

### Claude's Discretion
- File/module layout inside `src/components/shared/` and `src/pages/dev/`, test file structure, how to implement the contrast table, how to implement the "no UiShowcasePage in dist" assertion, forced-state CSS technique.

### Deferred Ideas (OUT OF SCOPE)
- Any screen redesign (phases 24-30), removal of deprecated legacy classes (THEME-07, Phase 30), real Abu art, self-hosted fonts, Tailwind `indigo-*` utility cleanup on existing screens, EXAM/PAY/GOAL-03 items.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| THEME-01 | Token màu bản 2 | Token map in UI-SPEC; `index.css` `:root` rewrite; `tailwind.config.ts` `colors.bm`; contrast test (below) |
| THEME-02 | Font Baloo 2 / Be Vietnam Pro / Times / Patrick Hand + thang cỡ | index.html URL change; `useHandwritingFont`; fontFamily keys; type utilities |
| THEME-03 | Spacing, radius 22/18/12, viền mực + bóng cứng, grid-paper | `theme.extend` borderRadius/boxShadow/spacing + `addUtilities` |
| THEME-04 | 17 component | cva edits + new `shared/Bm*` + `/__ui` |
| THEME-05 | Abu 5 biểu cảm, swappable | `shared/Abu.tsx`, `abu/index.ts` ABU_ART map |
| THEME-06 | A11y: contrast, focus, reduced motion | Vitest contrast test, base-layer focus rule, global reduced-motion rule |
</phase_requirements>

## Summary

The codebase is a small, tractable theming surface. Token usage is concentrated: `--bm-*` variables and the legacy classes are consumed by only `src/index.css` plus `Login.tsx`, `Register.tsx` (glass/clay cards, `bm-float-symbol-light`, `bm-btn-cta`) and `CoursesPage.tsx` (`bm-btn-cta`); three student test files only mention `bm-clay-card-student` inside `it.todo` titles, so no existing test asserts a color or class. Nothing in `src` references `#402FF9` except `index.css`. Overwriting the shadcn HSL variables flips every `bg-primary`, `text-primary-foreground`, `ring`, `bg-accent` consumer at once, which is the intended global effect.

Two non-obvious findings drive the plan. (1) **There is no `ThemeProvider` anywhere** (`next-themes` is in package.json and only imported by `src/components/ui/sonner.tsx`). Without a provider `useTheme()` returns `theme: undefined`, the code defaults to `"system"`, and Sonner then follows `prefers-color-scheme: dark`. That is the one place where an OS dark setting WOULD change the UI today, and it violates success criterion 1. Fix: `theme="light"` hardcoded in `sonner.tsx`, drop the `next-themes` import (and the dependency via `yarn remove next-themes`). (2) `index.css` has a **duplicate `@layer base` structure**: `:root` vars live in the first `@layer base`, `.dark` in the same block, then the `.app-*` override block is OUTSIDE any layer (so it beats layered `:root`). Deleting that block is mandatory, not cosmetic, otherwise old indigo `--primary` survives inside the app shells.

Existing `dark:` usage is tiny: `IntensiveSection.tsx` (4 lines), `alert.tsx` (1), and `chart.tsx` (`THEMES = {light:"", dark:".dark"}` generating a `.dark` selector, inert). With `darkMode` removed from Tailwind config, `dark:` variants are no longer generated at all (Tailwind 3 without `darkMode` key defaults to `media`!). **Pitfall:** deleting `darkMode: ["class"]` makes Tailwind 3.4 fall back to the default `media` strategy, so `dark:` classes would then respond to the OS setting. Set `darkMode: "class"` is wrong too (spec says remove) - the safe approach is to keep a strategy that can never match, e.g. `darkMode: ["selector", ".__never-dark"]` (or strip the 5 `dark:` usages). Recommendation: strip the 5 `dark:` classes in IntensiveSection/alert (one-line edits, no screen redesign) AND set `darkMode: ["class", ".bm-no-dark"]`-style non-matching selector so any future `dark:` is inert. Verify with a built-CSS test.

**Primary recommendation:** Do it in 4 waves: (0) test scaffolding + contrast/Abu tests, (1) tokens/config/index.css/index.html/sonner, (2) cva edits + shared Bm* components + Abu, (3) `/__ui` page + App.tsx gating + dist audit + final `yarn ci:local`, `audit:bundle:public`, `lhci`.

## Standard Stack

### Core (all already installed; nothing new required)
| Library | Version (package.json) | Purpose | Notes |
|---------|-----------------------|---------|-------|
| tailwindcss | ^3.4.17 | tokens via `theme.extend` + `addUtilities` plugin | v3 config-file style (not v4) |
| tailwindcss-animate | ^1.0.7 | existing | keep |
| class-variance-authority | existing (used by shadcn ui) | variants | edit button/badge/card/... cva |
| @radix-ui/* via shadcn | existing | dialog, alert-dialog, progress, toggle, avatar | Radix focus trap/Esc/return focus built in |
| sonner | ^1.7.4 | toast | restyle through `toastOptions.classNames` |
| lucide-react | existing | icons | no emoji |
| vitest ^3.2.4 + RTL + jsdom | existing | tests | |
| vite ^8 | existing | `import.meta.env.DEV` dead-code-elim | |

### Remove
| Library | Why |
|---------|-----|
| next-themes ^0.3.0 | only used in sonner.tsx, no provider mounted; delete import (`yarn remove next-themes`, optional but recommended; do not touch package-lock/bun.lockb) |

### Don't add
No color-contrast library: implement WCAG luminance in ~15 lines (see Code Examples). No `@axe-core`/`jest-axe` needed (optional, not installed; skip).

**Installation:** none. (`yarn remove next-themes` is the only package change.)

## Architecture Patterns

### Recommended structure
```
src/
├── index.css                       # tokens (:root), legacy classes re-pointed, focus + reduced-motion base rules
├── lib/theme/
│   ├── tokens.ts                   # BM_TOKENS hex map + CONTRAST_PAIRS table (consumed by test and by /__ui swatches)
│   ├── tokens.contrast.test.ts
│   └── contrast.ts                 # luminance/ratio helpers
├── hooks/useHandwritingFont.ts     # injects Patrick Hand <link> once (idempotent)
├── components/shared/
│   ├── Abu.tsx, Abu.test.tsx, abu/{AbuBase,AbuWelcome,...,index.ts}, abu/abuForRatio.ts (+ test)
│   └── Bm{Tile,SearchInput,LessonRow,VideoFrame,QaItem,ExamRoundCard,ExamClock,QuestionCell,ScoreSlip,DayBar,EmptyState}.tsx
└── pages/dev/UiShowcasePage.tsx
```
Single source of truth for hex: `tokens.ts` mirrors `index.css`; add a test asserting every `--bm-*` hex in `index.css` equals the `tokens.ts` value (parse the CSS file with `fs.readFileSync`) so the contrast test cannot drift from the real CSS.

### Pattern 1: shadcn HSL vars + raw-hex `--bm-*` side by side
Tailwind shadcn colors use `hsl(var(--primary))`, so shadcn names stay as HSL triplets (UI-SPEC table). New `bm` colors use raw hex: `bm: { cam: "var(--bm-cam)", ... }`. Caveat: Tailwind opacity modifiers (`bg-bm-cam/50`) do NOT work with plain `var(--hex)`. Either define `bm` colors as `rgb(var(--bm-cam-rgb) / <alpha-value>)` or accept no-alpha. Recommendation: no-alpha (spec uses solid colors only), document it.

### Pattern 2: DEV-only lazy route (verified against Vite semantics)
```tsx
// src/App.tsx
const UiShowcasePage = import.meta.env.DEV ? lazy(() => import("./pages/dev/UiShowcasePage")) : null;
...
{UiShowcasePage && <Route path="/__ui" element={<UiShowcasePage />} />}
```
`import.meta.env.DEV` is statically replaced by `false` in `vite build`, so the dynamic import and the chunk are dropped. Put the route ABOVE the `*` catch-all. The existing `<Suspense>` already wraps `<Routes>`. Do NOT use `import.meta.env.MODE !== "production"` variants; `yarn build:dev` (`--mode development`) sets DEV=false anyway for build (DEV is true only in serve), fine. The `/__ui` route lives outside `ProtectedRoute` (dev-only, no auth, no Supabase needed: showcase components must not import API modules).
`RouteSeo` in App.tsx calls `getSeoRoute`; check it tolerates unknown paths (it does for `*` NotFound; confirm during implementation so `/__ui` in dev does not throw).

### Pattern 3: Forced states for the showcase
Use `data-force="hover|active|focus"` attributes plus CSS selectors mirroring `:hover/:active/:focus-visible` (`.bm-press:is(:hover,[data-force=hover])`). Keeps showcase deterministic and testable in jsdom (RTL can assert `data-force` presence; real pseudo-classes cannot be asserted in jsdom).

### Pattern 4: Hard-shadow button press
```css
.bm-press { box-shadow: var(--bm-shadow-s); transition: transform var(--bm-dur) ease-out, box-shadow var(--bm-dur) ease-out; }
.bm-press:hover:not(:disabled) { transform: translateY(-1px); }
.bm-press:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 0 0 var(--bm-muc); }
@media (prefers-reduced-motion: reduce) { .bm-press, .bm-press:hover, .bm-press:active { transform: none; } }
```
Reduced motion must drop the translate (success criterion 5: "hiệu ứng nhấc/lún tắt") but may keep the shadow change; the global `transition-duration:.01ms` rule alone still lets the transform APPLY instantly, so you also need the explicit `transform: none`.

### Anti-patterns
- Editing `src/components/ui/*` beyond cva variants (CLAUDE.md rule).
- `min-h-screen`/border/padding on layout wrappers in `/__ui` (viewport rule): shell `h-screen overflow-hidden flex flex-col`, content `flex-1 min-h-0 overflow-y-auto`.
- Putting Patrick Hand in index.html (LHCI budget).
- Importing KaTeX anywhere in showcase/Abu/shared (public pages must not preload `vendor-katex`).
- White text on `bg-primary`: after overwrite `--primary-foreground` is ink, so components with hardcoded `text-white` on `bg-primary` will fail contrast (white on #FF7A1A = 2.61:1). Grep `text-white` next to `bg-primary` during Wave 1 and fix only those that are component-level (not screens).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Modal focus trap, Esc, return-focus | custom | existing Radix `dialog.tsx` / `alert-dialog.tsx` | locked time-out dialog = `alert-dialog` + `onEscapeKeyDown={e=>e.preventDefault()}`, no X, no outside click (`onPointerDownOutside` preventDefault) |
| Toasts | custom | `sonner` (restyled `toastOptions.classNames`) | slide-up built in; reduced motion via global CSS |
| Progress/ratio bar semantics | div soup | `progress.tsx` extended + `role="meter"` aria-valuenow/min/max | |
| Toggle/pressed state | custom | `toggle.tsx` / `aria-pressed` on button | |
| Avatar | custom | `avatar.tsx` | |
| Contrast math | npm package | 15-line WCAG function in `src/lib/theme/contrast.ts` | trivial, deterministic |
| Font loading | `@fontsource` self-host | Google Fonts link (owner decision) | |
| Mascot art pipeline | raster images | inline SVG components behind `ABU_ART` | no extra request on public pages |

## Common Pitfalls

### Pitfall 1: Tailwind `darkMode` removal enables `media` dark variants
**What goes wrong:** Removing the key makes `dark:` classes follow OS dark mode.
**Avoid:** keep a non-matching strategy (`darkMode: ["selector", ".bm-never"]`) and strip the 5 `dark:` classes; add a test/grep that `dist` CSS has no `prefers-color-scheme: dark`.
**Detect:** `grep -c "prefers-color-scheme" dist/assets/*.css` = 0 (also covers Sonner `theme="system"`).

### Pitfall 2: Sonner follows OS dark (no ThemeProvider)
`sonner.tsx` uses `next-themes` default `"system"`. Hardcode `theme="light"`. Sonner itself injects `@media (prefers-color-scheme: dark)` styles only when theme is `system`; with `light` it does not.

### Pitfall 3: `.app-student/.app-admin` override is outside `@layer`
Unlayered CSS beats `@layer base`. Delete the block entirely (UI-SPEC says so); also delete the `.app-* .bm-btn-cta` rule. Check `src` for `className="app-student"` still existing (harmless after deletion).

### Pitfall 4: Primary foreground flip regressions
All `Button` default variants become ink-on-orange. Check shadcn files using `text-primary-foreground` (button, badge default, toggle, etc.) and any screen using `bg-primary text-white`. Cam Abu with white = 2.61:1 FAIL. Contrast test should include a negative assertion documenting this (white/cam must NOT be in the allowed pair table).

### Pitfall 5: Tight pair "cam đậm on xám ấm" = 4.49:1 (FAILS 4.5)
Computed locally: #C2410C on #F3EEE8 = 4.49. Cam đậm on cam nhạt = 4.67 (pass, tight), on nền #FFF7EE = 4.88, on white = 5.18. The contrast table must NOT include cam đậm text on xám ấm (neutral badge/progress track/sidebar tint); use mực or mực nhạt (5.63) there. Flag this to the planner as a rule: "Link/orange text never sits on `--bm-xam`".

### Pitfall 6: `.bm-clay-card` semantic change affects Login/Register
They render `bm-clay-card max-w-[520px]` with the old 32px padding; re-pointing to the emphasis card (24px padding, 2px ink border + hard shadow) changes their look. Acceptable per UI-SPEC (screens redesigned in Phase 25), but Login.test.tsx/Register must stay green: they do not assert classes (verified: no `toHaveClass`/class assertions on these in tests).

### Pitfall 7: `h1-h6 letter-spacing` and heading font
Global heading rule stays Baloo 2; with Baloo 400 dropped from the URL, any `font-normal`/`font-medium` heading falls back to 700 (synthetic mapping to nearest loaded weight). Expected; no action.

### Pitfall 8: Font weight/URL syntax
Google CSS2 requires sorted weights: `family=Baloo+2:wght@700;800&family=Be+Vietnam+Pro:wght@400;500;600;700`. Keep both occurrences in `index.html` (the `<link rel=preload as=style onload>` and the `<noscript>` one) identical, and update BOTH. Verify the prerender script (`scripts/prerender-public-routes.mjs`) does not hardcode the font URL (check; it copies `dist/index.html`).

### Pitfall 9: Patrick Hand hook must be idempotent and SSR/jsdom safe
Check `document.querySelector('link[data-bm-font="patrick-hand"]')` before inserting; in tests assert exactly one link after two mounts.

### Pitfall 10: Hard-shadow + `overflow-hidden` clipping
`0 6px 0` shadows get clipped by parents with `overflow-hidden`; in `/__ui` and later screens leave 6px bottom room (this is why §7.3 uses 22px block gap).

### Pitfall 11: `min-h-[44px]` vs small button 38px
Small button: `h-[38px] [@media(pointer:coarse)]:h-11`. In Tailwind 3.4 use `pointer-coarse:` is NOT available (that is v4); use an arbitrary variant or put the rule in `index.css` under `@media (pointer: coarse)`.

### Pitfall 12: `grid-paper` utility
Implement via `addUtilities` in tailwind config plugin (or plain `.bm-grid-paper` in `@layer components` in index.css). Prefer plain CSS in index.css (simpler, no config plugin). UI-SPEC lists `bg-grid-paper` Tailwind utility; either satisfies the contract if class name `bm-grid-paper` also exists. Keep `content` globs covering any class literal.

## Code Examples

### Contrast helper + test (THEME-06)
```ts
// src/lib/theme/contrast.ts
export function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrastRatio(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
```
```ts
// tokens.contrast.test.ts
import { CONTRAST_PAIRS } from "./tokens";
it.each(CONTRAST_PAIRS)("%s on %s >= 4.5", (fg, bg) => {
  expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
});
```
Locally computed (verified, node script) ratios for the pair table: ink/cam 6.43; ink/trắng 16.77; ink/nền 15.80; ink/cam nhạt 15.12; ink/vàng 10.95; mực nhạt/trắng 6.50, /nền 6.12, /xám 5.63, /cam nhạt 5.86; cam đậm/trắng 5.18, /nền 4.88, /cam nhạt 4.67; trắng/đỏ 4.83; trắng/xanh lá 5.02; mực đỏ/trắng 5.42, /nền 5.11; phấn/xanh bảng 7.25; đỏ đậm/đỏ nhạt 5.77; vàng đậm/vàng nhạt 5.22; xanh lá đậm/xanh lá nhạt 6.38; trắng/mực 16.77 (focus ring on dark). Failing and excluded: trắng/cam 2.61, cam đậm/xám 4.49. Also include a `FORBIDDEN_PAIRS` assertion (`< 4.5`) to lock these rules. Note ink on `#FFF1E3`... fine.

Also add a second test: parse `src/index.css` `:root` and assert each `--bm-*` hex equals `BM_TOKENS` and each shadcn HSL triplet converts to the documented hex within ±1 channel (guards HSL/hex drift: e.g. `25 100% 55%` ≈ #FF7A1A).

### Abu ratio helper
```ts
export type AbuExpression = "welcome" | "encourage" | "focus" | "excited" | "celebrate";
export const abuForRatio = (r: number): AbuExpression =>
  r < 50 ? "encourage" : r < 65 ? "focus" : r < 80 ? "excited" : "celebrate";
```
Test boundaries 0, 49.99, 50, 64.99, 65, 79.99, 80, 100, 120 (cap).

### Abu swap proof (THEME-05 criterion 4)
Test: render `<Abu expression="focus"/>`, assert an `svg`; then `vi.mock("./abu", ...)` or mutate `ABU_ART.focus = () => <img data-testid="real" src="x.png" />` and assert Abu renders it with no consumer change. Use `headOnly` cropping via SVG `viewBox`, not CSS clip.

### Global base rules (index.css)
```css
@layer base {
  :focus-visible { outline: 3px solid var(--bm-muc); outline-offset: 2px; }
  .bm-on-dark :focus-visible { outline-color: #fff; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
  .bm-press, .bm-press:hover, .bm-press:active { transform: none !important; }
}
```
Existing reduced-motion rules at index.css (bm-glass-card, dnd sortable) are compatible; keep. Note shadcn `ring` utilities (`focus-visible:ring-2 ring-ring`) already in ui components also render; the new outline rule plus `--ring` = ink keeps them consistent, but check `button.tsx`/`input.tsx` use `focus-visible:outline-none` which would suppress the base outline: edit cva to use the 3px ink ring (`focus-visible:ring-[3px] ring-ring ring-offset-2`) consistently.

### Font URL (index.html, both occurrences)
`https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap`

### Patrick Hand hook
```ts
export function useHandwritingFont() {
  useEffect(() => {
    if (document.querySelector('link[data-bm-font="patrick-hand"]')) return;
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.dataset.bmFont = "patrick-hand";
    l.href = "https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap";
    document.head.appendChild(l);
  }, []);
}
```

### Dist audit for showcase (THEME-03 / decision 2)
Extend `scripts/audit-public-bundle.mjs` with exported `findShowcaseLeak(distDir)` that scans `dist/assets/*.js` and `dist/index.html` for `UiShowcasePage` and `/__ui` strings; add a test in `scripts/audit-public-bundle.test.ts` (existing test file; pattern: pure functions exported from the .mjs, tested with temp dirs). Fail `runAudit` when found. Caveat: minified chunks may rename the component; search for a unique string literal inside the page, e.g. a sentinel `"BM_UI_SHOWCASE_SENTINEL"` constant in `UiShowcasePage.tsx`, plus assert no chunk file name contains `UiShowcasePage`. Also assert `src/lib/seo/public-routes.json` has no `/__ui`.

## State of the Art / Project specifics

| Item | Current | Note |
|------|---------|------|
| Tailwind | 3.4.17 config file | `screens` extend adds `xs`/`tab` without shifting sm/md/lg; extend (not override) so defaults remain |
| shadcn | style default, slate, cssVariables | tokens HSL; keep |
| Dark mode | not used anywhere functionally except Sonner `system` | see pitfalls 1-2 |
| container screens | `"2xl": "1400px"` only | untouched |

## Codebase Impact Inventory (verified)

- `next-themes`: only `src/components/ui/sonner.tsx`; no `ThemeProvider` in `src/`. `src/App.tsx` mounts both `Toaster` (legacy radix toast) and `Sonner`.
- `dark:` in `src`: `components/landing/IntensiveSection.tsx` (4 icon color strings), `components/ui/alert.tsx` (1), `components/ui/chart.tsx` (`.dark` theme map, inert).
- `--bm-*` / legacy classes: `src/index.css` (definitions), `src/pages/Login.tsx`, `src/pages/Register.tsx` (`bm-clay-card`, `bm-float-symbol-light` x30, `bm-btn-cta`), `src/pages/student/CoursesPage.tsx` (`bm-btn-cta`); tests only mention `bm-clay-card-student` in `it.todo` strings (CoursesPage/CourseDetailPage/CataloguePage tests). No `var(--bm-` use in any `.ts/.tsx`.
- `#402FF9` only in `index.css` (lines ~226-233 float/progress, 284-287 app override, plus rgba(64,47,249) glow in clay/student cards). `LessonSidebar.tsx` references `bm-progress-indigo` (class may not exist in css; harmless, flag only).
- Tailwind stock `indigo-*` utilities (PackagesPage, TaiLieuAdminPage, HuongDan, CoursesPage, CourseDetailPage, ProfilePage, LessonSidebar, `lib/constants/grades.ts`): unaffected by token overwrite, remain indigo until their screens' phases. Out of scope; note for Phase 24-30 plans.
- `index.css` currently has no Be Vietnam/Baloo `@font-face`; fonts come only from index.html, and `body{font-family}` is hardcoded: switch to `font-sans` via Tailwind `fontFamily.sans` (extend `sans` so shadcn components pick BVP).
- Vite `manualChunks` isolates `vendor-katex`, `vendor-heic`, `vendor-dnd`, `vendor-sentry`; `audit-public-bundle` fails if index.html modulepreloads those. Showcase and Abu must not import them (framer-motion is `vendor-motion`, allowed but avoid in shared Bm components to keep public chunk small).
- `.lighthouserc.cjs` asserts performance >= 0.75, accessibility >= 0.9, best-practices >= 0.9, seo >= 0.95 over `/`, `/gioi-thieu/`, `/thanh-toan/`, `/huong-dan/`, `/tai-lieu/`, `/danh-muc/` (desktop). Accessibility 0.9 includes color-contrast: orange-on-white text (cam #FF7A1A text on white = ~2.6) must never be used for text on public screens; links use cam đậm. Public pages change color globally, so run `yarn build:seo && yarn lhci` once at phase end (LHCI needs Chrome; mark as manual if unavailable in CI sandbox).
- Test infra: Vitest 3 jsdom, globals, `src/test/setup.ts` (matchMedia polyfill, line 3), includes `src/**/*.{test,spec}.{ts,tsx}` and `scripts/**/*.test.ts`. Node 20 required (`nvm use`).
- Viewport rule applies to `/__ui` shell.

## Open Questions

1. **`darkMode` replacement** - spec says "remove `darkMode: ["class"]`" but Tailwind 3 default is `media`. Recommendation: replace with a never-matching selector and strip the 5 `dark:` classes; planner to treat the spec line as satisfied by "no functional dark mode". (MEDIUM: verified from Tailwind 3 docs behavior from memory; confirm by building and grepping CSS for `prefers-color-scheme`.)
2. **`next-themes` removal** - recommended but not mandated by spec; low risk (single import).
3. **`bm-progress-indigo` in LessonSidebar** - undefined class? Verify during Wave 1; if absent nothing to do.
4. **Real-browser verification** of focus ring and reduced motion is not possible in jsdom: manual checklist on `/__ui` (keyboard Tab walkthrough, OS "reduce motion" toggle) required; automatable via source-level CSS assertions only (test reads `index.css` and asserts the `@media (prefers-reduced-motion: reduce)` block contains the transform-none rule and `:focus-visible` outline uses `--bm-muc`).

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest ^3.2.4 + @testing-library/react, jsdom |
| Config file | `vitest.config.ts` (exists; includes `src/**` and `scripts/**/*.test.ts`) |
| Quick run command | `yarn test src/lib/theme src/components/shared` |
| Full suite command | `yarn ci:local` (lint + test + build); baseline 212 tests must stay green |

### Phase Requirements -> Test Map
| Req ID | Behavior / Success criterion | Test Type | Automated Command | File Exists? |
|--------|------------------------------|-----------|-------------------|-------------|
| THEME-01 / SC1 | index.css `:root` has v2 hexes/HSL matching `tokens.ts`; no `.dark` block; no `#402FF9`/`.app-student` override; tailwind config has no functional dark mode | unit (fs read of css + config) | `yarn test src/lib/theme/tokens.css.test.ts` | Wave 0 |
| THEME-01 / SC1 | OS dark does not change UI: Sonner hardcoded light; built CSS has no `prefers-color-scheme` | unit (render Toaster, assert no next-themes) + post-build grep | `yarn test src/components/ui/sonner.test.tsx`; `grep -L prefers-color-scheme dist/assets/*.css` | Wave 0 |
| THEME-02 / SC2 | tailwind fontFamily keys; index.html URL has Baloo 700;800 and BVP 400;500;600;700 and NO Patrick Hand; hook injects one link | unit | `yarn test src/lib/theme/fonts.test.ts src/hooks/useHandwritingFont.test.ts` | Wave 0 |
| THEME-02 / SC2 | public pages do not load KaTeX | existing script | `yarn build && yarn audit:bundle:public` | exists |
| THEME-03 | radius/shadow/spacing/screens (`xs`,`tab` added, sm/md/lg unchanged) in tailwind config | unit (import config, assert) | `yarn test src/lib/theme/tailwind-config.test.ts` | Wave 0 |
| THEME-04 / SC3 | each of 17 components renders each state; buttons min height 44px class; primary text uses ink (`text-primary-foreground`) not white; showcase page renders all 17 section headings | RTL | `yarn test src/components/shared src/components/ui src/pages/dev` | Wave 0 |
| THEME-04 / SC3 | showcase absent from prod | script test + build | `yarn test scripts/audit-public-bundle.test.ts` + `yarn build && yarn audit:bundle:public` | extend existing |
| THEME-05 / SC4 | 5 expressions render; swap via ABU_ART; `abuForRatio` boundaries; aria (decorative aria-hidden vs `title` role=img) | unit/RTL | `yarn test src/components/shared/Abu.test.tsx src/components/shared/abu` | Wave 0 |
| THEME-06 / SC5 | contrast >= 4.5 for every pair; forbidden pairs < 4.5 | unit | `yarn test src/lib/theme/tokens.contrast.test.ts` | Wave 0 |
| THEME-06 / SC5 | focus-visible 3px ink rule and reduced-motion transform-none rule present in css | unit (css text) | `yarn test src/lib/theme/tokens.css.test.ts` | Wave 0 |
| THEME-06 / SC5 | ExamClock announces once (`aria-live`), icon-only buttons have `aria-label`, locked dialog ignores Esc | RTL | component tests | Wave 0 |
| SC1/SC3 visual | real keyboard focus, OS reduced-motion, colors vs `image/system_version2/` at 1440/390 | manual | open `yarn dev` -> `/__ui` | manual-only (jsdom cannot evaluate pseudo-classes/media) |
| Perf/a11y public | LHCI budgets | CLI | `yarn build:seo && yarn lhci` (needs Chrome) | exists |

### Sampling Rate
- Per task commit: `yarn test <touched dir>` (<30 s)
- Per wave merge: `yarn lint && yarn test`
- Phase gate: `yarn ci:local`, `yarn build:seo && yarn audit:bundle:public`, `yarn audit:api`, `yarn lhci`; then `/gsd:verify-work`

### Wave 0 Gaps
- [ ] `src/lib/theme/{tokens.ts,contrast.ts}` + `tokens.contrast.test.ts`, `tokens.css.test.ts`, `fonts.test.ts`, `tailwind-config.test.ts`
- [ ] `src/components/shared/abu/*` tests (`abuForRatio`, Abu)
- [ ] `src/components/ui/sonner.test.tsx`
- [ ] extend `scripts/audit-public-bundle.mjs` + test with showcase-leak check
- [ ] `src/pages/dev/UiShowcasePage.test.tsx` (renders 17 section headings with `import.meta.env.DEV` true in vitest)
- [ ] Framework install: none

## Sources

### Primary (HIGH - read from repo)
- `.planning/phases/23-theme-ban-2-va-meo-abu/23-UI-SPEC.md`, `.planning/ROADMAP.md` Phase 23, `.planning/REQUIREMENTS.md`
- `tailwind.config.ts`, `src/index.css`, `index.html`, `src/App.tsx`, `src/components/ui/sonner.tsx`, `vitest.config.ts`, `scripts/audit-public-bundle.mjs`, `.lighthouserc.cjs`, `vite.config.ts`, `package.json`, `components.json`
- Locally computed WCAG ratios (node script, standard sRGB luminance formula)

### Secondary (MEDIUM - knowledge, not re-verified this session)
- Tailwind 3 `darkMode` default is `media` when the key is absent; Vite replaces `import.meta.env.DEV` statically at build; Sonner `theme="system"` injects dark media styles. Context7/web checks not run (offline-style research; verify via the post-build CSS grep listed above).

### Tertiary (LOW)
- `bm-progress-indigo` existence; Google Fonts payload estimate (~20-40KB owner-accepted).

## Metadata

**Confidence breakdown:**
- Codebase impact inventory: HIGH (grep-verified)
- Standard stack: HIGH (nothing new)
- Architecture/pitfalls: MEDIUM-HIGH (Tailwind darkMode default and Sonner system theme need the post-build verification)
- Contrast numbers: HIGH (computed)

**Research date:** 2026-12-16
**Valid until:** 2027-01-15
