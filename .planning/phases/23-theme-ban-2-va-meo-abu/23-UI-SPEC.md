---
phase: 23
slug: theme-ban-2-va-meo-abu
status: draft
shadcn_initialized: true
preset: none (components.json existing: style default, baseColor slate, cssVariables true; tokens overwritten by v2)
created: 2026-12-16
---

# Phase 23 — UI Design Contract (Theme bản 2 và mèo Abu)

> Foundation only: tokens, fonts, spacing/radius/border/shadow, grid-paper, 17 components of spec §7.5, Abu mascot (5 expressions), accessibility §7.7. No screen redesign (phases 24–30).
> Source of truth: `system_version2.md` §7 (fixed palette and fonts) + images in `image/system_version2/` (Abu figure 1797387511245.png confirmed: orange/white cat, dark-brown outline, pink cheeks).
> Requirements: THEME-01..06. Run `python3 .claude/skills/ui-ux-pro-max/scripts/search.py "education math learning orange" --design-system -p "BuMath"` before implementing, but the palette/fonts here win over any skill suggestion.

---

## Design System

Visual anchor: the cam grid-paper tile with Abu (home tile / greeting band look) and the Display page title (Baloo 2 800) at the top of `/__ui`.

| Property | Value |
|----------|-------|
| Tool | shadcn (already initialized; `components.json` present) |
| Preset | not applicable; keep `components.json` as is. Tokens are overwritten in `src/index.css` (single token source) |
| Component library | Radix (via shadcn/ui, `src/components/ui/` stays CLI-managed; v2 look is achieved via CSS variables + `cva` variant edits listed below, the only allowed manual edits to ui/ files this phase) |
| Icon library | Lucide React (no emoji icons) |
| Fonts | Baloo 2 (headings), Be Vietnam Pro (body), Times New Roman (exam paper, system), Patrick Hand (handwriting, score/comment/chalk only), KaTeX (lazy, unchanged) |
| Mode | Light only. Remove `.dark` block, `darkMode: ["class"]` in tailwind.config.ts, and any dark: usage left over (do not rewrite screens; leftover `dark:` classes are inert) |

---

## Spacing Scale

Spec §7.3 fixed steps (all multiples of 4):

| Token | Value | Tailwind key | Usage |
|-------|-------|--------------|-------|
| xs | 4px | `1` | Icon gaps, inline padding |
| sm | 8px | `2` | Compact element spacing, chip padding |
| md | 12px | `3` | Input/button inner padding, list row gap |
| lg | 16px | `4` | Default element spacing, mobile page margin |
| xl | 20px | `5` | Card inner padding (compact) |
| 2xl | 24px | `6` | Card inner padding (default), section padding |
| 3xl | 36px | `9` | Large block separation, hero padding |

Spacing 12, 20 and 36 (and the 22px block gap) are spec-fixed values (§7.3) outside the standard 8-point scale; do not normalise them.

Exceptions (spec-fixed, declared on purpose):
- Gap between large blocks = 22px (spec §7.3; token `--bm-gap-block: 22px`, Tailwind `gap-block`). Only value not a multiple of 4.
- Touch targets: min 44px (nút nhỏ 38px on desktop only, 44px on touch via `@media (pointer: coarse)`).
- Layout constants (not spacing steps): left column 264px, content max 1120px, course list 360px, exam palette 250px, header h-20 (80px, existing viewport rule).
- Grid-paper tile: 40px large / 8px small (decoration, see Tokens).

---

## Typography

Sizes (spec §7.2, fixed):

| Role | Font | Size | Weight | Line Height |
|------|------|------|--------|-------------|
| Body | Be Vietnam Pro | 16px | 400 | 1.55 |
| Small / caption | Be Vietnam Pro | 14px | 400 | 1.55 |
| Label (badge, field label) | Be Vietnam Pro | 13px | 600 | 1.4 |
| Card title | Baloo 2 | 18px | 700 | 1.25 |
| Section title | Baloo 2 | 22px | 700 | 1.25 |
| Page title (Display) | Baloo 2 | 26px mobile, 34px ≥1024px (`clamp(26px, 2.4vw + 14px, 34px)`) | 800 | 1.25 |
| Exam paper | Times New Roman | 19px | 400 | 1.6 |
| Score circle | Patrick Hand | 46px | 400 | 1 |
| Teacher comment | Patrick Hand | 20px | 400 | 1.3 |

