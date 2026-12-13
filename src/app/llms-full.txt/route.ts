import { getAllCategories, getAllProducts } from "@/lib/catalog";
import { getSiteSettings, getPhonesArray } from "@/lib/settings";
import { servicesContent } from "@/data/services-content";
import { sectors } from "@/data/sectors";
import { categorySeo } from "@/data/category-seo";
import { homeFaq, categoryFaq, type FaqItem } from "@/data/faq";
import { serviceFaq, sectorFaq } from "@/data/faq-extra";
import { getAllArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkm-metal.uz";

/** HTML → plain Markdown-ish text (headings, lists, tables as rows). */
function htmlToText(html: string): string {
  return html
    .replace(/<h2[^>]*>(.*?)<\/h2>/gi, "\n#### $1\n")
    .replace(/<h3[^>]*>(.*?)<\/h3>/gi, "\n##### $1\n")
    .replace(/<li[^>]*>(.*?)<\/li>/gi, "- $1\n")
    .replace(/<\/t[hd]>\s*<t[hd][^>]*>/gi, " | ")
    .replace(/<tr[^>]*>/gi, "\n")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gi, (_m, href: string, txt: string) =>
      `${txt} (${href.startsWith("http") ? href : BASE_URL + href})`)
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function faqText(items: FaqItem[]): string[] {
  return items.length ? ["", "Частые вопросы:", ...items.map((f) => `- ${f.q} — ${f.a}`)] : [];
}

// llms-full.txt: the full Russian content of the site in one plain-text file for AI assistants.
export async function GET() {
  const [categories, products, settings] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
    getSiteSettings(),
  ]);
  const phones = getPhonesArray(settings);
  const L: string[] = [];

  L.push("# MKM Metal — полное содержание сайта mkm-metal.uz");
  L.push("");
  L.push(
    `> MKM Metal — поставщик металлопроката, трубной продукции и промышленных материалов в Ташкенте (Узбекистан). Более 100 наименований в ${categories.length} категориях по ГОСТ, ASTM и DIN, продажа оптом и в розницу, доставка по всему Узбекистану, услуги металлообработки. Цены — в коммерческом предложении по заявке.`
  );
  L.push("");
  L.push("## Контакты");
  L.push(`- Адрес: ${settings.addressRu || "г. Ташкент, ул. Темирчи, 19"}`);
  phones.forEach((p) => L.push(`- Телефон: ${p}`));
  if (settings.email) L.push(`- Email: ${settings.email}`);
  L.push(`- Сайт: ${BASE_URL}/ru (русский), ${BASE_URL}/uz (узбекский)`);
  L.push(...faqText(homeFaq.ru));

  L.push("", "## Каталог продукции");
  for (const c of categories) {
    L.push("", `### ${c.name.ru}`, `URL: ${BASE_URL}/ru/catalog/${c.slug}`, c.description.ru);
    const seo = categorySeo[c.slug]?.ru;
    if (seo) L.push("", htmlToText(seo));
    L.push(...faqText(categoryFaq[c.slug]?.ru ?? []));
    const items = products.filter((p) => p.categoryId === c.slug);
    if (items.length) {
      L.push("", `Товары категории «${c.name.ru}»:`);
      for (const p of items) {
        const std = p.standards.length ? ` Стандарты: ${p.standards.join(", ")}.` : "";
        const desc = p.description.ru.replace(/\s+/g, " ").trim();
        L.push(`- ${p.name.ru} — ${BASE_URL}/ru/catalog/${p.categoryId}/${p.id}.${std} ${desc}`);
      }
    }
  }

  L.push("", "## Услуги металлообработки");
  for (const [slug, svc] of Object.entries(servicesContent)) {
    const s = svc.ru;
    L.push("", `### ${s.title}`, `URL: ${BASE_URL}/ru/services/${slug}`, s.subtitle, s.intro);
    for (const sec of s.sections) {
      L.push("", `#### ${sec.heading}`);
      sec.paragraphs?.forEach((p) => L.push(p));
      sec.bullets?.forEach((b) => L.push(`- ${b}`));
    }
    L.push(...faqText(serviceFaq[slug]?.ru ?? []));
  }

  L.push("", "## Металлопрокат по отраслям");
  for (const s of sectors) {
    L.push("", `### ${s.name.ru}`, `URL: ${BASE_URL}/ru/otrasli/${s.slug}`, "", htmlToText(s.seo.ru));
    L.push(...faqText(sectorFaq[s.slug]?.ru ?? []));
  }

  L.push("", "## Статьи");
  for (const a of getAllArticles()) {
    L.push("", `### ${a.ru.title}`, `URL: ${BASE_URL}/ru/articles/${a.slug}`, `Дата: ${a.date}`, "", a.ru.lead, "", htmlToText(a.ru.body_html));
    L.push(...faqText(a.ru.faq));
  }
  L.push("");

  return new Response(L.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
