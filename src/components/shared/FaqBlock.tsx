import type { FaqItem } from "@/data/faq";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface FaqBlockProps {
  items: FaqItem[];
  locale: string;
  /** "section" — standalone home section (cards, centered heading); "inline" — inside a page container, below the SEO text. */
  variant?: "section" | "inline";
}

export function FaqBlock({ items, locale, variant = "inline" }: FaqBlockProps) {
  if (!items.length) return null;
  const title = locale === "uz" ? "Ko'p beriladigan savollar" : "Часто задаваемые вопросы";

  if (variant === "section") {
    return (
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={title} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((item, i) => (
              <div
                key={item.q}
                className={`rounded-xl border border-gray-200 bg-white p-5 ${
                  items.length % 2 === 1 && i === items.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <h3 className="mb-2 text-base font-semibold text-brand">{item.q}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16 border-t border-gray-200 pt-10">
      <h2 className="text-2xl font-bold text-brand sm:text-3xl">{title}</h2>
      <div className="mt-2">
        {items.map((item) => (
          <div key={item.q}>
            <h3 className="mt-6 text-xl font-semibold text-brand">{item.q}</h3>
            <p className="mt-2 text-base leading-relaxed text-gray-600">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
