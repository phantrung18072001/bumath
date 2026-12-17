import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockFrom } = vi.hoisted(() => ({
  mockFrom: vi.fn(),
}));

vi.mock("@/lib/supabase", () => ({
  supabase: {
    from: mockFrom,
  },
}));

import {
  DEFAULT_SCORE_THRESHOLDS,
  fetchScoreThresholds,
  formatThresholdHeadline,
  resolveThresholdForRatio,
  updateScoreThresholds,
} from "./score-thresholds";

describe("score-thresholds API & helpers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("resolves exact §5.2 boundary ratios", () => {
    expect(resolveThresholdForRatio(0).tier).toBe("red");
    expect(resolveThresholdForRatio(49.9).tier).toBe("red");
    expect(resolveThresholdForRatio(50).tier).toBe("orange");
    expect(resolveThresholdForRatio(62.8).tier).toBe("orange");
    expect(resolveThresholdForRatio(65).tier).toBe("yellow");
    expect(resolveThresholdForRatio(79.9).tier).toBe("yellow");
    expect(resolveThresholdForRatio(80).tier).toBe("green");
    expect(resolveThresholdForRatio(100).tier).toBe("green");
  });

  it("formats Vietnamese decimal ratio inside headline templates", () => {
    expect(formatThresholdHeadline("Bạn đang có {ratio}% đỗ chuyên rồi!", 62.8)).toBe(
      "Bạn đang có 62,8% đỗ chuyên rồi!",
    );
    expect(formatThresholdHeadline("Bạn đang có {ratio}% đạt mục tiêu!", 80)).toBe(
      "Bạn đang có 80% đạt mục tiêu!",
    );
  });

  it("falls back to DEFAULT_SCORE_THRESHOLDS when table is empty", async () => {
    const limit = vi.fn().mockResolvedValue({ data: [], error: null });
    const order = vi.fn().mockReturnValue({ limit });
    const select = vi.fn().mockReturnValue({ order });
    mockFrom.mockReturnValue({ select });

    const result = await fetchScoreThresholds();
    expect(result).toHaveLength(4);
    expect(result[0].label).toBe("Cần tăng tốc");
  });

  it("updates all 4 tiers and returns refreshed rows", async () => {
    const eq = vi.fn().mockResolvedValue({ error: null });
    const update = vi.fn().mockReturnValue({ eq });
    const limit = vi.fn().mockResolvedValue({ data: DEFAULT_SCORE_THRESHOLDS, error: null });
    const order = vi.fn().mockReturnValue({ limit });
    const select = vi.fn().mockReturnValue({ order });

    mockFrom.mockReturnValue({ update, select });

    const res = await updateScoreThresholds(
      DEFAULT_SCORE_THRESHOLDS.map((t) => ({
        tier: t.tier,
        label: t.label,
        abu_expression: t.abu_expression,
        advice: t.advice,
        headline_specialized: t.headline_specialized,
        headline_regular: t.headline_regular,
      })),
      "admin-1",
    );

    expect(update).toHaveBeenCalledTimes(4);
    expect(res).toHaveLength(4);
  });
});
