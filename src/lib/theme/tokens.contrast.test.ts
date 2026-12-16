import { BM_TOKENS, CONTRAST_PAIRS, FORBIDDEN_PAIRS } from "./tokens";
import { contrastRatio } from "./contrast";

describe("v2 palette contrast", () => {
  it.each(CONTRAST_PAIRS)("%s >= 4.5", (_label, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(FORBIDDEN_PAIRS)("forbidden %s < 4.5", (_label, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeLessThan(4.5);
  });

  it("is symmetric", () => {
    expect(contrastRatio("#2A1A0E", "#FF7A1A")).toBe(contrastRatio("#FF7A1A", "#2A1A0E"));
  });

  it("matches known ratios", () => {
    expect(contrastRatio("#2A1A0E", "#FF7A1A")).toBeCloseTo(6.43, 1);
    expect(contrastRatio("#FFFFFF", "#FF7A1A")).toBeCloseTo(2.61, 1);
  });

  it("has 21 tokens", () => {
    expect(Object.keys(BM_TOKENS).length).toBe(21);
  });
});
