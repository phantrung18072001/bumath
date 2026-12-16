import { render } from "@testing-library/react";
import { ABU_ART } from "./index";

describe("ABU_ART", () => {
  it("has exactly the 5 expressions", () => {
    expect(Object.keys(ABU_ART).sort()).toEqual(["celebrate", "encourage", "excited", "focus", "welcome"]);
  });
  it.each(Object.keys(ABU_ART))("%s renders svg with data-abu", (key) => {
    const Art = ABU_ART[key as keyof typeof ABU_ART];
    const { container } = render(<Art />);
    expect(container.querySelector("svg")?.getAttribute("data-abu")).toBe(key);
  });
});
