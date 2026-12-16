import { render, screen } from "@testing-library/react";
import { Abu } from "./Abu";
import { ABU_ART } from "./abu";

const exprs = ["welcome", "encourage", "focus", "excited", "celebrate"] as const;

describe("Abu", () => {
  it.each(exprs)("renders %s decorative", (e) => {
    const { container } = render(<Abu expression={e} />);
    expect(container.querySelector(`svg[data-abu="${e}"]`)).not.toBeNull();
    expect(container.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
  });

  it("is labelled when title given", () => {
    render(<Abu expression="welcome" title="Abu chào bạn" />);
    const el = screen.getByRole("img", { name: "Abu chào bạn" });
    expect(el.getAttribute("aria-hidden")).toBeNull();
  });

  it("applies size, sticker and headOnly", () => {
    const { container } = render(<Abu size={44} sticker headOnly />);
    const w = container.firstElementChild as HTMLElement;
    expect(w.style.width).toBe("44px");
    expect(w.style.height).toBe("44px");
    expect(w.className).toContain("bm-abu-sticker");
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("14 6 92 74");
  });

  it("honors a swapped ABU_ART entry", () => {
    const orig = ABU_ART.focus;
    ABU_ART.focus = () => <img data-testid="real" src="x.png" alt="" />;
    try {
      render(<Abu expression="focus" />);
      expect(screen.getByTestId("real")).toBeTruthy();
    } finally {
      ABU_ART.focus = orig;
    }
  });
});
