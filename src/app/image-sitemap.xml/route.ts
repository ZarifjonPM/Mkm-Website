import { getAllCategories, getAllProducts } from "@/lib/catalog";
import { getAllArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkm-metal.uz";

const CATEGORY_FALLBACK: Record<string, string> = {
  "cherniy-metalloprokat": "/images/catalog/black-metal-0.png",
  "nerzhaveyushchiy-metalloprokat": "/images/catalog/stainless-1.png",
  "trubnaya-produktsiya": "/images/catalog/pipes-1.png",
  "zapornaya-armatura": "/images/hero/slide-0.png",
  "kabelnaya-produktsiya": "/images/catalog/cables-1.png",
  "spetsialnye-stali": "/images/catalog/special-steel-0.png",
  "metallurgicheskoe-syryo": "/images/catalog/raw-materials-0.png",
  "svarochnye-materialy": "/images/catalog/welding-0.png",
};
function resolveCategoryImage(id: string, image: string): string {
  if (image && !image.startsWith("/images/categories/")) return image;
  return CATEGORY_FALLBACK[id] ?? "/images/catalog/black-metal-0.png";
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function abs(src: string) {
  return src.startsWith("http") ? src : `${BASE_URL}${src}`;
}

// Image sitemap (Google Images): product, category and article images with captions, RU and UZ pages.
export async function GET() {
  const [categories, products] = await Promise.all([getAllCategories(), getAllProducts()]);
  const entries: { loc: string; img: string; title: string }[] = [];
  for (const locale of ["ru", "uz"] as const) {
    for (const p of products) {
      if (!p.image) continue;
      entries.push({ loc: `${BASE_URL}/${locale}/catalog/${p.categoryId}/${p.id}`, img: abs(p.image), title: p.name[locale] });
    }
    for (const c of categories) {
      entries.push({ loc: `${BASE_URL}/${locale}/catalog/${c.slug}`, img: abs(resolveCategoryImage(c.id, c.image)), title: c.name[locale] });
    }
    for (const a of getAllArticles()) {
      entries.push({ loc: `${BASE_URL}/${locale}/articles/${a.slug}`, img: abs(a.image), title: a[locale].title });
    }
  }
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries.map(
      (e) =>
        `<url><loc>${esc(e.loc)}</loc><image:image><image:loc>${esc(e.img)}</image:loc><image:title>${esc(e.title)}</image:title></image:image></url>`
    ),
    "</urlset>",
  ].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
