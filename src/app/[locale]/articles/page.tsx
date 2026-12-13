import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { isValidLocale } from "@/i18n/config";
import { getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbList, pageNode } from "@/lib/schema";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkm-metal.uz";

const T = {
  ru: {
    title: "Полезные статьи о металлопрокате",
    metaTitle: "Статьи о металлопрокате, трубах и сталях — советы по выбору | MKM Metal",
    description:
      "Статьи MKM Metal о металлопрокате: как рассчитать вес металла, выбрать трубы, марку стали, кабель, арматуру и сварочные электроды. Ответы на частые вопросы покупателей в Ташкенте.",
    intro:
      "Разбираем частые вопросы покупателей металла: как рассчитать вес, чем отличаются марки стали и типы труб, что выбрать для конкретной задачи.",
    home: "Главная",
  },
  uz: {
    title: "Metall prokat haqida foydali maqolalar",
    metaTitle: "Metall prokat, quvurlar va po'latlar haqida maqolalar | MKM Metal",
    description:
      "MKM Metal maqolalari: metall og'irligini hisoblash, quvur, po'lat markasi, kabel, armatura va payvandlash elektrodlarini tanlash. Toshkentdagi xaridorlarning ko'p beriladigan savollariga javoblar.",
    intro:
      "Metall xaridorlarining ko'p beriladigan savollarini tahlil qilamiz: og'irlikni qanday hisoblash, po'lat markalari va quvur turlari nimasi bilan farq qiladi, aniq vazifa uchun nimani tanlash kerak.",
    home: "Bosh sahifa",
  },
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = params.locale as Locale;
  if (!isValidLocale(locale)) return {};
  const t = T[locale];
  const url = `${BASE_URL}/${locale}/articles`;
  return {
    title: { absolute: t.metaTitle },
    description: t.description,
    alternates: {
      canonical: url,
      languages: { ru: `${BASE_URL}/ru/articles`, uz: `${BASE_URL}/uz/articles`, "x-default": `${BASE_URL}/ru/articles` },
    },
    openGraph: { url, title: t.metaTitle, description: t.description, images: [`${BASE_URL}/images/hero/slide-0.png`] },
  };
}

export default function ArticlesPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  if (!isValidLocale(locale)) notFound();
  const t = T[locale];
  const articles = getAllArticles();

  const listJsonLd = {
    ...pageNode("CollectionPage", { locale, path: "/articles", name: t.title, description: t.description }),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${BASE_URL}/${locale}/articles/${a.slug}`,
        name: a[locale].title,
      })),
    },
  };
  const bc = breadcrumbList(locale, [{ name: t.title, path: "/articles" }]);

  return (
    <section className="bg-surface py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <JsonLd data={[listJsonLd, bc]} />
        <nav className="mb-4 text-sm text-gray-500">
          <Link href={`/${locale}`} className="hover:text-accent">{t.home}</Link>
          <span className="mx-2">/</span>
          <span className="text-brand">{t.title}</span>
        </nav>
        <h1 className="text-2xl font-bold text-brand sm:text-3xl">{t.title}</h1>
        <div className="mt-3 h-1 w-16 rounded-full bg-accent" />
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-600">{t.intro}</p>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
