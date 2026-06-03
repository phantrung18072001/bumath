import { Helmet } from "react-helmet-async";
import type { PublicSeoRoute } from "@/lib/seo/routes";
import { buildCanonical } from "@/lib/seo/routes";

interface SeoProps {
  route: PublicSeoRoute;
  jsonLd?: object | object[];
}

export function Seo({ route, jsonLd }: SeoProps) {
  const canonical = buildCanonical(route.path);
  const jsonLdItems = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : [];

  return (
    <Helmet>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={route.title} />
      <meta property="og:description" content={route.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={route.image} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="vi_VN" />

      {/* JSON-LD structured data */}
      {jsonLdItems.map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
}