Deliberate exception: the number of sizes (9 roles) and heading weights (700/800) exceeds the usual 3-4 sizes / 2 weights because §7.2 fixes them. Planner and executor must NOT trim or merge them.

Rules:
- Weights: body family uses exactly 400 + 600 (500 and 700 are removed from Be Vietnam Pro usage; bold in running text = 600). Baloo 2 uses 700 + 800 only. Patrick Hand has a single weight (400) and is never bolded. (Spec fixes the heading weights, so heading-family weights are an accepted exception to the "2 weights" rule: 2 weights per family.)
- Numbers in tables, clock, score bars: `font-variant-numeric: tabular-nums` (utility `.bm-tabular`).
- Measure: long text max-width 75ch (`.bm-prose`). Headings must not split compound words: `text-wrap: balance` + `word-break: keep-all` is NOT used (Vietnamese), instead use `&nbsp;` between syllables of compounds like "điều kiện", "mô phỏng" in titles authored in this phase.
- Global heading rule in `index.css` stays (`h1–h6` = Baloo 2) but `letter-spacing: -0.01em` removed (spec has none).
- Tailwind: `fontFamily: { sans: ['"Be Vietnam Pro"', ...], display: ['"Baloo 2"', ...], paper: ['"Times New Roman"', 'Times', 'serif'], hand: ['"Patrick Hand"', 'cursive'] }`.

### Font loading (THEME-02, public-page perf budget)

- index.html: change the existing Google Fonts URL (keep preconnect x2, `display=swap`, async preload+onload pattern, `<noscript>` fallback) to: `family=Baloo+2:wght@700;800&family=Be+Vietnam+Pro:wght@400;600` (drop Baloo 400, Be Vietnam Pro 500/700/800/900 — verify with grep that no `font-medium/bold/extrabold/black` remains critical; mapping `font-medium`→400-synthesised is not allowed, so replace `font-medium`/`font-bold` in `src/components/{landing,shared,ui}` touched this phase with `font-semibold`; the rest of the app falls back to the nearest loaded weight, accepted until phase 30). Current `src` counts: `font-medium` 75, `font-bold` 67, `font-extrabold` 14; these render with the nearest loaded weight (400/600 body, 800 Baloo) until Phase 30).
- Vietnamese subset: Google CSS serves `unicode-range` slices automatically (latin, latin-ext, vietnamese); browsers download only the slices used. Do not self-host this phase.
- Patrick Hand (`family=Patrick+Hand`, weight 400) is NOT added to index.html. It loads lazily (inject a `<link rel=stylesheet>` from a `useHandwritingFont()` hook) only on screens that need it (phiếu báo điểm, phòng thi, `/__ui`). Keeps `/`, `/danh-muc`, `/tai-lieu` free of the extra request, protecting LHCI budgets.
- Times New Roman is a system font; no loading. KaTeX stays lazy.
- `font-display: swap` for all; define metric-adjusted fallbacks not required this phase (note for phase 30 audit: run `yarn lhci` and `yarn audit:bundle:public` after the font change).

---

## Color

### Role split (spec §7.1: ~70% white/pale, ~20% orange, ~10% ink and status)

| Role | Value | Usage |
|------|-------|-------|
| Dominant (70%) | `#FFF7EE` page, `#FFFFFF` card/input/dialog | Page background, surfaces |
| Secondary | `#FFF1E3` cam nhạt, `#F3EEE8` xám ấm | Selected row, neutral badge, progress track, sidebar tint |
| Accent (20%) | `#FF7A1A` Cam Abu (text on it = ink `#2A1A0E`, never white) | See reserved list below |
| Link / orange icon | `#C2410C` Cam đậm | Link text, orange icons, lock icon |
| Ink (10%) | `#2A1A0E` | Primary text, 2px strong border, hard shadow, focus ring |
| Status | red `#DC2626`, yellow `#FACC15`, green `#15803D` (+ light/dark variants) | Status only, never decoration |

Accent (Cam Abu) reserved for: top bar, primary button, the two content tiles of the home grid, the 50–65% band of the ratio bar, active/selected nav item indicator, Abu body art. NOT for: body text, plain links (use Cam đậm), borders of normal cards, status meaning.

