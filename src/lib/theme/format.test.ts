import { formatPercent, ratioLabel } from "./format";

describe("formatPercent", () => {
  it("formats with comma", () => {
    expect(formatPercent(62.8)).toBe("62,8%");
    expect(formatPercent(80)).toBe("80%");
    expect(formatPercent(62.84)).toBe("62,8%");
  });
  it("clamps", () => {
    expect(formatPercent(120)).toBe("100%");
    expect(formatPercent(-3)).toBe("0%");
  });
});

describe("ratioLabel", () => {
  it("maps thresholds", () => {
    expect(ratioLabel(10)).toBe("Cần cố gắng thêm");
    expect(ratioLabel(50)).toBe("Đang tiến bộ");
    expect(ratioLabel(65)).toBe("Khá tốt");
    expect(ratioLabel(80)).toBe("Rất tốt");
  });
});
