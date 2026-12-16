import config from "../../../tailwind.config";
import { BM_TOKENS } from "./tokens";

type Obj = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const theme = config.theme as Obj;
const ext = theme.extend as Obj;

describe("tailwind config v2", () => {
  it("uses a never-matching dark selector", () => {
    expect(config.darkMode).toEqual(["selector", ".bm-never-dark"]);
  });

  it("maps all bm colors to css vars", () => {
    const keys = Object.keys(BM_TOKENS);
    expect(Object.keys(ext.colors.bm).sort()).toEqual([...keys].sort());
    for (const k of keys) expect(ext.colors.bm[k]).toBe(`var(--bm-${k})`);
  });

  it("exposes radius, shadow, spacing, fonts", () => {
    expect(ext.borderRadius.tile).toBe("var(--bm-r-tile)");
    expect(ext.borderRadius.card).toBe("var(--bm-r-card)");
    expect(ext.borderRadius.ctl).toBe("var(--bm-r-ctl)");
    expect(ext.borderRadius.lg).toBe("var(--radius)");
    expect(ext.boxShadow["hard-s"]).toBe("var(--bm-shadow-s)");
    expect(ext.boxShadow["hard-m"]).toBe("var(--bm-shadow-m)");
    expect(ext.boxShadow["hard-l"]).toBe("var(--bm-shadow-l)");
    expect(ext.spacing.block).toBe("22px");
    expect(ext.fontFamily.sans[0]).toBe('"Be Vietnam Pro"');
    expect(ext.fontFamily.display[0]).toBe('"Baloo 2"');
    expect(ext.fontFamily.paper[0]).toBe('"Times New Roman"');
    expect(ext.fontFamily.hand[0]).toBe('"Patrick Hand"');
  });

  it("defines ordered screens", () => {
    expect(theme.screens).toEqual({
      xs: "480px", sm: "640px", tab: "720px", md: "768px",
      lg: "1024px", xl: "1280px", "2xl": "1536px",
    });
  });
});
