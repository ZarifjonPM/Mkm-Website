// Reusable Schema.org (JSON-LD) builders.
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkm-metal.uz";

export const ORG_ID = `${BASE_URL}/#organization`;
const WEBSITE_ID = `${BASE_URL}/#website`;

type PageType =
  | "WebPage"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage";

/** Generic page node (WebPage / AboutPage / ContactPage / CollectionPage). */
export function pageNode(
  type: PageType,
  opts: { locale: string; path: string; name: string; description?: string }
) {
  const { locale, path, name, description } = opts;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${BASE_URL}/${locale}${path}#webpage`,
    url: `${BASE_URL}/${locale}${path}`,
    name,
    ...(description ? { description } : {}),
    inLanguage: locale === "uz" ? "uz-UZ" : "ru-RU",
    isPartOf: {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: BASE_URL,
      name: "MKM Metal",
    },
    about: { "@id": ORG_ID },
  };
}

/** BreadcrumbList from ordered items (name + locale-relative path). */
export function breadcrumbList(
  locale: string,
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${BASE_URL}/${locale}${it.path}`,
    })),
  };
}

/** Service node for a service page. */
export function serviceNode(opts: {
  locale: string;
  path: string;
  name: string;
  description?: string;
}) {
  const { locale, path, name, description } = opts;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${BASE_URL}/${locale}${path}#service`,
    name,
    ...(description ? { description } : {}),
    serviceType: name,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Uzbekistan" },
    url: `${BASE_URL}/${locale}${path}`,
    inLanguage: locale === "uz" ? "uz-UZ" : "ru-RU",
  };
}
