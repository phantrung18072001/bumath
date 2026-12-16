import { renderHook } from "@testing-library/react";
import { useHandwritingFont } from "./useHandwritingFont";

const SEL = 'link[data-bm-font="patrick-hand"]';

describe("useHandwritingFont", () => {
  afterEach(() => {
    document.head.querySelectorAll(SEL).forEach((n) => n.remove());
  });

  it("injects exactly one link tag even when mounted twice", () => {
    renderHook(() => useHandwritingFont());
    renderHook(() => useHandwritingFont());
    const links = document.querySelectorAll<HTMLLinkElement>(SEL);
    expect(links.length).toBe(1);
    expect(links[0].rel).toBe("stylesheet");
    expect(links[0].href).toBe("https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap");
  });
});
