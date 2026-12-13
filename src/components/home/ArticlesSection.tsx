import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getAllArticles } from "@/lib/articles";

export function ArticlesSection({ locale }: { locale: "ru" | "uz" }) {
  const articles = getAllArticles().slice(0, 4);
  if (!articles.length) return null;
  return (
    <section className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={locale === "uz" ? "Foydali maqolalar" : "Полезные статьи"}
          subtitle={
            locale === "uz"
              ? "Metall tanlash va hisoblash bo'yicha amaliy maslahatlar"
              : "Практические советы по выбору и расчёту металла"
          }
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} locale={locale} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href={`/${locale}/articles`}
            className="inline-flex items-center text-sm font-medium text-accent hover:text-accent-dark"
          >
            {locale === "uz" ? "Barcha maqolalar" : "Все статьи"} →
          </Link>
        </div>
      </div>
    </section>
  );
}
