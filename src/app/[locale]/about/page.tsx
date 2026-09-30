import type { Metadata } from "next";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { JsonLd } from "@/components/shared/JsonLd";
import { pageNode } from "@/lib/schema";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkm-metal.uz";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = params.locale as Locale;

  const title =
    locale === "uz"
      ? "MKM Metal kompaniyasi — Toshkent va O'zbekistonda metall prokat yetkazib beruvchi"
      : "О компании MKM Metal — поставщик металлопроката в Ташкенте и Узбекистане";
  const description =
    locale === "uz"
      ? "MKM Metal — Toshkentda va butun O'zbekiston bo'ylab metall prokat, quvur va metall buyumlar yetkazib berish. Bozorda 5 yildan ortiq, GOST, ASTM, DIN standartlari bo'yicha ishlaymiz. To'g'ridan-to'g'ri yetkazib berish va sifat kafolati."
      : "MKM Metal — поставки металлопроката, труб и металлоизделий в Ташкенте и по всему Узбекистану. Более 5 лет на рынке, работаем по стандартам ГОСТ, ASTM, DIN. Прямые поставки, гарантия качества и доставка по стране.";
  const keywords =
    locale === "uz"
      ? ["MKM Metal kompaniya", "metall prokat yetkazib beruvchi Toshkent", "metall prokat O'zbekiston", "ulgurji metall savdosi", "GOST ASTM DIN", "ishonchli metall yetkazib beruvchi"]
      : ["MKM Metal о компании", "поставщик металлопроката Ташкент", "металлопрокат Узбекистан", "металлотрейдер Ташкент", "оптовая продажа металла", "ГОСТ ASTM DIN", "надёжный поставщик металла"];

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: {
      canonical: `${BASE_URL}/${locale}/about`,
      languages: {
        ru: `${BASE_URL}/ru/about`,
        uz: `${BASE_URL}/uz/about`,
        "x-default": `${BASE_URL}/ru/about`,
      },
    },
    openGraph: {
      url: `${BASE_URL}/${locale}/about`,
      title,
      description,
      images: [`${BASE_URL}/images/hero/slide-0.png`],
    },
  };
}

const industries = [
  { key: "oilGas" as const, image: "/images/oil-gas.jpeg" },
  { key: "construction" as const, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80" },
  { key: "industrial" as const, image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80" },
  { key: "energy" as const, image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80" },
];

const standards = [
  { name: "ГОСТ", description: "Государственные стандарты РФ и СНГ" },
  { name: "ASTM", description: "American Society for Testing and Materials" },
  { name: "DIN", description: "Deutsches Institut für Normung" },
  { name: "API", description: "American Petroleum Institute" },
  { name: "ISO", description: "International Organization for Standardization" },
];

export default async function AboutPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  const dict = await getDictionary(locale);

  const aboutJsonLd = pageNode("AboutPage", {
    locale,
    path: "/about",
    name: `${dict.about.title} MKM Metal`,
    description: dict.about.description,
  });

  return (
    <>
      <JsonLd data={aboutJsonLd} />
      {/* Hero */}
      <section className="bg-brand py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={dict.about.title} light as="h1" />
          <p className="mx-auto max-w-3xl text-center text-base text-white/70 lg:text-lg">
            {dict.about.description}
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={dict.about.industriesTitle} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <div
                key={ind.key}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <Image
                    src={ind.image}
                    alt={dict.about.industries[ind.key as keyof typeof dict.about.industries] as string}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="mb-2 text-base font-semibold text-brand">
                    {dict.about.industries[ind.key as keyof typeof dict.about.industries]}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {dict.about.industries[`${ind.key}Desc` as keyof typeof dict.about.industries]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={dict.about.standardsTitle} />
          <p className="mx-auto mb-10 max-w-2xl text-center text-gray-500">
            {dict.about.standardsDesc}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {standards.map((std) => (
              <div
                key={std.name}
                className="rounded-xl border border-gray-200 bg-surface px-6 py-4 text-center"
              >
                <div className="text-2xl font-bold text-accent">
                  {std.name}
                </div>
                <div className="mt-1 text-xs text-gray-400">
                  {std.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
