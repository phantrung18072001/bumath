/** JS mirror of the v2 `--bm-*` hex palette defined in src/index.css. */
export const BM_TOKENS = {
  orange: "#FF7A1A",
  "orange-dark": "#C2410C",
  "orange-light": "#FFF1E3",
  surface: "#FFF7EE",
  white: "#FFFFFF",
  ink: "#2A1A0E",
  "ink-muted": "#6B5B4E",
  line: "#EADFD3",
  gray: "#F3EEE8",
  chalkboard: "#1F5A44",
  chalk: "#F6F3E7",
  red: "#DC2626",
  "red-light": "#FEECEC",
  "red-dark": "#B42318",
  yellow: "#FACC15",
  "yellow-light": "#FEF9DC",
  "yellow-dark": "#8A6100",
  green: "#15803D",
  "green-light": "#E7F6EC",
  "green-dark": "#166534",
  "grade-red": "#D11A1A",
} as const;

/** shadcn-style HSL triplets (no hsl() wrapper) for each token. */
export const BM_SHADCN_HSL: Record<keyof typeof BM_TOKENS, string> = {
  orange: "25 100% 55%",
  "orange-dark": "17 88% 40%",
  "orange-light": "30 100% 95%",
  surface: "32 100% 97%",
  white: "0 0% 100%",
  ink: "26 50% 11%",
  "ink-muted": "27 16% 36%",
  line: "31 35% 87%",
  gray: "33 31% 93%",
  chalkboard: "158 49% 24%",
  chalk: "48 45% 94%",
  red: "0 72% 51%",
  "red-light": "0 90% 96%",
  "red-dark": "4 76% 40%",
  yellow: "48 96% 53%",
  "yellow-light": "51 94% 93%",
  "yellow-dark": "42 100% 27%",
  green: "142 72% 29%",
  "green-light": "140 45% 94%",
  "green-dark": "143 64% 24%",
  "grade-red": "0 78% 46%",
};

const T = BM_TOKENS;

export type ContrastPair = [label: string, fg: string, bg: string];

/** Allowed foreground/background pairs; all must be >= 4.5:1. */
export const CONTRAST_PAIRS: ContrastPair[] = [
  ["ink/orange", T.ink, T.orange],
  ["ink/white", T.ink, T.white],
  ["ink/surface", T.ink, T.surface],
  ["ink/orange-light", T.ink, T["orange-light"]],
  ["ink/yellow", T.ink, T.yellow],
  ["ink-muted/white", T["ink-muted"], T.white],
  ["ink-muted/surface", T["ink-muted"], T.surface],
  ["ink-muted/gray", T["ink-muted"], T.gray],
  ["ink-muted/orange-light", T["ink-muted"], T["orange-light"]],
  ["orange-dark/white", T["orange-dark"], T.white],
  ["orange-dark/surface", T["orange-dark"], T.surface],
  ["orange-dark/orange-light", T["orange-dark"], T["orange-light"]],
  ["white/red", T.white, T.red],
  ["white/green", T.white, T.green],
  ["grade-red/white", T["grade-red"], T.white],
  ["grade-red/surface", T["grade-red"], T.surface],
  ["chalk/chalkboard", T.chalk, T.chalkboard],
  ["red-dark/red-light", T["red-dark"], T["red-light"]],
  ["yellow-dark/yellow-light", T["yellow-dark"], T["yellow-light"]],
  ["green-dark/green-light", T["green-dark"], T["green-light"]],
  ["white/ink", T.white, T.ink],
];

/** Pairs that must never be used (< 4.5:1). */
export const FORBIDDEN_PAIRS: ContrastPair[] = [
  ["white/orange (never white text on Abu Orange)", T.white, T.orange],
  ["orange-dark/gray (link/orange text never on --bm-gray)", T["orange-dark"], T.gray],
];
