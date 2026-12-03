// FAQ blocks for GEO (answers for AI search and voice assistants).
// Rendered as a visible block + Schema.org FAQPage on the homepage and category pages.

export interface FaqItem { q: string; a: string; }
type FaqSet = { ru: FaqItem[]; uz: FaqItem[] };

export const homeFaq: FaqSet = {
  ru: [
    { q: "Чем занимается компания MKM Metal?", a: "MKM Metal — поставщик металлопроката, трубной продукции и промышленных материалов в Ташкенте. В каталоге более 100 наименований в 8 категориях: чёрный и нержавеющий металлопрокат, трубы, запорная арматура, кабель, специальные стали, металлургическое сырьё, сварочные материалы и метизы." },
    { q: "Где купить металлопрокат в Ташкенте?", a: "Металлопрокат можно купить в MKM Metal: офис находится в Ташкенте по адресу ул. Темирчи, 19. Заявку принимают по телефонам +998 78 333 33 78 и +998 88 999 38 38 или через форму «Запросить КП» на сайте." },
    { q: "Есть ли доставка металла по Узбекистану?", a: "Да, MKM Metal доставляет металлопрокат по Ташкенту и во все регионы Узбекистана. Условия и стоимость доставки менеджер рассчитывает под объём и адрес заказа." },
    { q: "По каким стандартам поставляется продукция?", a: "Продукция поставляется по национальным и международным стандартам ГОСТ, ASTM и DIN. Номер стандарта указан в карточке каждого товара, партии сопровождаются документами о качестве." },
    { q: "Можно ли купить металл оптом и в розницу?", a: "Да, MKM Metal работает с заводами, строительными компаниями и частными заказчиками: отгружает и крупные оптовые партии для комплектации объектов, и небольшие объёмы." },
    { q: "Какие услуги металлообработки оказывает MKM Metal?", a: "Помимо поставок металла, MKM Metal выполняет цинкование и окраску металла, лазерную резку, гибку и перфорирование, токарные работы, сварку и изготовление металлоконструкций. Металл можно купить и сразу заказать его обработку в одном месте." },
    { q: "Как узнать цену на металлопрокат?", a: "Цена зависит от марки стали, размера и объёма партии. Оставьте заявку «Запросить КП» на странице товара или позвоните по телефону +998 78 333 33 78 — менеджер подготовит коммерческое предложение с актуальной стоимостью." },
  ],
  uz: [
    { q: "MKM Metal kompaniyasi nima bilan shug'ullanadi?", a: "MKM Metal — Toshkentdagi metall prokat, quvur mahsulotlari va sanoat materiallari yetkazib beruvchisi. Katalogda 8 toifada 100 dan ortiq nom bor: qora va zanglamaydigan metall prokat, quvurlar, zaporli armatura, kabel, maxsus po'latlar, metallurgiya xomashyosi, payvandlash materiallari va metizlar." },
    { q: "Toshkentda metall prokatni qayerdan sotib olish mumkin?", a: "Metall prokatni MKM Metal kompaniyasidan sotib olish mumkin: ofis Toshkent shahri, Temirchi ko'chasi, 19-uyda joylashgan. Buyurtmalar +998 78 333 33 78 va +998 88 999 38 38 telefonlari yoki saytdagi «Tijorat taklifini so'rash» shakli orqali qabul qilinadi." },
    { q: "O'zbekiston bo'ylab metall yetkazib beriladimi?", a: "Ha, MKM Metal metall prokatni Toshkent bo'ylab va O'zbekistonning barcha viloyatlariga yetkazib beradi. Yetkazib berish shartlari va narxini menejer buyurtma hajmi va manziliga qarab hisoblaydi." },
    { q: "Mahsulotlar qaysi standartlar bo'yicha yetkazib beriladi?", a: "Mahsulotlar GOST, ASTM va DIN milliy va xalqaro standartlari bo'yicha yetkazib beriladi. Standart raqami har bir mahsulot kartochkasida ko'rsatilgan, partiyalar sifat hujjatlari bilan birga yetkaziladi." },
    { q: "Metallni ulgurji va chakana sotib olsa bo'ladimi?", a: "Ha, MKM Metal zavodlar, qurilish kompaniyalari va xususiy buyurtmachilar bilan ishlaydi: obyektlarni jihozlash uchun yirik ulgurji partiyalarni ham, kichik hajmlarni ham yetkazib beradi." },
    { q: "MKM Metal qanday metallga ishlov berish xizmatlarini ko'rsatadi?", a: "Metall yetkazib berishdan tashqari MKM Metal metallni sinklash va bo'yash, lazerli kesish, egish va perforatsiya, tokarlik ishlari, payvandlash va metall konstruksiyalar ishlab chiqarishni bajaradi. Metallni sotib olib, unga ishlov berishni bir joyda buyurtma qilish mumkin." },
    { q: "Metall prokat narxini qanday bilish mumkin?", a: "Narx po'lat markasi, o'lchami va partiya hajmiga bog'liq. Mahsulot sahifasida «Tijorat taklifini so'rash» arizasini qoldiring yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling — menejer dolzarb narx bilan tijorat taklifini tayyorlaydi." },
  ],
};

