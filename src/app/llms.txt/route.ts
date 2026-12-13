import { getAllCategories, getAllProducts } from "@/lib/catalog";
import { getSiteSettings, getPhonesArray } from "@/lib/settings";
import { servicesContent } from "@/data/services-content";
import { sectors } from "@/data/sectors";
import { homeFaq } from "@/data/faq";
import { getAllArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkm-metal.uz";

// llms.txt (https://llmstxt.org): a compact, citation-friendly map of the site for AI assistants.
export async function GET() {
  const [categories, products, settings] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
    getSiteSettings(),
  ]);
  const phones = getPhonesArray(settings);

  const lines: string[] = [];
  lines.push("# MKM Metal");
  lines.push("");
  lines.push(
    `> MKM Metal — поставщик металлопроката, трубной продукции и промышленных материалов в Ташкенте (Узбекистан). Более 100 наименований в ${categories.length} категориях по стандартам ГОСТ, ASTM и DIN, продажа оптом и в розницу, доставка по всему Узбекистану, услуги металлообработки.`
  );
  lines.push("");
  lines.push("Сайт на двух языках: русский (/ru) и узбекский (/uz). Цены не публикуются: стоимость указывается в коммерческом предложении по заявке.");
  lines.push("");
  lines.push("## Контакты");
  lines.push("");
  lines.push(`- Адрес: ${settings.addressRu || "г. Ташкент, ул. Темирчи, 19"}`);
  phones.forEach((p, i) => lines.push(`- Телефон${phones.length > 1 ? (i === 0 ? " (рабочий)" : " (мобильный)") : ""}: ${p}`));
  if (settings.email) lines.push(`- Email: ${settings.email}`);
  lines.push(`- Страница контактов: ${BASE_URL}/ru/contacts`);
  lines.push("");
  lines.push("## Основные страницы");
  lines.push("");
  lines.push(`- [Главная](${BASE_URL}/ru): о компании, категории продукции, ответы на частые вопросы`);
  lines.push(`- [Каталог](${BASE_URL}/ru/catalog): все товары с фильтрами по категории, материалу и назначению`);
  lines.push(`- [Услуги](${BASE_URL}/ru/services): металлообработка`);
  lines.push(`- [О компании](${BASE_URL}/ru/about)`);
  lines.push(`- [Партнёры](${BASE_URL}/ru/partners)`);
  lines.push(`- [Статьи](${BASE_URL}/ru/articles): ответы на вопросы о выборе и расчёте металла`);
  lines.push(`- [Полная версия для ИИ (llms-full.txt)](${BASE_URL}/llms-full.txt): весь текст сайта одним файлом`);
  lines.push("");
  lines.push("## Категории каталога");
  lines.push("");
  for (const c of categories) {
    lines.push(`- [${c.name.ru}](${BASE_URL}/ru/catalog/${c.slug}): ${c.description.ru}`);
  }
  for (const c of categories) {
    const items = products.filter((p) => p.categoryId === c.slug);
    if (!items.length) continue;
    lines.push("");
    lines.push(`### ${c.name.ru}`);
    lines.push("");
    for (const p of items) {
      const std = p.standards.length ? ` (${p.standards.join(", ")})` : "";
      lines.push(`- [${p.name.ru}](${BASE_URL}/ru/catalog/${p.categoryId}/${p.id})${std}`);
    }
  }
  lines.push("");
  lines.push("## Услуги металлообработки");
  lines.push("");
  for (const [slug, svc] of Object.entries(servicesContent)) {
    lines.push(`- [${svc.ru.title}](${BASE_URL}/ru/services/${slug}): ${svc.ru.subtitle}`);
  }
  lines.push("");
  lines.push("## Статьи");
  lines.push("");
  for (const a of getAllArticles()) {
    lines.push(`- [${a.ru.title}](${BASE_URL}/ru/articles/${a.slug}): ${a.ru.excerpt}`);
  }
  lines.push("");
  lines.push("## Отрасли");
  lines.push("");
  for (const s of sectors) {
    lines.push(`- [Металлопрокат: ${s.name.ru}](${BASE_URL}/ru/otrasli/${s.slug})`);
  }
  lines.push("");
  lines.push("## Частые вопросы");
  lines.push("");
  for (const f of homeFaq.ru) {
    lines.push(`- ${f.q} ${f.a}`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
