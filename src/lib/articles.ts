import { articlesData } from "@/data/articles";
import type { FaqItem } from "@/data/faq";

export interface ArticleLocale {
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  lead: string;
  body_html: string;
  faq: FaqItem[];
}

export interface Article {
  slug: string;
  category: string;
  date: string;
  image: string;
  ru: ArticleLocale;
  uz: ArticleLocale;
}

export function getAllArticles(): Article[] {
  return [...articlesData].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getArticle(slug: string): Article | undefined {
  return articlesData.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter((a) => a.category === category);
}