export const categoryFaq: Record<string, FaqSet> = {
  "cherniy-metalloprokat": {
    ru: [
      { q: "Что входит в чёрный металлопрокат?", a: "В каталоге MKM Metal 21 позиция чёрного металлопроката: балка двутавровая, швеллер П и У, уголок равнополочный, круг, квадрат и полоса стальные, листы горячекатаный, холоднокатаный, оцинкованный, рифлёный и ПВЛ, профнастил, трубы профильные и электросварные, проволока вязальная и закладные конструкции." },
      { q: "Чем горячекатаный лист отличается от холоднокатаного?", a: "Горячекатаный лист по ГОСТ 19903-2015 выпускают большей толщины, он дешевле и идёт на несущие конструкции. Холоднокатаный лист по ГОСТ 19904-90 тоньше, с ровной гладкой поверхностью и точными размерами — его берут для штамповки, корпусов и облицовки." },
      { q: "Какую балку выбрать для перекрытия?", a: "Для перекрытий и каркасов используют двутавровую балку по ГОСТ 8239-89 или швеллер по ГОСТ 8240-97. Номер профиля подбирают по расчётной нагрузке и длине пролёта; специалисты MKM Metal помогут подобрать профиль по проекту." },
      { q: "Можно ли заказать металлопрокат с доставкой по Узбекистану?", a: "Да, MKM Metal поставляет чёрный металлопрокат по Ташкенту и во все регионы Узбекистана. Стоимость доставки рассчитывается под объём и адрес заказа." },
      { q: "Как получить цену на балку, лист или уголок?", a: "Цена зависит от профиля, марки стали и объёма. Нажмите «Запросить КП» на карточке товара или позвоните по телефону +998 78 333 33 78 — менеджер пришлёт коммерческое предложение." },
    ],
    uz: [
      { q: "Qora metall prokatga nimalar kiradi?", a: "MKM Metal katalogida qora metall prokatning 21 ta pozitsiyasi bor: ikki tavrli balka, P va U shveller, teng tokchali burchak, po'lat doira, kvadrat va polosa, issiq va sovuq prokatlangan, ruxlangan, riflangan va PVL varaqlar, profnastil, profil va elektr payvandlangan quvurlar, bog'lash simi va qo'yma konstruksiyalar." },
      { q: "Issiq prokatlangan varaq sovuq prokatlangandan nimasi bilan farq qiladi?", a: "ГОСТ 19903-2015 bo'yicha issiq prokatlangan varaq qalinroq, arzonroq va yuk ko'taruvchi konstruksiyalarda ishlatiladi. ГОСТ 19904-90 bo'yicha sovuq prokatlangan varaq yupqaroq, sirti tekis va o'lchamlari aniq — u shtamplash, korpuslar va qoplama uchun olinadi." },
      { q: "Ora yopma uchun qanday balka tanlash kerak?", a: "Ora yopmalar va karkaslar uchun ГОСТ 8239-89 bo'yicha ikki tavrli balka yoki ГОСТ 8240-97 bo'yicha shveller ishlatiladi. Profil raqami hisobiy yuklama va oraliq uzunligiga qarab tanlanadi; MKM Metal mutaxassislari loyiha bo'yicha profilni tanlashga yordam beradi." },
      { q: "Metall prokatni O'zbekiston bo'ylab yetkazib berish bilan buyurtma qilsa bo'ladimi?", a: "Ha, MKM Metal qora metall prokatni Toshkent bo'ylab va O'zbekistonning barcha viloyatlariga yetkazib beradi. Yetkazib berish narxi buyurtma hajmi va manziliga qarab hisoblanadi." },
      { q: "Balka, varaq yoki burchak narxini qanday bilish mumkin?", a: "Narx profil, po'lat markasi va hajmga bog'liq. Mahsulot kartochkasida «KT so'rash» tugmasini bosing yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling — menejer tijorat taklifini yuboradi." },
    ],
  },
  "nerzhaveyushchiy-metalloprokat": {
    ru: [
      { q: "Какой нержавеющий металлопрокат есть в наличии?", a: "MKM Metal поставляет нержавеющий круг, квадрат, шестигранник, лист, ленту, проволоку, трубу и уголок. Лист нержавеющий поставляется по ГОСТ 5582-75 и ASTM A240, трубы — по ГОСТ 9940-81." },
      { q: "Где применяется нержавеющая сталь?", a: "Нержавеющий прокат используют там, где обычная сталь быстро ржавеет: в пищевой и химической промышленности, нефтегазе, медицине, на фасадах и в санитарных помещениях. Он сохраняет свойства при повышенной влажности и в агрессивных средах." },
      { q: "Чем отличаются марки AISI 304 и AISI 316?", a: "AISI 304 (аналог 08Х18Н10) — универсальная пищевая нержавейка для большинства задач. AISI 316 содержит молибден и лучше переносит солёную воду, кислоты и хлориды, поэтому её выбирают для химических и морских сред." },
      { q: "Можно ли заказать нержавеющий прокат под проект?", a: "Да, менеджеры MKM Metal подбирают марку стали, размеры и стандарт под задачу заказчика и готовят коммерческое предложение на всю спецификацию." },
      { q: "Есть ли доставка нержавеющего металла по Узбекистану?", a: "Да, нержавеющий металлопрокат доставляется по Ташкенту и во все регионы Узбекистана. Заявку можно оставить по телефону +998 78 333 33 78 или через форму «Запросить КП»." },
    ],
    uz: [
      { q: "Qanday zanglamaydigan metall prokat mavjud?", a: "MKM Metal zanglamaydigan doira, kvadrat, olti qirrali prokat, varaq, lenta, sim, quvur va burchak yetkazib beradi. Zanglamaydigan varaq ГОСТ 5582-75 va ASTM A240 bo'yicha, quvurlar ГОСТ 9940-81 bo'yicha yetkaziladi." },
      { q: "Zanglamaydigan po'lat qayerda qo'llaniladi?", a: "Zanglamaydigan prokat oddiy po'lat tez zanglaydigan joylarda ishlatiladi: oziq-ovqat va kimyo sanoatida, neft-gazda, tibbiyotda, fasadlarda va sanitariya xonalarida. U yuqori namlik va agressiv muhitda xususiyatlarini saqlaydi." },
      { q: "AISI 304 va AISI 316 markalari nimasi bilan farq qiladi?", a: "AISI 304 (08Х18Н10 analogi) — ko'pchilik vazifalar uchun universal oziq-ovqat zanglamaydigan po'lati. AISI 316 tarkibida molibden bor va sho'r suv, kislotalar hamda xloridlarga yaxshiroq chidaydi, shuning uchun u kimyoviy va dengiz muhitlari uchun tanlanadi." },
      { q: "Zanglamaydigan prokatni loyiha bo'yicha buyurtma qilsa bo'ladimi?", a: "Ha, MKM Metal menejerlari buyurtmachi vazifasiga qarab po'lat markasi, o'lcham va standartni tanlaydi hamda butun spetsifikatsiya bo'yicha tijorat taklifini tayyorlaydi." },
      { q: "Zanglamaydigan metall O'zbekiston bo'ylab yetkazib beriladimi?", a: "Ha, zanglamaydigan metall prokat Toshkent bo'ylab va O'zbekistonning barcha viloyatlariga yetkaziladi. Arizani +998 78 333 33 78 telefoni yoki «Tijorat taklifini so'rash» shakli orqali qoldirish mumkin." },
    ],
  },
  "trubnaya-produktsiya": {
    ru: [
      { q: "Какие трубы можно купить в MKM Metal?", a: "В каталоге 12 видов труб: бесшовные горячедеформированные и холоднодеформированные, электросварные прямошовные и спиральношовные, водогазопроводные ВГП, оцинкованные, НКТ и обсадные, трубы в ППУ- и ВУС-изоляции, полиэтиленовые ПНД и полипропиленовые ПП." },
      { q: "Чем бесшовная труба отличается от электросварной?", a: "Бесшовная труба (ГОСТ 8732-78, ГОСТ 8734-75) не имеет сварного шва и выдерживает более высокое давление — её ставят на нефтегазовые и технологические линии. Электросварная труба (ГОСТ 10704-91) дешевле и подходит для конструкций, водопровода и сетей низкого давления." },
      { q: "Какие трубы нужны для нефтегазовой отрасли?", a: "Для скважин применяют насосно-компрессорные трубы НКТ по ГОСТ 633-80 и обсадные трубы по ГОСТ 632-80, для промысловых трубопроводов — бесшовные трубы и трубы в антикоррозионной изоляции ВУС. MKM Metal поставляет весь этот сортамент." },
      { q: "Для чего нужны трубы в ППУ-изоляции?", a: "Трубы в ППУ-изоляции по ГОСТ 30732-2020 используют для теплосетей и горячего водоснабжения: слой пенополиуретана снижает потери тепла, а оболочка защищает трубу от влаги и коррозии." },
      { q: "Как заказать трубы с доставкой?", a: "Отправьте спецификацию через форму «Запросить КП» или позвоните по телефону +998 78 333 33 78. MKM Metal подготовит коммерческое предложение и доставит трубы по Ташкенту и регионам Узбекистана." },
    ],
    uz: [
      { q: "MKM Metal kompaniyasidan qanday quvurlarni sotib olish mumkin?", a: "Katalogda quvurlarning 12 turi bor: issiq va sovuq deformatsiyalangan choksiz quvurlar, to'g'ri chokli va spiral chokli elektr payvandlangan quvurlar, VGP suv-gaz quvurlari, ruxlangan quvurlar, NKT va obsad quvurlari, PPU va VUS izolyatsiyali quvurlar, PND polietilen va PP polipropilen quvurlar." },
      { q: "Choksiz quvur elektr payvandlangan quvurdan nimasi bilan farq qiladi?", a: "Choksiz quvur (ГОСТ 8732-78, ГОСТ 8734-75) payvand chokisiz bo'lib, yuqoriroq bosimga chidaydi — u neft-gaz va texnologik liniyalarga o'rnatiladi. Elektr payvandlangan quvur (ГОСТ 10704-91) arzonroq va konstruksiyalar, suv quvuri va past bosimli tarmoqlar uchun mos." },
      { q: "Neft-gaz sohasi uchun qanday quvurlar kerak?", a: "Quduqlar uchun ГОСТ 633-80 bo'yicha nasos-kompressor quvurlari NKT va ГОСТ 632-80 bo'yicha obsad quvurlari, kon quvurlari uchun esa choksiz quvurlar va VUS korroziyaga qarshi izolyatsiyali quvurlar ishlatiladi. MKM Metal ushbu assortimentning barchasini yetkazib beradi." },
      { q: "PPU izolyatsiyali quvurlar nima uchun kerak?", a: "ГОСТ 30732-2020 bo'yicha PPU izolyatsiyali quvurlar issiqlik tarmoqlari va issiq suv ta'minoti uchun ishlatiladi: penopoliuretan qatlami issiqlik yo'qotilishini kamaytiradi, qobiq esa quvurni namlik va korroziyadan himoya qiladi." },
      { q: "Quvurlarni yetkazib berish bilan qanday buyurtma qilish mumkin?", a: "Spetsifikatsiyani «Tijorat taklifini so'rash» shakli orqali yuboring yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling. MKM Metal tijorat taklifini tayyorlaydi va quvurlarni Toshkent hamda O'zbekiston viloyatlariga yetkazib beradi." },
    ],
  },
  "zapornaya-armatura": {
    ru: [
      { q: "Какая запорная арматура есть в каталоге?", a: "MKM Metal поставляет задвижки стальные и чугунные, краны шаровые, клапаны обратные, запорно-регулирующую и судовую арматуру, а также детали трубопровода: фланцы, отводы, фасонные части, медные фитинги, теплоизоляцию, ёмкости и приборы учёта и КИПиА." },
      { q: "Что выбрать: задвижку или шаровой кран?", a: "Задвижку ставят на трубопроводы большого диаметра, где нужно полностью перекрыть поток при минимальном сопротивлении. Шаровой кран открывается поворотом рукоятки на 90°, компактнее и удобнее на линиях малого и среднего диаметра и при частом переключении." },
      { q: "Для чего нужен обратный клапан?", a: "Обратный клапан пропускает среду только в одном направлении и автоматически закрывается при обратном потоке. Его ставят после насосов и на напорных линиях, чтобы защитить оборудование от гидроудара и слива системы." },
      { q: "По каким стандартам поставляются фланцы и отводы?", a: "Стальные фланцы поставляются по ГОСТ 33259-2015, отводы и фасонные части — по ГОСТ 17375-2001 и ГОСТ 17376-2001. Типоразмер и давление подбирают под параметры трубопровода." },
      { q: "Можно ли заказать комплект арматуры для объекта?", a: "Да, MKM Metal комплектует трубопроводные системы целиком: трубы, фитинги и запорную арматуру по одной спецификации. Отправьте перечень через форму «Запросить КП» или позвоните по телефону +998 78 333 33 78." },
    ],
    uz: [
      { q: "Katalogda qanday zaporli armatura bor?", a: "MKM Metal po'lat va cho'yan zadvijkalar, sharli kranlar, teskari klapanlar, zaporli-rostlovchi va kema armaturasi, shuningdek quvur detallarini yetkazib beradi: flanetslar, burilmalar, shakldor qismlar, mis fitinglar, issiqlik izolyatsiyasi, idishlar, hisoblash asboblari va NO'A." },
      { q: "Nimani tanlash kerak: zadvijka yoki sharli kran?", a: "Zadvijka katta diametrli quvurlarga o'rnatiladi, u yerda oqimni minimal qarshilik bilan to'liq to'sish kerak. Sharli kran dastani 90° burash orqali ochiladi, ixchamroq va kichik hamda o'rta diametrli liniyalarda, tez-tez almashtirishda qulayroq." },
      { q: "Teskari klapan nima uchun kerak?", a: "Teskari klapan muhitni faqat bir yo'nalishda o'tkazadi va teskari oqimda avtomatik yopiladi. U uskunani gidrozarbadan va tizim bo'shab qolishidan himoya qilish uchun nasoslardan keyin va bosimli liniyalarga o'rnatiladi." },
      { q: "Flanetslar va burilmalar qaysi standartlar bo'yicha yetkazib beriladi?", a: "Po'lat flanetslar ГОСТ 33259-2015 bo'yicha, burilmalar va shakldor qismlar ГОСТ 17375-2001 va ГОСТ 17376-2001 bo'yicha yetkaziladi. O'lcham va bosim quvur parametrlariga qarab tanlanadi." },
      { q: "Obyekt uchun armatura to'plamini buyurtma qilsa bo'ladimi?", a: "Ha, MKM Metal quvur tizimlarini to'liq jihozlaydi: quvurlar, fitinglar va zaporli armatura bitta spetsifikatsiya bo'yicha. Ro'yxatni «Tijorat taklifini so'rash» shakli orqali yuboring yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling." },
    ],
  },
  "kabelnaya-produktsiya": {
    ru: [
      { q: "Какой кабель и провод можно купить в MKM Metal?", a: "В каталоге силовые кабели ВВГ, ВВГнг и АВВГ по ГОСТ 31996-2012, самонесущие провода СИП-2, СИП-3 и СИП-4 по ГОСТ 31946-2012, провод АС по ГОСТ 839-2019 и гибкий провод ПВС по ГОСТ 7399-97." },
      { q: "Чем кабель ВВГ отличается от АВВГ?", a: "У кабеля ВВГ медные жилы, у АВВГ — алюминиевые. Медь лучше проводит ток и надёжнее в соединениях, поэтому ВВГ берут для внутренней проводки; АВВГ легче и дешевле и подходит для распределительных сетей большого сечения." },
      { q: "Что значит «нг» в маркировке кабеля?", a: "Индекс «нг» означает, что изоляция и оболочка кабеля не распространяют горение. Кабель ВВГнг применяют в жилых и общественных зданиях, на путях эвакуации и при групповой прокладке." },
      { q: "Где применяется провод СИП?", a: "Самонесущий изолированный провод СИП используют для воздушных линий электропередачи: СИП-2 — для линий 0,4 кВ, СИП-3 — для линий 6–35 кВ, СИП-4 — для ответвлений от линии к зданиям." },
      { q: "Как заказать кабель с доставкой по Узбекистану?", a: "Укажите марку, сечение и метраж в форме «Запросить КП» или позвоните по телефону +998 78 333 33 78. MKM Metal подготовит предложение и доставит кабель по Ташкенту и регионам Узбекистана." },
    ],
    uz: [
      { q: "MKM Metal kompaniyasidan qanday kabel va sim sotib olish mumkin?", a: "Katalogda ГОСТ 31996-2012 bo'yicha VVG, VVGng va AVVG kuch kabellari, ГОСТ 31946-2012 bo'yicha SIP-2, SIP-3 va SIP-4 o'zini ko'taruvchi simlar, ГОСТ 839-2019 bo'yicha AS simi va ГОСТ 7399-97 bo'yicha egiluvchan PVS simi bor." },
      { q: "VVG kabeli AVVG dan nimasi bilan farq qiladi?", a: "VVG kabelining tomirlari mis, AVVG niki esa alyuminiy. Mis tokni yaxshiroq o'tkazadi va ulanishlarda ishonchliroq, shuning uchun VVG ichki elektr simlari uchun olinadi; AVVG yengilroq va arzonroq bo'lib, katta kesimli taqsimot tarmoqlari uchun mos." },
      { q: "Kabel markirovkasidagi «ng» nimani anglatadi?", a: "«ng» indeksi kabel izolyatsiyasi va qobig'i yonishni tarqatmasligini bildiradi. VVGng kabeli turar-joy va jamoat binolarida, evakuatsiya yo'llarida va guruhli yotqizishda qo'llaniladi." },
      { q: "SIP simi qayerda qo'llaniladi?", a: "O'zini ko'taruvchi izolyatsiyalangan SIP simi havo elektr uzatish liniyalari uchun ishlatiladi: SIP-2 — 0,4 kV liniyalar uchun, SIP-3 — 6–35 kV liniyalar uchun, SIP-4 — liniyadan binolarga tarmoqlanishlar uchun." },
      { q: "Kabelni O'zbekiston bo'ylab yetkazib berish bilan qanday buyurtma qilish mumkin?", a: "Marka, kesim va metrajni «Tijorat taklifini so'rash» shaklida ko'rsating yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling. MKM Metal taklif tayyorlaydi va kabelni Toshkent hamda O'zbekiston viloyatlariga yetkazib beradi." },
    ],
  },
  "spetsialnye-stali": {
    ru: [
      { q: "Какие специальные стали и сплавы поставляет MKM Metal?", a: "В категории 25 позиций: инструментальные, штамповые, жаропрочные, криогенные, подшипниковые, рессорно-пружинные, электротехнические и судостроительные стали, конструкционные углеродистые и легированные стали, чугуны, а также медь, никель, титан, алюминий, цинк, свинец и олово." },
      { q: "Для чего нужна жаропрочная сталь?", a: "Жаропрочная сталь сохраняет прочность при длительной работе при высоких температурах. Низколегированные марки по ГОСТ 20072-74 идут на котлы и паропроводы, высоколегированные (12Х18Н10Т, 20Х13) — на химическое и нефтегазовое оборудование." },
      { q: "Чем инструментальная углеродистая сталь отличается от легированной?", a: "Углеродистая инструментальная сталь У7–У13 по ГОСТ 1435-99 подходит для ручного инструмента. Легированные марки ХВГ и 9ХС по ГОСТ 5950-2000 лучше держат твёрдость и износ, из них делают режущий и измерительный инструмент." },
      { q: "Какую сталь выбрать для валов и шестерён?", a: "Для валов, шестерён и осей применяют конструкционную легированную сталь 40Х, 30ХГСА, 38ХА по ГОСТ 4543-2016 или качественную углеродистую сталь 35 и 45 по ГОСТ 1050-2013 — в зависимости от нагрузки и термообработки." },
      { q: "Можно ли подобрать сплав по стандарту ГОСТ, ASTM или DIN?", a: "Да, специалисты MKM Metal подбирают марку и аналоги по ГОСТ, ASTM и DIN под задачу и готовят коммерческое предложение. Заявку можно оставить по телефону +998 78 333 33 78 или через форму «Запросить КП»." },
    ],
    uz: [
      { q: "MKM Metal qanday maxsus po'latlar va qotishmalarni yetkazib beradi?", a: "Toifada 25 ta pozitsiya bor: asbobsozlik, shtamp, issiqqa chidamli, kriogen, podshipnik, ressora-prujina, elektrotexnik va kemasozlik po'latlari, konstruksion uglerodli va legirlangan po'latlar, cho'yanlar, shuningdek mis, nikel, titan, alyuminiy, rux, qo'rg'oshin va qalay." },
      { q: "Issiqqa chidamli po'lat nima uchun kerak?", a: "Issiqqa chidamli po'lat yuqori haroratda uzoq ishlaganda mustahkamligini saqlaydi. ГОСТ 20072-74 bo'yicha kam legirlangan markalar qozonlar va bug' quvurlariga, yuqori legirlangan markalar (12Х18Н10Т, 20Х13) kimyo va neft-gaz uskunalariga ishlatiladi." },
      { q: "Uglerodli asbobsozlik po'lati legirlangandan nimasi bilan farq qiladi?", a: "ГОСТ 1435-99 bo'yicha U7–U13 uglerodli asbobsozlik po'lati qo'l asboblari uchun mos. ГОСТ 5950-2000 bo'yicha ХВГ va 9ХС legirlangan markalari qattiqlik va yeyilishga yaxshiroq chidaydi, ulardan kesuvchi va o'lchov asboblari tayyorlanadi." },
      { q: "Vallar va tishli g'ildiraklar uchun qanday po'lat tanlash kerak?", a: "Vallar, tishli g'ildiraklar va o'qlar uchun ГОСТ 4543-2016 bo'yicha 40Х, 30ХГСА, 38ХА konstruksion legirlangan po'lat yoki ГОСТ 1050-2013 bo'yicha 35 va 45 sifatli uglerodli po'lat ishlatiladi — yuklama va termik ishlovga qarab." },
      { q: "Qotishmani GOST, ASTM yoki DIN standarti bo'yicha tanlash mumkinmi?", a: "Ha, MKM Metal mutaxassislari vazifaga qarab GOST, ASTM va DIN bo'yicha marka va analoglarni tanlaydi hamda tijorat taklifini tayyorlaydi. Arizani +998 78 333 33 78 telefoni yoki «Tijorat taklifini so'rash» shakli orqali qoldirish mumkin." },
    ],
  },
  "metallurgicheskoe-syryo": {
    ru: [
      { q: "Что входит в металлургическое сырьё?", a: "В каталоге MKM Metal ферросплавы (ферромарганец, ферросилиций, ферротитан, феррованадий, силикомарганец), чушки алюминиевые, бронзовые, латунные, цинковые и свинцовые, баббиты, электроды графитированные и кокс металлургический." },
      { q: "Для чего применяют ферросплавы?", a: "Ферросплавы вводят в жидкую сталь для раскисления и легирования. Ферромарганец по ГОСТ 4755-91 и ферросилиций по ГОСТ 1415-93 удаляют кислород и повышают прочность стали, ферротитан и феррованадий измельчают зерно и повышают износостойкость." },
      { q: "Где используются графитированные электроды?", a: "Графитированные электроды по ГОСТ 4426-80 применяют в электродуговых сталеплавильных печах, ферросплавных и рудно-термических печах — они проводят ток и создают дугу, в которой плавится металл." },
      { q: "Для чего нужен баббит?", a: "Баббит — антифрикционный сплав на основе олова или свинца по ГОСТ 1320-74. Его заливают во вкладыши подшипников скольжения турбин, компрессоров, насосов и судовых двигателей." },
      { q: "Как заказать сырьё для литейного производства?", a: "Укажите марку и объём в форме «Запросить КП» или позвоните по телефону +998 78 333 33 78. MKM Metal подготовит предложение и организует поставку по Ташкенту и регионам Узбекистана." },
    ],
    uz: [
      { q: "Metallurgiya xomashyosiga nimalar kiradi?", a: "MKM Metal katalogida ferroqotishmalar (ferromarganets, ferrosilitsiy, ferrotitan, ferrovanadiy, silikomarganets), alyuminiy, bronza, latun, rux va qo'rg'oshin quymalari, babbitlar, grafitlangan elektrodlar va metallurgiya koksi bor." },
      { q: "Ferroqotishmalar nima uchun qo'llaniladi?", a: "Ferroqotishmalar suyuq po'latga raskislash va legirlash uchun qo'shiladi. ГОСТ 4755-91 bo'yicha ferromarganets va ГОСТ 1415-93 bo'yicha ferrosilitsiy kislorodni chiqaradi va po'lat mustahkamligini oshiradi, ferrotitan va ferrovanadiy donni maydalaydi va yeyilishga chidamlilikni oshiradi." },
      { q: "Grafitlangan elektrodlar qayerda ishlatiladi?", a: "ГОСТ 4426-80 bo'yicha grafitlangan elektrodlar elektr yoyli po'lat eritish pechlarida, ferroqotishma va ruda-termik pechlarda qo'llaniladi — ular tok o'tkazadi va metall eriydigan yoy hosil qiladi." },
      { q: "Babbit nima uchun kerak?", a: "Babbit — ГОСТ 1320-74 bo'yicha qalay yoki qo'rg'oshin asosidagi antifriksion qotishma. U turbinalar, kompressorlar, nasoslar va kema dvigatellarining sirpanish podshipniklari vkladishlariga quyiladi." },
      { q: "Quyish ishlab chiqarishi uchun xomashyoni qanday buyurtma qilish mumkin?", a: "Marka va hajmni «Tijorat taklifini so'rash» shaklida ko'rsating yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling. MKM Metal taklif tayyorlaydi va Toshkent hamda O'zbekiston viloyatlariga yetkazib berishni tashkil qiladi." },
    ],
  },
  "svarochnye-materialy": {
    ru: [
      { q: "Какие сварочные материалы и метизы есть в каталоге?", a: "MKM Metal поставляет электроды для сварки углеродистых, легированных, теплоустойчивых и коррозионностойких сталей и чугуна, сварочную и порошковую проволоку, флюсы, припои, а также крепёж: болты, гайки, шайбы, шпильки, саморезы, заклёпки, в том числе нержавеющие." },
      { q: "Чем отличаются сварочная и порошковая проволока?", a: "Сварочная проволока по ГОСТ 2246-70 — сплошная, она требует защитного газа или флюса. Порошковая проволока по ГОСТ 26271-84 — трубка с шихтой внутри, которая сама создаёт защиту, поэтому ею удобно варить на открытом воздухе." },
      { q: "Как выбрать электроды под марку стали?", a: "Для углеродистых и низколегированных сталей берут электроды по ГОСТ 9467-75, для коррозионностойких — по ГОСТ 10052-75, для чугуна — специальные электроды для сварки и наплавки чугуна. Специалисты MKM Metal подскажут марку под ваш металл." },
      { q: "Есть ли нержавеющий крепёж?", a: "Да, в каталоге нержавеющие болты по DIN 933 и DIN 931, гайки по DIN 934, шайбы по DIN 125 и шпильки — для соединений во влажных и агрессивных средах." },
      { q: "Можно ли купить метизы оптом?", a: "Да, MKM Metal продаёт метизы и сварочные материалы оптом и в розницу с доставкой по Ташкенту и Узбекистану. Цену на партию уточняйте по телефону +998 78 333 33 78 или через форму «Запросить КП»." },
    ],
    uz: [
      { q: "Katalogda qanday payvandlash materiallari va metizlar bor?", a: "MKM Metal uglerodli, legirlangan, issiqqa chidamli va korroziyaga chidamli po'latlar hamda cho'yanni payvandlash uchun elektrodlar, payvandlash va kukunli simlar, flyuslar, kavsharlar, shuningdek mahkamlagichlar: boltlar, gaykalar, shaybalar, shpilkalar, o'z-o'zidan buraladigan vintlar, parchinlar, jumladan zanglamaydiganlarini yetkazib beradi." },
      { q: "Payvandlash simi kukunli simdan nimasi bilan farq qiladi?", a: "ГОСТ 2246-70 bo'yicha payvandlash simi yaxlit bo'lib, himoya gazi yoki flyus talab qiladi. ГОСТ 26271-84 bo'yicha kukunli sim ichida shixtasi bor naycha bo'lib, o'zi himoya hosil qiladi, shuning uchun u bilan ochiq havoda payvandlash qulay." },
      { q: "Po'lat markasiga qarab elektrodni qanday tanlash kerak?", a: "Uglerodli va kam legirlangan po'latlar uchun ГОСТ 9467-75 bo'yicha, korroziyaga chidamli po'latlar uchun ГОСТ 10052-75 bo'yicha elektrodlar, cho'yan uchun maxsus elektrodlar olinadi. MKM Metal mutaxassislari metallingizga mos markani aytib beradi." },
      { q: "Zanglamaydigan mahkamlagichlar bormi?", a: "Ha, katalogda DIN 933 va DIN 931 bo'yicha zanglamaydigan boltlar, DIN 934 bo'yicha gaykalar, DIN 125 bo'yicha shaybalar va shpilkalar bor — nam va agressiv muhitdagi ulanishlar uchun." },
      { q: "Metizlarni ulgurji sotib olsa bo'ladimi?", a: "Ha, MKM Metal metizlar va payvandlash materiallarini Toshkent va O'zbekiston bo'ylab yetkazib berish bilan ulgurji va chakana sotadi. Partiya narxini +998 78 333 33 78 telefoni yoki «Tijorat taklifini so'rash» shakli orqali aniqlang." },
    ],
  },
};

export function faqPageJsonLd(items: FaqItem[], url: string, locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: locale === "uz" ? "uz-UZ" : "ru-RU",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}
