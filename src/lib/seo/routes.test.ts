import { publicSeoRoutes, getSeoRoute, buildCanonical } from "./routes";

describe("publicSeoRoutes", () => {
  it("includes all required paths", () => {
    const paths = publicSeoRoutes.map((r) => r.path);
    expect(paths).toContain("/");
    expect(paths).toContain("/gioi-thieu");
    expect(paths).toContain("/thanh-toan");
    expect(paths).toContain("/huong-dan");
    expect(paths).toContain("/tai-lieu");
    expect(paths).toContain("/danh-muc");
  });

  it("every route has title 20-70 chars and description 80-170 chars", () => {
    for (const route of publicSeoRoutes) {
      expect(route.title.length, `title too short/long: ${route.path}`).toBeGreaterThanOrEqual(20);
      expect(route.title.length, `title too short/long: ${route.path}`).toBeLessThanOrEqual(70);
      expect(route.description.length, `desc too short: ${route.path}`).toBeGreaterThanOrEqual(80);
      expect(route.description.length, `desc too long: ${route.path}`).toBeLessThanOrEqual(170);
    }
  });

  it("buildCanonical returns absolute URL for every route", () => {
    for (const route of publicSeoRoutes) {
      const canonical = buildCanonical(route.path);
      expect(canonical).toMatch(/^https?:\/\//);
      expect(canonical).toContain(route.path);
    }
  });

  it("getSeoRoute returns correct route by path", () => {
    const route = getSeoRoute("/tai-lieu");
    expect(route).toBeDefined();
    expect(route?.path).toBe("/tai-lieu");
  });
});
