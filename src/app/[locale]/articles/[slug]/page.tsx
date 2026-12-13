import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { isValidLocale } from "@/i18n/config";
import { getAllArticles, getArticle } from "@/lib/articles";
import { getCategoryBySlug } from "@/lib/catalog";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { FaqBlock } from "@/components/shared/FaqBlock";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbList, ORG_ID } from "@/lib/schema";
import { faqPageJsonLd } from "@/data/faq";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkm-metal.uz";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const locale = params.locale as Locale;
  const article = getArticle(params.slug);
  if (!isValidLocale(locale) || !article) return { title: "MKM Metal" };
  const a = article[locale];
  const url = `${BASE_URL}/${locale}/articles/${article.slug}`;
  return {
    title: { absolute: a.metaTitle },
    description: a.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        ru: `${BASE_URL}/ru/articles/${article.slug}`,
        uz: `${BASE_URL}/uz/articles/${article.slug}`,
        "x-default": `${BASE_URL}/ru/articles/${article.slug}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: a.metaTitle,
      description: a.metaDescription,
      publishedTime: article.date,
      images: [`${BASE_URL}${article.image}`],
    },
  };
}

const PROSE =
  "max-w-none text-base leading-relaxed text-gray-600 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand [&_h2]:sm:text-3xl [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-brand [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6 [&_strong]:font-semibold [&_strong]:text-brand [&_a]:font-medium [&_a]:text-accent hover:[&_a]:underline [&_table]:mt-6 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-sm [&_th]:border [&_th]:border-gray-200 [&_th]:bg-surface [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-brand [&_td]:border [&_td]:border-gray-200 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top";

export default async function ArticlePage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = params.locale as Locale;
  if (!isValidLocale(locale)) notFound();
  const article = getArticle(params.slug);
  if (!article) notFound();
  const a = article[locale];
  const category = await getCategoryBySlug(article.category).catch(() => null);

  const t = {
    articles: locale === "uz" ? "Maqolalar" : "Статьи",
    published: locale === "uz" ? "Chop etilgan" : "Опубликовано",
    ctaTitle: locale === "uz" ? "Metall tanlashda yordam kerakmi?" : "Нужна помощь с подбором металла?",
    ctaText:
      locale === "uz"
        ? "Vazifangizni yozing — MKM Metal mutaxassislari mahsulotni tanlab, tijorat taklifini tayyorlaydi."
        : "Опишите задачу — специалисты MKM Metal подберут продукцию и подготовят коммерческое предложение.",
    ctaButton: locale === "uz" ? "Katalogga o'tish" : "Перейти в каталог",
    related: locale === "uz" ? "Boshqa maqolalar" : "Другие статьи",
  };

  const url = `${BASE_URL}/${locale}/articles/${article.slug}`;
  const dateText = new Date(article.date).toLocaleDateString(locale === "uz" ? "uz-UZ" : "ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: a.title,
    description: a.metaDescription,
    abstract: a.lead,
    image: [`${BASE_URL}${article.image}`],
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: locale === "uz" ? "uz-UZ" : "ru-RU",
    author: { "@type": "Organization", "@id": ORG_ID, name: "MKM Metal", url: BASE_URL },
    publisher: { "@id": ORG_ID },
    ...(category ? { about: { "@type": "Thing", name: category.name[locale] } } : {}),
  };
  const bc = breadcrumbList(locale, [
    { name: t.articles, path: "/articles" },
    { name: a.title, path: `/articles/${article.slug}` },
  ]);
  const related = getAllArticles().filter((x) => x.slug !== article.slug).slice(0, 3);
  const catHref = category ? `/${locale}/catalog/${category.slug}` : `/${locale}/catalog`;

  return (
    <>
      <section className="bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <JsonLd data={[articleJsonLd, bc, ...(a.faq.length ? [faqPageJsonLd(a.faq, url, locale)] : [])]} />
          <nav className="mb-4 text-sm text-gray-500">
            <Link href={`/${locale}/articles`} className="hover:text-accent">{t.articles}</Link>
            <span className="mx-2">/</span>
            <span className="text-brand">{a.title}</span>
          </nav>

          <article className="max-w-4xl">
            <h1 className="text-2xl font-bold text-brand sm:text-3xl">{a.title}</h1>
            <div className="mt-3 h-1 w-16 rounded-full bg-accent" />
            <p className="mt-4 text-sm text-gray-500">
              {t.published}: <time dateTime={article.date}>{dateText}</time> · MKM Metal
            </p>

            <p className="mt-6 text-lg leading-relaxed text-brand">{a.lead}</p>

            <div className="relative mt-8 aspect-[12/5] overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={article.image}
                alt={a.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className={`mt-4 ${PROSE}`} dangerouslySetInnerHTML={{ __html: a.body_html }} />

            <FaqBlock items={a.faq} locale={locale} />

            <div className="mt-16 rounded-xl bg-brand p-8 text-center">
              <h2 className="text-2xl font-bold text-white">{t.ctaTitle}</h2>
              <p className="mx-auto mt-3 max-w-xl text-white/70">{t.ctaText}</p>
              <Link
                href={catHref}
                className="mt-6 inline-flex items-center rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark sm:text-base"
              >
                {category ? category.name[locale] : t.ctaButton}
              </Link>
            </div>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand sm:text-3xl">{t.related}</h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-accent" />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ArticleCard key={r.slug} article={r} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
