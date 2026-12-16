import { abuForRatio } from "./abuForRatio";

describe("abuForRatio", () => {
  it.each([
    [-5, "encourage"],
    [0, "encourage"],
    [49.99, "encourage"],
    [50, "focus"],
    [64.99, "focus"],
    [65, "excited"],
    [79.99, "excited"],
    [80, "celebrate"],
    [100, "celebrate"],
    [120, "celebrate"],
  ])("maps %s to %s", (ratio, expected) => {
    expect(abuForRatio(ratio)).toBe(expected);
  });
});
