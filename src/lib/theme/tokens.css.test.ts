import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { BM_TOKENS } from "./tokens";

const css = readFileSync(resolve(__dirname, "../../index.css"), "utf8");

describe("index.css v2 tokens", () => {
  it("has no legacy artifacts", () => {
    expect(css).not.toMatch(/\.dark\b/);
    expect(css).not.toMatch(/#402FF9/i);
    expect(css).not.toMatch(/rgba\(64,\s*47,\s*249/);
    expect(css).not.toMatch(/\.app-student/);
    expect(css).not.toMatch(/\.app-admin/);
    expect(css).not.toMatch(/prefers-color-scheme/);
  });

  it("matches BM_TOKENS hex values", () => {
    for (const [k, v] of Object.entries(BM_TOKENS)) {
      expect(css.toLowerCase()).toContain(`--bm-${k}: ${v.toLowerCase()};`);
    }
  });

  it("has shadcn remap", () => {
    for (const d of [
      "--background: 32 100% 97%",
      "--foreground: 26 50% 11%",
      "--primary: 25 100% 55%",
      "--primary-foreground: 26 50% 11%",
      "--ring: 26 50% 11%",
      "--radius: 0.75rem",
      "--destructive-foreground: 0 0% 100%",
      "--border: 31 35% 87%",
      "--accent-foreground: 17 88% 40%",
      "--secondary: 0 0% 100%",
    ]) expect(css).toContain(d);
  });

  it("has shape tokens and aliases", () => {
    for (const d of [
      "--bm-shadow-s: 0 3px 0 #2A1A0E",
      "--bm-shadow-m: 0 4px 0 #2A1A0E",
      "--bm-shadow-l: 0 6px 0 #2A1A0E",
      "--bm-r-tile: 22px",
      "--bm-r-card: 18px",
      "--bm-gap-block: 22px",
      "--bm-dur: 180ms",
      "--bm-primary: var(--bm-orange)",
      "--bm-bg: var(--bm-surface)",
      "--bm-border: var(--bm-ink)",
    ]) expect(css).toContain(d);
  });

  it("has focus and reduced motion rules", () => {
    expect(css).toMatch(/:focus-visible\s*\{[^}]*outline: 3px solid var\(--bm-ink\);[^}]*outline-offset: 2px/);
    expect(css).toMatch(/\.bm-on-dark :focus-visible\s*\{[^}]*outline-color: #fff/);
    const rm = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
    expect(rm).toMatch(/\.bm-press[^{]*\{[^}]*transform: none/);
    expect(rm).toContain("transition-duration: .01ms");
  });

  it("keeps class names", () => {
    for (const c of [
      "bm-glass-card", "bm-clay-card", "bm-clay-card-student", "bm-chalk-bg",
      "bm-btn-cta", "bm-progress-teal", "bm-float-symbol-light", "bm-press",
      "bm-grid-paper", "bg-grid-paper", "bm-abu-sticker", "bm-tabular",
      "bm-prose", "bm-on-dark", "bm-touch-sm",
    ]) expect(css).toContain(`.${c}`);
  });
});
