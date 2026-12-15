import { SITE_URL } from "./routes";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BuMath",
    url: SITE_URL,
    logo: `${SITE_URL}/bumathx.png`,
    description: "Nền tảng học Toán trực tuyến cho học sinh THCS lớp 7, 8, 9 và ôn thi chuyên Toán.",
    sameAs: [],
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BuMath",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/danh-muc?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
