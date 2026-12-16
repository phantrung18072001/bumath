/** JS mirror of the v2 `--bm-*` hex palette defined in src/index.css. */
export const BM_TOKENS = {
  cam: "#FF7A1A",
  "cam-dam": "#C2410C",
  "cam-nhat": "#FFF1E3",
  nen: "#FFF7EE",
  trang: "#FFFFFF",
  muc: "#2A1A0E",
  "muc-nhat": "#6B5B4E",
  vien: "#EADFD3",
  xam: "#F3EEE8",
  "xanh-bang": "#1F5A44",
  phan: "#F6F3E7",
  do: "#DC2626",
  "do-nhat": "#FEECEC",
  "do-dam": "#B42318",
  vang: "#FACC15",
  "vang-nhat": "#FEF9DC",
  "vang-dam": "#8A6100",
  la: "#15803D",
  "la-nhat": "#E7F6EC",
  "la-dam": "#166534",
  "muc-do": "#D11A1A",
} as const;

/** shadcn-style HSL triplets (no hsl() wrapper) for each token. */
export const BM_SHADCN_HSL: Record<keyof typeof BM_TOKENS, string> = {
  cam: "25 100% 55%",
  "cam-dam": "17 88% 40%",
  "cam-nhat": "30 100% 95%",
  nen: "32 100% 97%",
  trang: "0 0% 100%",
  muc: "26 50% 11%",
  "muc-nhat": "27 16% 36%",
  vien: "31 35% 87%",
  xam: "33 31% 93%",
  "xanh-bang": "158 49% 24%",
  phan: "48 45% 94%",
  do: "0 72% 51%",
  "do-nhat": "0 90% 96%",
  "do-dam": "4 76% 40%",
  vang: "48 96% 53%",
  "vang-nhat": "51 94% 93%",
  "vang-dam": "42 100% 27%",
  la: "142 72% 29%",
  "la-nhat": "140 45% 94%",
  "la-dam": "143 64% 24%",
  "muc-do": "0 78% 46%",
};

const T = BM_TOKENS;

export type ContrastPair = [label: string, fg: string, bg: string];

/** Allowed foreground/background pairs; all must be >= 4.5:1. */
export const CONTRAST_PAIRS: ContrastPair[] = [
  ["muc/cam", T.muc, T.cam],
  ["muc/trang", T.muc, T.trang],
  ["muc/nen", T.muc, T.nen],
  ["muc/cam-nhat", T.muc, T["cam-nhat"]],
  ["muc/vang", T.muc, T.vang],
  ["muc-nhat/trang", T["muc-nhat"], T.trang],
  ["muc-nhat/nen", T["muc-nhat"], T.nen],
  ["muc-nhat/xam", T["muc-nhat"], T.xam],
  ["muc-nhat/cam-nhat", T["muc-nhat"], T["cam-nhat"]],
  ["cam-dam/trang", T["cam-dam"], T.trang],
  ["cam-dam/nen", T["cam-dam"], T.nen],
  ["cam-dam/cam-nhat", T["cam-dam"], T["cam-nhat"]],
  ["trang/do", T.trang, T.do],
  ["trang/la", T.trang, T.la],
  ["muc-do/trang", T["muc-do"], T.trang],
  ["muc-do/nen", T["muc-do"], T.nen],
  ["phan/xanh-bang", T.phan, T["xanh-bang"]],
  ["do-dam/do-nhat", T["do-dam"], T["do-nhat"]],
  ["vang-dam/vang-nhat", T["vang-dam"], T["vang-nhat"]],
  ["la-dam/la-nhat", T["la-dam"], T["la-nhat"]],
  ["trang/muc", T.trang, T.muc],
];

/** Pairs that must never be used (< 4.5:1). */
export const FORBIDDEN_PAIRS: ContrastPair[] = [
  ["trang/cam (never white text on Cam Abu)", T.trang, T.cam],
  ["cam-dam/xam (link/orange text never on --bm-xam)", T["cam-dam"], T.xam],
];