Destructive: `#DC2626` (text/icon on light uses `#B42318`; white text on `#DC2626` = 4.8:1). Destructive actions only plus error status.

### Token map: v2 token → hex → CSS variable → Tailwind key

CSS variables are defined in `:root` of `src/index.css` as raw hex under `--bm-*` AND as HSL triplets under the shadcn names (shadcn needs HSL for `hsl(var(--x))`). Tailwind keys added under `theme.extend.colors.bm` (e.g. `bg-bm-cam`, `text-bm-muc`).

| v2 token | Hex | HSL (shadcn triplet) | CSS variable | Tailwind key |
|----------|-----|----------------------|--------------|--------------|
| Cam Abu | #FF7A1A | 25 100% 55% | `--bm-cam` | `bm-cam` |
| Cam đậm | #C2410C | 17 88% 40% | `--bm-cam-dam` | `bm-cam-dam` |
| Cam nhạt | #FFF1E3 | 30 100% 95% | `--bm-cam-nhat` | `bm-cam-nhat` |
| Nền trang | #FFF7EE | 32 100% 97% | `--bm-nen` | `bm-nen` |
| Trắng | #FFFFFF | 0 0% 100% | `--bm-trang` | `bm-trang` |
| Mực | #2A1A0E | 26 50% 11% | `--bm-muc` | `bm-muc` |
| Mực nhạt | #6B5B4E | 27 16% 36% | `--bm-muc-nhat` | `bm-muc-nhat` |
| Viền | #EADFD3 | 31 35% 87% | `--bm-vien` | `bm-vien` |
| Xám ấm | #F3EEE8 | 33 31% 93% | `--bm-xam` | `bm-xam` |
| Xanh bảng | #1F5A44 | 158 49% 24% | `--bm-xanh-bang` | `bm-xanh-bang` |
| Chữ phấn | #F6F3E7 | 48 45% 94% | `--bm-phan` | `bm-phan` |
| Đỏ | #DC2626 | 0 72% 51% | `--bm-do` | `bm-do` |
| Đỏ nhạt | #FEECEC | 0 90% 96% | `--bm-do-nhat` | `bm-do-nhat` |
| Đỏ đậm | #B42318 | 4 76% 40% | `--bm-do-dam` | `bm-do-dam` |
| Vàng | #FACC15 | 48 96% 53% | `--bm-vang` | `bm-vang` |
| Vàng nhạt | #FEF9DC | 51 94% 93% | `--bm-vang-nhat` | `bm-vang-nhat` |
| Vàng đậm | #8A6100 | 42 100% 27% | `--bm-vang-dam` | `bm-vang-dam` |
| Xanh lá | #15803D | 142 72% 29% | `--bm-la` | `bm-la` |
| Xanh lá nhạt | #E7F6EC | 140 45% 94% | `--bm-la-nhat` | `bm-la-nhat` |
| Xanh lá đậm | #166534 | 143 64% 24% | `--bm-la-dam` | `bm-la-dam` |
| Mực đỏ chấm bài | #D11A1A | 0 78% 46% | `--bm-muc-do` | `bm-muc-do` |

