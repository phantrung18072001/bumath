import routesData from "./public-routes.json";

export const SITE_URL = import.meta.env.VITE_PUBLIC_SITE_URL ?? "https://bumath.vn";

export interface PublicSeoRoute {
  path: string;
  title: string;
  description: string;
  image: string;
  changefreq: string;
  priority: string;
}

export const publicSeoRoutes: PublicSeoRoute[] = routesData;

export function getSeoRoute(path: string): PublicSeoRoute | undefined {
  return publicSeoRoutes.find((r) => r.path === path);
}

export function buildCanonical(path: string): string {
  return `${SITE_URL}${path}`;
}
