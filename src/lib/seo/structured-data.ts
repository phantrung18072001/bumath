import { SITE_URL } from "./routes";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BuMath-X",
    url: SITE_URL,
    logo: `${SITE_URL}/bumathx.png`,
    description:
      "Nền tảng ôn thi Toán vào lớp 10 (Chuyên Toán và Toán điều kiện) với video bài giảng, hỏi đáp và thi thử tự luận chấm tay.",
    sameAs: [],
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BuMath-X",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/kho-de?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
