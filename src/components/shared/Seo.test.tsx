import { render } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { Seo } from "./Seo";
import type { PublicSeoRoute } from "@/lib/seo/routes";

// react-helmet-async doesn't inject into jsdom head — mock it to render children into a div
vi.mock("react-helmet-async", () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => <div data-testid="helmet">{children}</div>,
  HelmetProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const mockRoute: PublicSeoRoute = {
  path: "/tai-lieu",
  title: "Tài Liệu Toán THCS Miễn Phí — Lớp 7, 8, 9 | BuMath",
  description:
    "Tải miễn phí tài liệu Toán THCS: đề cương, đề thi, bài tập và lời giải cho học sinh lớp 7, 8, 9 và ôn thi chuyên Toán.",
  image: "/bumathx.png",
  changefreq: "weekly",
  priority: "0.8",
};

function renderSeo(route = mockRoute, jsonLd?: object) {
  return render(
    <HelmetProvider>
      <Seo route={route} jsonLd={jsonLd} />
    </HelmetProvider>
  );
}

describe("Seo", () => {
  it("renders title tag with route title", () => {
    const { container } = renderSeo();
    const title = container.querySelector("title");
    expect(title?.textContent).toBe(mockRoute.title);
  });

  it("renders description meta tag", () => {
    const { container } = renderSeo();
    const meta = container.querySelector('meta[name="description"]');
    expect(meta?.getAttribute("content")).toBe(mockRoute.description);
  });

  it("renders og:title meta tag", () => {
    const { container } = renderSeo();
    const meta = container.querySelector('meta[property="og:title"]');
    expect(meta?.getAttribute("content")).toBe(mockRoute.title);
  });

  it("renders og:description meta tag", () => {
    const { container } = renderSeo();
    const meta = container.querySelector('meta[property="og:description"]');
    expect(meta?.getAttribute("content")).toBe(mockRoute.description);
  });

  it("renders og:url meta tag", () => {
    const { container } = renderSeo();
    const meta = container.querySelector('meta[property="og:url"]');
    expect(meta?.getAttribute("content")).toContain(mockRoute.path);
  });

  it("renders og:image meta tag", () => {
    const { container } = renderSeo();
    const meta = container.querySelector('meta[property="og:image"]');
    expect(meta?.getAttribute("content")).toBe(mockRoute.image);
  });

  it("renders canonical link tag", () => {
    const { container } = renderSeo();
    const link = container.querySelector('link[rel="canonical"]');
    expect(link?.getAttribute("href")).toContain(mockRoute.path);
  });

  it("renders JSON-LD script when jsonLd is provided", () => {
    const { container } = renderSeo(mockRoute, { "@type": "WebSite", name: "BuMath" });
    const scripts = Array.from(container.querySelectorAll('script[type="application/ld+json"]'));
    expect(scripts.length).toBeGreaterThan(0);
    expect(scripts[0].textContent).toContain("WebSite");
  });
});
