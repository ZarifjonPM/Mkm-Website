// Unique per-product SEO meta overrides (RU/UZ). Falls back to the template when absent.

interface MetaSet { title: string; description: string; keywords: string[]; }

export const productMeta: Record<string, { ru: MetaSet; uz: MetaSet }> = {
  "ferromarganec": {
    ru: { title: "Ферромарганец ГОСТ 4755-91 в Ташкенте | MKM Metal", description: "Ферромарганец по ГОСТ 4755-91 для раскисления и легирования стали. Высоко-, средне- и низкоуглеродистые марки. Поставка в Ташкенте и по Узбекистану.", keywords: ["ферромарганец", "ферросплавы", "ГОСТ 4755-91", "раскисление стали", "легирование стали", "ферромарганец Ташкент", "металлургическое сырьё", "ферромарганец купить"] },
    uz: { title: "Ferromarganets ГОСТ 4755-91 Toshkentda | MKM Metal", description: "ГОСТ 4755-91 bo'yicha ferromarganets po'latni raskislash va legirlash uchun. Yuqori, o'rta va kam uglerodli markalar. Toshkentda yetkazib berish.", keywords: ["ferromarganets", "ferrosplavlar", "ГОСТ 4755-91", "po'latni raskislash", "po'latni legirlash", "ferromarganets Toshkent", "metallurgik xomashyo", "ferromarganets narxi"] },
  },
  "ferrosilicij": {
    ru: { title: "Ферросилиций ФС45, ФС65 в Ташкенте | MKM Metal", description: "Ферросилиций ФС45, ФС65 по ГОСТ 1415-93 для раскисления и легирования стали и чугуна. Поставка ферросплавов в Ташкенте и по Узбекистану.", keywords: ["ферросилиций", "ФС45", "ФС65", "ГОСТ 1415-93", "ферросплавы", "раскисление стали", "ферросилиций Ташкент", "металлургическое сырьё"] },
    uz: { title: "Ferrosilitsiy FS45, FS65 Toshkentda | MKM Metal", description: "ГОСТ 1415-93 bo'yicha FS45, FS65 ferrosilitsiy po'lat va cho'yanni raskislash hamda legirlash uchun. Toshkent va O'zbekiston bo'ylab yetkazib berish.", keywords: ["ferrosilitsiy", "FS45", "FS65", "ГОСТ 1415-93", "ferrosplavlar", "po'latni raskislash", "ferrosilitsiy Toshkent", "metallurgik xomashyo"] },
  },
  "stal-elektrotexnicheskaya": {
    ru: { title: "Электротехническая сталь ГОСТ 21427.2-83, Ташкент | MKM Metal", description: "Электротехническая изотропная сталь по ГОСТ 21427.2-83 для трансформаторов и электродвигателей. Низкие удельные потери. Поставка в Ташкенте, Узбекистан.", keywords: ["электротехническая сталь", "изотропная сталь", "ГОСТ 21427.2-83", "сталь для трансформаторов", "магнитопровод", "кремнистая сталь", "электротехническая сталь Ташкент", "спецсталь"] },
    uz: { title: "Elektrotexnik po'lat ГОСТ 21427.2-83, Toshkent | MKM Metal", description: "ГОСТ 21427.2-83 bo'yicha izotrop elektrotexnik po'lat transformatorlar va elektr dvigatellar uchun. Past solishtirma yo'qotishlar. Toshkentda yetkazib berish.", keywords: ["elektrotexnik po'lat", "izotrop po'lat", "ГОСТ 21427.2-83", "transformator po'lati", "magnit o'tkazgich", "kremniyli po'lat", "elektrotexnik po'lat Toshkent", "maxsus po'lat"] },
  },
  "stal-zharoprochnaya-nizkolegir": {
    ru: { title: "Жаропрочная низколегированная сталь, Ташкент | MKM Metal", description: "Жаропрочная низколегированная сталь 12Х1МФ, 15ХМ по ГОСТ 20072-74 для котлов и паропроводов. Работа при высоких температурах. Поставка в Узбекистане.", keywords: ["жаропрочная сталь", "низколегированная сталь", "ГОСТ 20072-74", "12Х1МФ", "сталь для котлов", "паропроводы", "жаропрочная сталь Ташкент", "спецсталь"] },
    uz: { title: "Issiqqa chidamli kam legirlangan po'lat, Toshkent | MKM Metal", description: "ГОСТ 20072-74 bo'yicha 12Х1МФ, 15ХМ issiqqa chidamli kam legirlangan po'lat qozonlar va bug' quvurlari uchun. O'zbekiston bo'ylab yetkazib berish.", keywords: ["issiqqa chidamli po'lat", "kam legirlangan po'lat", "ГОСТ 20072-74", "12Х1МФ", "qozon po'lati", "bug' quvurlari", "issiqqa chidamli po'lat Toshkent", "maxsus po'lat"] },
  },
  "stal-sudostroitelnaya": {
    ru: { title: "Сталь для судостроения ГОСТ 5521-93, Ташкент | MKM Metal", description: "Судостроительная сталь повышенной прочности по ГОСТ 5521-93 для корпусов судов. Хорошая свариваемость и ударная вязкость. Поставка в Узбекистане.", keywords: ["судостроительная сталь", "сталь для судостроения", "ГОСТ 5521-93", "сталь повышенной прочности", "корпусная сталь", "листовая сталь", "судостроительная сталь Ташкент", "спецсталь"] },
    uz: { title: "Kemasozlik po'lati ГОСТ 5521-93, Toshkent | MKM Metal", description: "ГОСТ 5521-93 bo'yicha yuqori mustahkamlikdagi kemasozlik po'lati kema korpuslari uchun. Yaxshi payvandlanuvchanlik. Toshkentda yetkazib berish.", keywords: ["kemasozlik po'lati", "kema po'lati", "ГОСТ 5521-93", "yuqori mustahkamlik po'lati", "korpus po'lati", "varaq po'lat", "kemasozlik po'lati Toshkent", "maxsus po'lat"] },
  },
  "gajki-nerzh": {
    ru: { title: "Гайки нержавеющие DIN 934, Ташкент | MKM Metal", description: "Нержавеющие гайки DIN 934 из стали A2/A4 для коррозионностойких соединений в нефтегазе и промышленности. Метизы с поставкой в Ташкенте, Узбекистан.", keywords: ["гайки нержавеющие", "гайки Н/Ж", "DIN 934", "гайки A2 A4", "нержавеющий крепёж", "метизы нержавеющие", "гайки нержавеющие Ташкент", "гайки AISI 304 316"] },
    uz: { title: "Zanglamaydigan gaykalar DIN 934, Toshkent | MKM Metal", description: "DIN 934 bo'yicha A2/A4 po'latdan zanglamaydigan gaykalar neft-gaz va sanoatdagi korroziyaga chidamli ulanishlar uchun. Toshkentda metiz yetkazib berish.", keywords: ["zanglamaydigan gaykalar", "gaykalar", "DIN 934", "A2 A4 gaykalar", "zanglamaydigan mahkamlagich", "zanglamaydigan metizlar", "zanglamaydigan gaykalar Toshkent", "AISI 304 316 gaykalar"] },
  },
  "shajby-nerzh": {
    ru: { title: "Шайбы нержавеющие DIN 125, Ташкент | MKM Metal", description: "Нержавеющие плоские шайбы DIN 125 из стали A2/A4 для агрессивных сред в нефтегазе и промышленности. Метизы с поставкой в Ташкенте, Узбекистан.", keywords: ["шайбы нержавеющие", "шайбы Н/Ж", "DIN 125", "плоские шайбы", "шайбы A2 A4", "нержавеющий крепёж", "шайбы нержавеющие Ташкент", "метизы нержавеющие"] },
    uz: { title: "Zanglamaydigan shaybalar DIN 125, Toshkent | MKM Metal", description: "DIN 125 bo'yicha A2/A4 po'latdan zanglamaydigan yassi shaybalar neft-gaz va sanoatdagi agressiv muhitlar uchun. Toshkentda metiz yetkazib berish.", keywords: ["zanglamaydigan shaybalar", "shaybalar", "DIN 125", "yassi shaybalar", "A2 A4 shaybalar", "zanglamaydigan mahkamlagich", "zanglamaydigan shaybalar Toshkent", "zanglamaydigan metizlar"] },
  },
};

export function getProductMeta(id: string, locale: "ru" | "uz"): MetaSet | null {
  return productMeta[id]?.[locale] ?? null;
}