Old tokens `--bm-primary/--bm-secondary/--bm-cta/--bm-bg/--bm-text/--bm-card/--bm-border/--bm-muted` (all #402FF9 blue) are redefined as aliases: `--bm-primary: var(--bm-cam)`, `--bm-secondary: var(--bm-cam)`, `--bm-cta: var(--bm-cam)`, `--bm-bg: var(--bm-nen)`, `--bm-text: var(--bm-muc)`, `--bm-card: var(--bm-trang)`, `--bm-border: var(--bm-muc)`, `--bm-muted: var(--bm-cam-nhat)`. The `.app-student, .app-admin` override block (hardcoded #402FF9) is DELETED. `.bm-progress-teal`, `.bm-float-symbol-light` (#402FF9) and `.bm-btn-cta` (white text) are re-pointed to cam with ink text.

### shadcn variable remap (overwrite `:root`, HSL triplets)

| shadcn variable | Value | v2 source |
|-----------------|-------|-----------|
| `--background` | 32 100% 97% | Nền trang |
| `--foreground` | 26 50% 11% | Mực |
| `--card` / `--popover` | 0 0% 100% | Trắng |
| `--card-foreground` / `--popover-foreground` | 26 50% 11% | Mực |
| `--primary` | 25 100% 55% | Cam Abu |
| `--primary-foreground` | 26 50% 11% | **Mực (not white; 6,4:1)** |
| `--secondary` | 0 0% 100% | Trắng (secondary button = white bg + ink border) |
| `--secondary-foreground` | 26 50% 11% | Mực |
| `--muted` | 33 31% 93% | Xám ấm |
| `--muted-foreground` | 27 16% 36% | Mực nhạt |
| `--accent` | 30 100% 95% | Cam nhạt (hover/selected row) |
| `--accent-foreground` | 17 88% 40% | Cam đậm (4,7:1 on cam nhạt) |
| `--destructive` | 0 72% 51% | Đỏ |
| `--destructive-foreground` | 0 0% 100% | Trắng (4,8:1) |
| `--border` | 31 35% 87% | Viền |
| `--input` | 31 35% 87% | Viền (input field uses ink 2px on focus via ring) |
| `--ring` | 26 50% 11% | **Mực** (focus ring is ink, 3px; spec §7.7) |
| `--radius` | 0.75rem (12px) | Button/input radius; lg=12px, md=10px, sm=8px stay derived |
| `--sidebar-background` | 0 0% 100% | Trắng |
| `--sidebar-foreground` | 26 50% 11% | Mực |
| `--sidebar-primary` | 25 100% 55% | Cam Abu |
| `--sidebar-primary-foreground` | 26 50% 11% | Mực |
| `--sidebar-accent` | 30 100% 95% | Cam nhạt |
| `--sidebar-accent-foreground` | 17 88% 40% | Cam đậm |
| `--sidebar-border` | 31 35% 87% | Viền |
| `--sidebar-ring` | 26 50% 11% | Mực |

Contrast pairs verified from spec §7.1: ink/cam 6,4:1; ink/trang 16,8:1; ink/nền 15,8:1; mực nhạt/trắng 6,5:1; cam đậm/trắng 5,2:1; cam đậm/cam nhạt 4,7:1; ink/vàng 11:1; trắng/đỏ 4,8:1; trắng/xanh lá 5,0:1; mực đỏ/trắng 5,4:1; phấn/xanh bảng 7,3:1. Executor must add a Vitest test that computes WCAG ratios for every foreground/background pair in a `tokens.contrast` table and asserts ≥ 4,5 (satisfies THEME-06).

### Radius, border, shadow, grid-paper tokens

| Token | Value | CSS variable | Tailwind key |
|-------|-------|--------------|--------------|
| Radius tile/dialog | 22px | `--bm-r-tile` | `rounded-tile` |
| Radius card | 18px | `--bm-r-card` | `rounded-card` |
| Radius button/input | 12px | `--bm-r-ctl` (= `--radius`) | `rounded-lg` / `rounded-ctl` |
| Radius badge | 9999px | – | `rounded-full` |
| Border normal | 1px solid #EADFD3, no shadow | `--bm-border-soft` | `border border-bm-vien` |
| Border strong | 2px solid #2A1A0E | `--bm-border-strong` | `border-2 border-bm-muc` |
| Hard shadow S / M / L | `0 3px 0 #2A1A0E` / `0 4px 0` / `0 6px 0` (no blur) | `--bm-shadow-s/m/l` | `shadow-hard-s/m/l` |
| Button hover | translateY(-1px), shadow stays | – | `.bm-press` |
| Button active | translateY(3px), shadow becomes `0 0 0` (sinks the full 3px) | – | `.bm-press` |
| Grid-paper (ô li) | `background-image: linear-gradient(#0000000f 1px,transparent 1px), linear-gradient(90deg,#0000000f 1px,transparent 1px), same at 40px with stronger alpha .08` ; tiles 8px small + 40px large | `.bm-grid-paper` (on `--bm-cam`/`--bm-cam-nhat` base) | `bg-grid-paper` utility via `addUtilities` |
| Focus ring | `outline: 3px solid var(--bm-muc); outline-offset: 2px` on every button, link, input (`:focus-visible`); on dark/board surface (`.bm-on-dark`, chalkboard green) switch to `#FFFFFF` | `--bm-focus` | `focus-visible:ring-3`-equivalent via base layer rule |
| Motion | 150–200ms ease-out; only press, toast slide-up, tab/pill swap. All off under `prefers-reduced-motion: reduce` (global rule: `*{animation-duration:.01ms!important;transition-duration:.01ms!important}` inside the media query) | `--bm-dur: 180ms` | `duration-bm` |

Breakpoints (Tailwind `theme.extend.screens`, ADD only): `xs: "480px"` (hide logo text below it), `tab: "720px"` (mobile to tablet, bottom bar 5 items), keep defaults unchanged: `sm` 640, `md` 768, `lg` 1024 (desktop: top bar + 264px left column + content max 1120px). New v2 layouts use `xs:`, `tab:` and `lg:` only; legacy `sm:`/`md:` classes on not-yet-redesigned screens are untouched. Reference frames for review: 1440px and 390px.

### Legacy CSS classes (decision)

- `.bm-glass-card`, `.bm-clay-card`, `.bm-clay-card-student` (used in `src/pages/Login.tsx`, `Register.tsx`, 3 student test files and index.css): RE-POINT to the v2 normal card (white, 1px #EADFD3, radius 18px, no shadow, no blur, no hover lift). `.bm-clay-card` (padding 32px, 3px border) becomes v2 "nhấn" card variant (2px ink + hard shadow-m, padding 24px). Keep class names so tests and files compile. Mark `/* DEPRECATED — remove in Phase 30 (THEME-07) */` on each. `.bm-chalk-bg` re-pointed to `--bm-xanh-bang` (chalkboard green) with chalk text `#F6F3E7`. `.bm-float-symbol*` kept unchanged except color tokens.

---

## Components: the 17 of spec §7.5

Location: new v2 composites in `src/components/ui/` ONLY when they extend an existing shadcn file via `cva` variants; otherwise in `src/components/shared/` (`bm-*` names) built on shadcn/Radix primitives. Presentational only; no data fetching.

| # | Component (spec name) | shadcn base | Variants | States to build and show in `/__ui` |
|---|-----------------------|-------------|----------|-------------------------------------|
| 1 | Nút / Button | existing `button.tsx` (edit cva) | primary (cam bg, ink text, 2px ink border, hard shadow-s), secondary (white bg, ink border), small (38px desktop / 44px touch), text (link-style, cam đậm, underline on hover) | default, hover (-1px), active (sink 3px), focus-visible (3px ink ring), disabled (xám ấm bg, mực nhạt text, no shadow, `cursor-not-allowed`), toggled/on (`aria-pressed`, cam nhạt + ink border); min-height 44px; icon-only needs `aria-label` |
| 2 | Nhãn trạng thái / Status badge | existing `badge.tsx` (edit cva) | cam, xanh (lá), đỏ, vàng, xám, mực ("Mới") | with icon (Lucide 14px) / without icon; always has text, never color-only |
| 3 | Thẻ / Card | existing `card.tsx` (edit cva) | normal (1px vien, radius 18, no shadow); emphasis (2px ink + shadow-m) | static; (hover/press only if card is interactive: translateY like button) |
| 4 | Ô trang chủ / Home tile | `card.tsx` + `button`-like press; `shared/BmTile.tsx` | cam (content, grid-paper), trắng (shortcut) | default, hover, active, focus-visible; radius 22, 2px ink, shadow-l; rendered as `<a>`/`<button>` |
| 5 | Ô tìm kiếm / Search field | existing `input.tsx` + `command.tsx` (to be used by combobox later); `shared/BmSearchInput.tsx` | large (school select, 56px), medium (exam bank, 44px) | empty (placeholder, mực nhạt), typing (ink border 2px), no-results (shows #17 empty state "không tìm thấy trường"), focus-visible, clear button |
| 6 | Dòng bài giảng / Lesson row | `shared/BmLessonRow.tsx` (+ lucide icons) | long video, short video | learned (xanh lá check + label "Đã học"), watching (cam nhạt bg + "Đang xem"), unwatched, locked (lock icon cam đậm + "Đã khoá"); state is icon + text + bg, not color only |
| 7 | Khung video / Video frame | existing `aspect-ratio.tsx`; `shared/BmVideoFrame.tsx` wrapping existing `VideoPlayer` slot (no player rewrite) | chalkboard style (xanh bảng bg, chalk text, Patrick Hand) | not started (play button), playing, paused, network error (message + "Thử lại"), locked (lock + "Mở khoá để xem") |
| 8 | Câu hỏi và trả lời / Q&A item | `shared/BmQaItem.tsx` (+ `avatar.tsx`) | own (cam nhạt bubble), other student (white bubble) | pending answer (vàng badge "Chờ giải đáp"), answered (xanh badge), with attachment (file chip) |
| 9 | Thẻ đợt thi / Exam round card | `card.tsx`; `shared/BmExamRoundCard.tsx` | emphasis border when open | upcoming, open (ink border + shadow), in progress, submitted, scored, locked by tuition (lock + text) — each with distinct badge text + icon |
| 10 | Đồng hồ thi / Exam clock | `shared/BmExamClock.tsx` | – | normal, last 5 minutes (đỏ bg-nhạt + đỏ đậm text + text "5 phút cuối", `aria-live` polite announce once), 10-minute upload window (vàng + "Tải bài lên"); tabular-nums |
| 11 | Ô số câu hỏi / Question cell | `toggle.tsx` / `button.tsx`; `shared/BmQuestionCell.tsx` | – | no file, file uploaded (xanh lá check), flagged (vàng flag), both uploaded+flagged; 44px cell; `aria-label="Câu 3, đã tải bài, đã đánh dấu"` |
| 12 | Phiếu báo điểm / Score slip | `card.tsx`; `shared/BmScoreSlip.tsx` (+ Abu) | four colors: đỏ (<50%), cam (50–65%), vàng (65–80%), xanh lá (≥80%), each with tint bg | with teacher comment (Patrick Hand 20px, mực đỏ) / without; capped at 100% (no overflow); score in red circle (Patrick Hand 46px, `#D11A1A`); label text + Abu expression + ratio bar position (never color only). Number format `62,8%` |
| 13 | Thanh đo tỉ lệ / Ratio bar | existing `progress.tsx` (edit) | – | needle at 0, mid, 100; segments đỏ/cam/vàng/xanh lá at 0/50/65/80; `role="meter"` + `aria-valuenow` + text description |
| 14 | Hộp thoại / Dialog | existing `dialog.tsx` + `alert-dialog.tsx` (edit cva) | normal (max-w-md), wide (max-w-2xl), locked (time-out: no Esc, no outside click, no close X, uses `alert-dialog` with `onEscapeKeyDown` prevented) | open; radius 22, 2px ink, shadow-l; focus trap + return focus to trigger (Radix default); Esc closes except locked |
| 15 | Thông báo nổi / Toast | existing `sonner.tsx` (restyle; `toast.tsx`/`toaster.tsx` legacy left alone) | success, error with fix instruction | slide-up in (180ms, disabled under reduced motion); error text pattern "chuyện gì xảy ra + cách sửa"; `role="status"`/`alert` |
| 16 | Thanh 20 ngày / 20-day bar | `progress.tsx`-based; `shared/BmDayBar.tsx` | – | within deadline (cam), overdue (đỏ + "Quá hạn N ngày"), complete (xanh lá + "Đã đủ"); shows "Còn N ngày" text |
| 17 | Trạng thái rỗng / Empty state | `shared/BmEmptyState.tsx` (+ Abu) | with Abu (expression prop) | no score yet, no question yet, school not found, no exam matches filter |

Install check: required shadcn bases all exist already (`button badge card input command dialog alert-dialog progress sonner toggle avatar aspect-ratio`). Nothing new to install; if executor needs `tooltip`/`separator` they exist too. Any other addition: `yarn dlx shadcn@latest add <name>` (official registry only).

Shared rules for all 17: no emoji icons; `cursor-pointer` on clickables; transitions 150–200ms; hover/press never rely on color alone; all touch targets ≥ 44px; every status has text + icon; Vietnamese copy.

---

## Abu mascot (THEME-04, spec §7.6)

- Component: `src/components/shared/Abu.tsx`, API `<Abu expression="welcome|encourage|focus|excited|celebrate" size={44|104|138|number} headOnly? sticker? title? />`. `headOnly` crops to head (logo, 44px). `sticker` adds 3px white outline (CSS `filter: drop-shadow` x4 or SVG stroke) for use on colored backgrounds.
- Art: placeholder inline SVG per expression in `src/components/shared/abu/` (`AbuWelcome.tsx`, `AbuEncourage.tsx`, `AbuFocus.tsx`, `AbuExcited.tsx`, `AbuCelebrate.tsx`) sharing one `AbuBase` (orange-white cat, dark-brown outline `#2A1A0E`-family stroke 2.5px, pink cheeks). Swappable: a single `ABU_ART` map `{[expression]: ComponentType}` in `abu/index.ts`; replacing real art = replacing that map (or `<img src>` entries), no consumer changes.
- Expression map: welcome = default/greeting wave; encourage (`Cố lên`) = red headband, determined, used below 50%; focus (`Tập trung`) = glasses + pencil, from 50%; excited (`Hào hứng`) = sparkles, from 65%; celebrate (`Ăn mừng`) = crown + confetti, from 80%. Helper `abuForRatio(ratio): expression` with thresholds <50 encourage, 50–<65 focus, 65–<80 excited, ≥80 celebrate (unit-tested).
- Sizes: 44px logo (head only), 104–138px dialogs/score slips/empty state. Decorative by default (`aria-hidden`); when conveying state pass `title` → `role="img" aria-label`. No raw `<img>` loading cost on public pages: SVG inline, only the used expression is imported (code-split per expression is unnecessary; each < 3KB).
- Logo usage in phase 24 shell; this phase only delivers the component and `/__ui` display.

---

## Dev showcase `/__ui` (decision 2)

- Route `/__ui` registered in `src/App.tsx` as `{import.meta.env.DEV && <Route path="/__ui" element={<UiShowcasePage/>} />}` with `const UiShowcasePage = import.meta.env.DEV ? lazy(() => import("@/pages/dev/UiShowcasePage")) : null`, so Vite dead-code-eliminates it from prod bundles. Must NOT appear in `src/lib/seo/public-routes.json`, sitemap or prerender; add a Vitest/script assertion that `dist` contains no `UiShowcasePage` after `yarn build` (extend `yarn audit:bundle:public` or a one-off test).
- Page layout: sections per component (anchor list on the left ≥1024px), each shows every variant x state in a grid (static state forced via `data-state`/props, not only real hover; forced-hover/press classes `.is-hover/.is-active` mirrored in CSS for review). Top: color swatches with hex + contrast ratio, type scale, radius/shadow/grid-paper samples, 5 Abu expressions at 44/104/138. A "mô phỏng giảm chuyển động" note is unnecessary; toggle left to OS setting.
- Respects viewport rule: shell `h-screen overflow-hidden flex flex-col`, content `flex-1 min-h-0 overflow-y-auto`; no border/padding on `main`.
- Review checklist for owner: compare against `image/system_version2/` frames at 1440px and 390px.

---

## Accessibility (THEME-06, spec §7.7)

- Contrast ≥ 4,5:1 for every text/background pair (automated test, see Color).
- Status never color-only: each threshold has label text + Abu expression + needle position.
- Focus: 3px ink outline, offset 2px, on every button/link/input/tab/cell; white on dark/chalkboard surfaces (`.bm-on-dark`).
- Touch targets ≥ 44px (small button 38px desktop-only, `@media (pointer: coarse)` raises to 44px).
- Dialog: Radix focus trap, Esc closes, focus returns to trigger; time-out dialog not dismissible by Esc/overlay.
- Icon-only buttons require `aria-label`; charts/bars have a text description (`aria-describedby`).
- `prefers-reduced-motion`: disables press translate, toast slide, float symbols, any Abu animation.
- Keyboard walkthrough of `/__ui` must reach every interactive sample in logical order.

---

## Copywriting Contract

Phase builds components, no screens; copy below is the default text used in `/__ui` samples and component defaults. Vietnamese, "bạn", decimals with comma, thousands with dot.

| Element | Copy |
|---------|------|
| Primary CTA (sample) | "Nộp bài" (other samples: "Gửi câu hỏi", "Đóng đợt 2, 2.000.000đ") |
| Empty: no score | Heading "Bạn chưa có điểm nào" / Body "Làm bài thi thử đầu tiên, điểm của bạn sẽ hiện ở đây." + button "Xem đề thi" |
| Empty: no question | "Chưa có câu hỏi nào" / "Bạn thắc mắc chỗ nào trong bài? Hãy gửi câu hỏi cho trợ giảng." + "Gửi câu hỏi" |
| Empty: school not found | "Không tìm thấy trường" / "Kiểm tra lại chính tả hoặc thử gõ tên ngắn hơn, ví dụ: ams." |
| Empty: no exam matches | "Không có đề khớp bộ lọc" / "Bỏ bớt bộ lọc để xem thêm đề." + "Xoá bộ lọc" |
| Error toast | "Không tải được bài làm. Kiểm tra kết nối mạng rồi bấm Thử lại." |
| Success toast | "Đã lưu bài làm" |
| Locked video | "Mở khoá để xem" |
| Time-out dialog | Title "Hết giờ làm bài" / "Bạn còn 10 phút để tải bài lên. Bài sẽ tự thu khi hết thời gian." / Button "Tải bài lên" |
| Destructive confirmation | Not applicable to new flows this phase; component sample: "Xoá câu hỏi: Câu hỏi sẽ bị xoá và bạn không thể khôi phục. Bạn có chắc không?" with buttons "Xoá câu hỏi" (destructive) and "Giữ lại" |
| Ratio labels | <50%: "Cần cố gắng thêm"; 50–<65%: "Đang tiến bộ"; 65–<80%: "Khá tốt"; ≥80%: "Rất tốt" (spec §6.3 confirms "Đang tiến bộ" at 62,8%; others default) |

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| shadcn official | button, badge, card, input, command, dialog, alert-dialog, progress, sonner, toggle, avatar, aspect-ratio (all already installed; cva edits only) | not required |
| third-party | none | not applicable |

Third-party registries: none. Google Fonts is the only external asset source (CSS already in use).

---

## Files touched (planner guide)

`src/index.css` (tokens, legacy classes, focus/motion rules, grid-paper), `tailwind.config.ts` (colors.bm, radii, shadows, fontFamily, screens, remove darkMode), `index.html` (font URL), `src/components/ui/{button,badge,card,input,progress,dialog,alert-dialog,sonner}.tsx` (cva edits), `src/components/shared/{Abu,abu/*,Bm*}.tsx`, `src/pages/dev/UiShowcasePage.tsx`, `src/App.tsx`, tests (`contrast`, `abuForRatio`, no-showcase-in-prod). Existing tests referencing `bm-clay-card-student`/`bm-glass-card` stay green (class names kept).

---

## Assumptions for owner review

1. Ratio label names for 65–<80% ("Khá tốt") and ≥80% ("Rất tốt") and <50% ("Cần cố gắng thêm") are my defaults; spec only fixes "Đang tiến bộ".
2. Score slip four colors map: đỏ <50, cam 50–65, vàng 65–80, xanh lá ≥80 (from §7.1 "Dùng cho").
3. Be Vietnam Pro weights trimmed to 400/600 for perf; leftover `font-medium/bold` elsewhere falls back until phase 30 (visual weight may differ slightly).
4. Breakpoints are added as new names `xs` (480) and `tab` (720) under `theme.extend.screens` per spec §7.4; defaults sm/md/lg are unchanged, so legacy screens do not shift.
5. Patrick Hand loaded lazily rather than in index.html to protect LHCI budgets.
6. `.bm-clay-card` mapped to the "emphasis" card (ink border + hard shadow) and `.bm-glass-card` to the normal card; both deprecated until phase 30.
7. Body/heading weight rule interpreted as 2 weights per font family because the spec fixes 800/700 for Baloo 2.
8. Spec 22px block gap is kept as a documented non-multiple-of-4 exception.

---

## Checker Sign-Off

- [ ] Dimension 1 Copywriting: PASS
- [ ] Dimension 2 Visuals: PASS
- [ ] Dimension 3 Color: PASS
- [ ] Dimension 4 Typography: PASS
- [ ] Dimension 5 Spacing: PASS
- [ ] Dimension 6 Registry Safety: PASS

**Approval:** pending
