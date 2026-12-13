import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";

export function ArticleCard({ article, locale }: { article: Article; locale: "ru" | "uz" }) {
  const a = article[locale];
  return (
    <Link
      href={`/${locale}/articles/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="relative h-40 overflow-hidden bg-gray-100">
        <Image
          src={article.image}
          alt={a.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 text-base font-semibold text-brand group-hover:text-accent">{a.title}</h3>
        <p className="text-sm text-gray-500">{a.excerpt}</p>
        <span className="mt-4 text-sm font-medium text-accent">
          {locale === "uz" ? "O'qish" : "Читать"} →
        </span>
      </div>
    </Link>
  );
}
