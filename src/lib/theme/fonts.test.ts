import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const html = readFileSync(resolve(__dirname, "../../../index.html"), "utf8");
const URL_V2 =
  "family=Baloo+2:wght@700;800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap";

describe("index.html fonts", () => {
  it("has the v2 font url exactly twice", () => {
    expect(html.split(URL_V2).length - 1).toBe(2);
  });
  it("has no Patrick Hand or old weights", () => {
    expect(html).not.toContain("Patrick");
    expect(html).not.toContain("Baloo+2:wght@400");
    expect(html).not.toContain("Be+Vietnam+Pro:wght@400;500;600;700;800;900");
  });
});
