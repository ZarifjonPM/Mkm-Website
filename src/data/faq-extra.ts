// FAQ for service detail pages and sector landing pages (GEO). Facts mirror the page content.
import type { FaqItem } from "@/data/faq";

type FaqSet = { ru: FaqItem[]; uz: FaqItem[] };

export const serviceFaq: Record<string, FaqSet> = {
  coating: {
    ru: [
      { q: "Чем горячее цинкование отличается от холодного?", a: "При горячем цинковании изделие погружают в расплав цинка при температуре около 450 °C — покрытие защищает металл от коррозии 25–50 лет и подходит для уличных конструкций. Холодное (гальваническое) цинкование применяют для крепежа и мелких деталей, где важна точность размеров." },
      { q: "В какие цвета можно покрасить металл порошковой краской?", a: "Порошковая окраска в MKM Metal доступна в любой цвет по каталогу RAL, с матовой, глянцевой или структурной фактурой. Покрытие устойчиво к ударам и ультрафиолету." },
      { q: "Нужна ли подготовка металла перед покраской?", a: "Да. Перед окраской металл проходит пескоструйную очистку, которая удаляет ржавчину, окалину и загрязнения. Без неё краска хуже держится и быстрее отслаивается." },
      { q: "Какие изделия отдают на цинкование и окраску?", a: "Чаще всего это металлоконструкции для строительства и промышленности, ограждения, ворота, перила и лестницы, опоры, мачты, кронштейны, закладные детали, а также металлоизделия для нефтегаза и энергетики." },
      { q: "Можно ли заказать цинкование небольшой партии?", a: "Да, MKM Metal берёт в работу и единичные изделия, и крупные партии. Готовые изделия доставляют по Ташкенту и всему Узбекистану; стоимость рассчитывают по заявке." },
    ],
    uz: [
      { q: "Issiq sinklash sovuq sinklashdan nimasi bilan farq qiladi?", a: "Issiq sinklashda buyum taxminan 450 °C haroratdagi rux eritmasiga botiriladi — qoplama metallni 25–50 yil korroziyadan himoya qiladi va tashqi konstruksiyalar uchun mos. Sovuq (galvanik) sinklash o'lcham aniqligi muhim bo'lgan mahkamlagichlar va mayda detallar uchun qo'llaniladi." },
      { q: "Metallni kukunli bo'yoq bilan qanday ranglarga bo'yash mumkin?", a: "MKM Metal kompaniyasida kukunli bo'yash RAL katalogidagi istalgan rangda, xira, yaltiroq yoki strukturali fakturada bajariladi. Qoplama zarba va ultrabinafsha nurlarga chidamli." },
      { q: "Bo'yashdan oldin metallni tayyorlash kerakmi?", a: "Ha. Bo'yashdan oldin metall qum purkash usulida tozalanadi, bu zang, okalina va ifloslikni olib tashlaydi. Usiz bo'yoq yomonroq yopishadi va tezroq ko'chadi." },
      { q: "Qanday buyumlar sinklash va bo'yashga beriladi?", a: "Ko'pincha bular qurilish va sanoat uchun metall konstruksiyalar, to'siqlar, darvozalar, panjaralar va zinapoyalar, tayanchlar, machtalar, kronshteynlar, qo'yma detallar, shuningdek neft-gaz va energetika uchun metall buyumlardir." },
      { q: "Kichik partiyani sinklashga buyurtma qilsa bo'ladimi?", a: "Ha, MKM Metal yakka buyumlarni ham, yirik partiyalarni ham ishga oladi. Tayyor buyumlar Toshkent va butun O'zbekiston bo'ylab yetkaziladi; narx ariza bo'yicha hisoblanadi." },
    ],
  },
  laser: {
    ru: [
      { q: "Металл какой толщины режет лазер?", a: "В MKM Metal лазером режут металл толщиной от 0,5 до 20 мм: углеродистую и нержавеющую сталь, алюминий, оцинкованный лист и другие металлы." },
      { q: "Какая точность лазерной резки?", a: "Точность реза — до 0,1 мм по чертежу. Лазер даёт чистую кромку без заусенцев и деформации, поэтому детали обычно не требуют дополнительной обработки." },
      { q: "В каком формате присылать чертёж?", a: "Подойдут файлы DXF, DWG и другие распространённые форматы. Раскрой оптимизируют под лист, чтобы снизить отход металла." },
      { q: "Делаете ли вы гибку листового металла?", a: "Да, гибку выполняют на листогибочных прессах с ЧПУ — это даёт точный угол и одинаковый результат на всей партии. Изготавливают короба, кронштейны, профили, корпуса и другие гнутые детали." },
      { q: "Для чего нужно перфорирование листа?", a: "Перфорирование — это отверстия заданной формы и шага. Его используют для декоративных панелей, фасадных кассет, вентиляционных решёток, фильтров и просечных листов; рисунок подбирают под задачу." },
    ],
    uz: [
      { q: "Lazer qanday qalinlikdagi metallni kesadi?", a: "MKM Metal kompaniyasida lazer bilan 0,5 dan 20 mm gacha qalinlikdagi metall kesiladi: uglerodli va zanglamaydigan po'lat, alyuminiy, ruxlangan varaq va boshqa metallar." },
      { q: "Lazerli kesishning aniqligi qanday?", a: "Kesish aniqligi chizma bo'yicha 0,1 mm gacha. Lazer qirrasini tishchasiz va deformatsiyasiz toza kesadi, shuning uchun detallar odatda qo'shimcha ishlov talab qilmaydi." },
      { q: "Chizmani qaysi formatda yuborish kerak?", a: "DXF, DWG va boshqa keng tarqalgan formatlardagi fayllar mos keladi. Metall chiqindisini kamaytirish uchun bichish varaqqa moslab optimallashtiriladi." },
      { q: "Varaq metallni egish xizmati bormi?", a: "Ha, egish CNC listbukish presslarida bajariladi — bu aniq burchak va butun partiyada bir xil natija beradi. Qutilar, kronshteynlar, profillar, korpuslar va boshqa egilgan detallar tayyorlanadi." },
      { q: "Varaqni perforatsiya qilish nima uchun kerak?", a: "Perforatsiya — berilgan shakl va qadamdagi teshiklar. U dekorativ panellar, fasad kassetalari, ventilyatsiya panjaralari, filtrlar va teshikli varaqlar uchun ishlatiladi; naqsh vazifaga qarab tanlanadi." },
    ],
  },
  turning: {
    ru: [
      { q: "Какие токарные работы выполняет MKM Metal?", a: "Точение наружных и внутренних поверхностей, нарезание резьбы, сверление и расточку отверстий, изготовление валов, втулок, фланцев, шкивов и штуцеров, а также восстановление изношенных деталей." },
      { q: "Можно ли изготовить деталь по образцу без чертежа?", a: "Да, детали изготавливают по чертежам, эскизам и образцам. Если чертежа нет, достаточно передать исходную или изношенную деталь." },
      { q: "Какие материалы обрабатываются на токарных станках?", a: "Конструкционная и нержавеющая сталь, чугун, латунь, бронза и алюминиевые сплавы. Режимы резания подбирают под материал и требования к точности и чистоте поверхности." },
      { q: "Зачем нужна токарная обработка на ЧПУ?", a: "Станки с ЧПУ дают высокую точность и повторяемость: все детали партии получаются одинаковыми по размерам и качеству поверхности. Это важно для серийного производства и ответственных узлов." },
      { q: "Берёте ли вы заказы на одну деталь?", a: "Да, детали изготавливают и поштучно, и партиями. Размеры контролируют на выходе, готовые изделия доставляют по Ташкенту и всему Узбекистану." },
    ],
    uz: [
      { q: "MKM Metal qanday tokarlik ishlarini bajaradi?", a: "Tashqi va ichki sirtlarni yo'nish, rezba ochish, teshiklarni parmalash va kengaytirish, vallar, vtulkalar, flanetslar, shkivlar va shtutserlar tayyorlash, shuningdek yeyilgan detallarni tiklash." },
      { q: "Chizmasiz namuna bo'yicha detal tayyorlash mumkinmi?", a: "Ha, detallar chizmalar, eskizlar va namunalar bo'yicha tayyorlanadi. Chizma bo'lmasa, asl yoki yeyilgan detalni berish kifoya." },
      { q: "Tokarlik stanoklarida qanday materiallarga ishlov beriladi?", a: "Konstruksion va zanglamaydigan po'lat, cho'yan, latun, bronza va alyuminiy qotishmalari. Kesish rejimlari material va aniqlik hamda sirt tozaligi talablariga qarab tanlanadi." },
      { q: "CNC da tokarlik ishlovi nima uchun kerak?", a: "CNC stanoklar yuqori aniqlik va takrorlanuvchanlik beradi: partiyadagi barcha detallar o'lcham va sirt sifati bo'yicha bir xil chiqadi. Bu seriyali ishlab chiqarish va mas'uliyatli uzellar uchun muhim." },
      { q: "Bitta detalga buyurtma olasizmi?", a: "Ha, detallar donalab ham, partiyalab ham tayyorlanadi. O'lchamlar chiqishda nazorat qilinadi, tayyor buyumlar Toshkent va butun O'zbekiston bo'ylab yetkaziladi." },
    ],
  },
  welding: {
    ru: [
      { q: "Какие металлоконструкции изготавливает MKM Metal?", a: "Фермы, балки, колонны и каркасы зданий, ограждения, ворота, лестницы, площадки и навесы, ёмкости, баки и бункеры, закладные детали, кронштейны и опорные конструкции, а также нестандартные металлоизделия." },
      { q: "Какие виды сварки используются?", a: "Полуавтоматическая сварка MIG/MAG — для конструкционной стали, она даёт прочный шов при высокой производительности. Аргоновая сварка TIG — для нержавеющей стали и алюминия, где нужен аккуратный и герметичный шов." },
      { q: "Можно ли заказать металлоконструкцию без чертежа?", a: "Да, конструкции изготавливают по чертежам заказчика или разрабатывают конструктив под задачу. Достаточно описать назначение, размеры и нагрузки." },
      { q: "Делаете ли вы антикоррозийную обработку готовых конструкций?", a: "Да, после сварки изделия можно оцинковать или покрасить. Цинкование и порошковая окраска выполняются в рамках того же заказа." },
      { q: "Есть ли доставка и монтаж металлоконструкций?", a: "Да, MKM Metal выполняет полный цикл — от чертежа до доставки и монтажа на объекте по всему Узбекистану. Берут и небольшие заказы, и крупные партии для строительных, промышленных и нефтегазовых объектов." },
    ],
    uz: [
      { q: "MKM Metal qanday metall konstruksiyalarni tayyorlaydi?", a: "Fermalar, balkalar, ustunlar va bino karkaslari, to'siqlar, darvozalar, zinapoyalar, maydonchalar va ayvonlar, idishlar, baklar va bunkerlar, qo'yma detallar, kronshteynlar va tayanch konstruksiyalar, shuningdek nostandart metall buyumlar." },
      { q: "Payvandlashning qanday turlari qo'llaniladi?", a: "Yarim avtomatik MIG/MAG payvandlash — konstruksion po'lat uchun, u yuqori unumdorlikda mustahkam chok beradi. Argonli TIG payvandlash — zanglamaydigan po'lat va alyuminiy uchun, bu yerda toza va germetik chok kerak." },
      { q: "Chizmasiz metall konstruksiyaga buyurtma bersa bo'ladimi?", a: "Ha, konstruksiyalar buyurtmachi chizmalari bo'yicha tayyorlanadi yoki vazifaga qarab konstruktiv ishlab chiqiladi. Vazifasi, o'lchamlari va yuklamalarini tasvirlab berish kifoya." },
      { q: "Tayyor konstruksiyalarga korroziyaga qarshi ishlov berasizmi?", a: "Ha, payvandlashdan keyin buyumlarni sinklash yoki bo'yash mumkin. Sinklash va kukunli bo'yash o'sha buyurtma doirasida bajariladi." },
      { q: "Metall konstruksiyalarni yetkazib berish va montaj qilish bormi?", a: "Ha, MKM Metal to'liq siklni bajaradi — chizmadan butun O'zbekiston bo'ylab obyektga yetkazib berish va montajgacha. Kichik buyurtmalar ham, qurilish, sanoat va neft-gaz obyektlari uchun yirik partiyalar ham olinadi." },
    ],
  },
};

export const sectorFaq: Record<string, FaqSet> = {
  "neftegazovaya-promyshlennost": {
    ru: [
      { q: "Какой металлопрокат нужен для нефтегазовой отрасли?", a: "Основа — трубы: насосно-компрессорные НКТ по ГОСТ 633-80, обсадные по ГОСТ 632-80, бесшовные и трубы в антикоррозионной изоляции. К ним добавляют запорную арматуру, фланцы, отводы и специальные стали, стойкие к давлению и агрессивным средам." },
      { q: "Чем отличаются трубы НКТ от обсадных?", a: "Обсадные трубы укрепляют стенки скважины и остаются в ней на весь срок эксплуатации. Трубы НКТ спускают внутрь обсадной колонны, по ним поднимают нефть и газ или закачивают жидкость в пласт." },
      { q: "По каким стандартам поставляется продукция для нефтегаза?", a: "Продукция поставляется по стандартам ГОСТ и API, номер стандарта указан в карточке каждого товара. Партии сопровождаются документами о качестве." },
      { q: "Можно ли заказать комплект для обустройства месторождения?", a: "Да, MKM Metal собирает поставку по спецификации: трубы, детали трубопровода, запорную арматуру и спецстали. Отправьте перечень через форму «Запросить КП»." },
      { q: "Есть ли доставка на удалённые объекты в регионах?", a: "Да, MKM Metal доставляет продукцию по Ташкенту и во все регионы Узбекистана. Условия доставки рассчитывают под объём и адрес объекта." },
    ],
    uz: [
      { q: "Neft-gaz sohasi uchun qanday metall prokat kerak?", a: "Asosiysi — quvurlar: ГОСТ 633-80 bo'yicha nasos-kompressor NKT quvurlari, ГОСТ 632-80 bo'yicha obsad quvurlari, choksiz va korroziyaga qarshi izolyatsiyali quvurlar. Ularga zaporli armatura, flanetslar, burilmalar va bosim hamda agressiv muhitga chidamli maxsus po'latlar qo'shiladi." },
      { q: "NKT quvurlari obsad quvurlaridan nimasi bilan farq qiladi?", a: "Obsad quvurlari quduq devorlarini mustahkamlaydi va butun ekspluatatsiya davomida unda qoladi. NKT quvurlari obsad kolonnasi ichiga tushiriladi, ular orqali neft va gaz ko'tariladi yoki qatlamga suyuqlik haydaladi." },
      { q: "Neft-gaz mahsulotlari qaysi standartlar bo'yicha yetkazib beriladi?", a: "Mahsulotlar GOST va API standartlari bo'yicha yetkaziladi, standart raqami har bir mahsulot kartochkasida ko'rsatilgan. Partiyalar sifat hujjatlari bilan birga keladi." },
      { q: "Konni jihozlash uchun to'plam buyurtma qilsa bo'ladimi?", a: "Ha, MKM Metal spetsifikatsiya bo'yicha yetkazib berishni yig'adi: quvurlar, quvur detallari, zaporli armatura va maxsus po'latlar. Ro'yxatni «Tijorat taklifini so'rash» shakli orqali yuboring." },
      { q: "Viloyatlardagi uzoq obyektlarga yetkazib berish bormi?", a: "Ha, MKM Metal mahsulotni Toshkent bo'ylab va O'zbekistonning barcha viloyatlariga yetkazib beradi. Yetkazib berish shartlari hajm va obyekt manziliga qarab hisoblanadi." },
    ],
  },
  stroitelstvo: {
    ru: [
      { q: "Какой металлопрокат используют в строительстве?", a: "Для каркасов и перекрытий — двутавровую балку, швеллер и уголок, для ограждений и лёгких конструкций — профильную трубу, для кровли и обшивки — лист и профнастил, для армирования бетона — арматуру и вязальную проволоку." },
      { q: "Что выбрать для перекрытия: балку или швеллер?", a: "Двутавровая балка по ГОСТ 8239-89 лучше работает на изгиб и подходит для перекрытий с большими пролётами. Швеллер по ГОСТ 8240-97 удобнее для обвязки, лестниц и элементов, которые крепятся к стене. Профиль подбирают по расчёту нагрузки." },
      { q: "Какой профнастил выбрать для кровли и забора?", a: "Для заборов и стен подходит оцинкованный или крашеный профнастил по ГОСТ 24045-2016. Крашеный дольше сохраняет вид и лучше защищён от коррозии, двухсторонняя окраска — для мест, где видны обе стороны листа." },
      { q: "Можно ли заказать металл сразу на весь объект?", a: "Да, MKM Metal комплектует строительные объекты по спецификации — от металла для фундамента до кровли. Пришлите перечень через форму «Запросить КП» или позвоните по телефону +998 78 333 33 78." },
      { q: "Изготавливаете ли вы металлоконструкции для стройки?", a: "Да, помимо поставки металла MKM Metal изготавливает металлоконструкции по чертежам: фермы, колонны, каркасы, лестницы и навесы, с цинкованием или окраской и доставкой на объект." },
    ],
    uz: [
      { q: "Qurilishda qanday metall prokat ishlatiladi?", a: "Karkaslar va ora yopmalar uchun — ikki tavrli balka, shveller va burchak, to'siqlar va yengil konstruksiyalar uchun — profil quvur, tom va qoplama uchun — varaq va profnastil, betonni armaturalash uchun — armatura va bog'lash simi." },
      { q: "Ora yopma uchun nimani tanlash kerak: balka yoki shveller?", a: "ГОСТ 8239-89 bo'yicha ikki tavrli balka egilishga yaxshiroq ishlaydi va katta oraliqli ora yopmalar uchun mos. ГОСТ 8240-97 bo'yicha shveller bog'lama, zinapoyalar va devorga mahkamlanadigan elementlar uchun qulayroq. Profil yuklama hisobi bo'yicha tanlanadi." },
      { q: "Tom va devor uchun qanday profnastil tanlash kerak?", a: "Devorlar va to'siqlar uchun ГОСТ 24045-2016 bo'yicha ruxlangan yoki bo'yalgan profnastil mos. Bo'yalgani ko'rinishini uzoqroq saqlaydi va korroziyadan yaxshiroq himoyalangan, ikki tomonlama bo'yalgani — varaqning ikkala tomoni ko'rinadigan joylar uchun." },
      { q: "Butun obyekt uchun metallni birdaniga buyurtma qilsa bo'ladimi?", a: "Ha, MKM Metal qurilish obyektlarini spetsifikatsiya bo'yicha jihozlaydi — poydevordan tomgacha. Ro'yxatni «Tijorat taklifini so'rash» shakli orqali yuboring yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling." },
      { q: "Qurilish uchun metall konstruksiyalar tayyorlaysizmi?", a: "Ha, metall yetkazib berishdan tashqari MKM Metal chizmalar bo'yicha metall konstruksiyalar tayyorlaydi: fermalar, ustunlar, karkaslar, zinapoyalar va ayvonlar, sinklash yoki bo'yash va obyektga yetkazib berish bilan." },
    ],
  },
  mashinostroenie: {
    ru: [
      { q: "Какой металл нужен машиностроительному производству?", a: "Круг и квадрат под механическую обработку, конструкционная углеродистая и легированная сталь, инструментальная, подшипниковая и рессорно-пружинная сталь, а также цветные металлы — медь, латунь, бронза и алюминий." },
      { q: "Какую сталь выбрать для валов и шестерён?", a: "Обычно берут конструкционную легированную сталь 40Х, 30ХГСА, 38ХА по ГОСТ 4543-2016 или качественную углеродистую сталь 35 и 45 по ГОСТ 1050-2013. Марку выбирают по нагрузке и режиму термообработки." },
      { q: "Из какой стали делают подшипники?", a: "Кольца, шарики и ролики подшипников качения изготавливают из специальных хромистых подшипниковых сталей по ГОСТ 801-78 — они отличаются высокой твёрдостью и износостойкостью." },
      { q: "Можно ли сразу заказать токарную обработку заготовки?", a: "Да, MKM Metal выполняет токарную обработку на универсальных станках и станках с ЧПУ: изготавливает валы, втулки, фланцы и штуцеры по чертежам и образцам." },
      { q: "Как подобрать аналог марки стали по ГОСТ, ASTM или DIN?", a: "Специалисты MKM Metal подбирают марку и аналоги по стандартам ГОСТ, ASTM и DIN под задачу. Пришлите требования через форму «Запросить КП» или позвоните по телефону +998 78 333 33 78." },
    ],
    uz: [
      { q: "Mashinasozlik ishlab chiqarishiga qanday metall kerak?", a: "Mexanik ishlov uchun doira va kvadrat, konstruksion uglerodli va legirlangan po'lat, asbobsozlik, podshipnik va ressora-prujina po'lati, shuningdek rangli metallar — mis, latun, bronza va alyuminiy." },
      { q: "Vallar va tishli g'ildiraklar uchun qanday po'lat tanlash kerak?", a: "Odatda ГОСТ 4543-2016 bo'yicha 40Х, 30ХГСА, 38ХА konstruksion legirlangan po'lat yoki ГОСТ 1050-2013 bo'yicha 35 va 45 sifatli uglerodli po'lat olinadi. Marka yuklama va termik ishlov rejimiga qarab tanlanadi." },
      { q: "Podshipniklar qanday po'latdan tayyorlanadi?", a: "Dumalash podshipniklarining halqalari, sharchalari va roliklari ГОСТ 801-78 bo'yicha maxsus xromli podshipnik po'latlaridan tayyorlanadi — ular yuqori qattiqlik va yeyilishga chidamliligi bilan ajralib turadi." },
      { q: "Zagotovkaga tokarlik ishlovini birdaniga buyurtma qilsa bo'ladimi?", a: "Ha, MKM Metal universal va CNC stanoklarda tokarlik ishlovini bajaradi: chizmalar va namunalar bo'yicha vallar, vtulkalar, flanetslar va shtutserlar tayyorlaydi." },
      { q: "GOST, ASTM yoki DIN bo'yicha po'lat markasi analogini qanday tanlash mumkin?", a: "MKM Metal mutaxassislari vazifaga qarab GOST, ASTM va DIN standartlari bo'yicha marka va analoglarni tanlaydi. Talablarni «Tijorat taklifini so'rash» shakli orqali yuboring yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling." },
    ],
  },
  elektroseti: {
    ru: [
      { q: "Какая продукция нужна для строительства электросетей?", a: "Силовые кабели ВВГ, ВВГнг и АВВГ, самонесущие провода СИП для воздушных линий, неизолированный провод АС, а также метизы и металлоконструкции опор и креплений." },
      { q: "Какой провод выбрать для воздушной линии 0,4 кВ?", a: "Для воздушных линий 0,4 кВ применяют самонесущий изолированный провод СИП-2 по ГОСТ 31946-2012. Для ответвлений от линии к зданиям используют СИП-4, для линий 6–35 кВ — СИП-3." },
      { q: "Где применяется неизолированный провод АС?", a: "Провод АС из алюминиевых проволок со стальным сердечником по ГОСТ 839-2019 используют на воздушных линиях электропередачи: сталь даёт механическую прочность, алюминий — проводимость." },
      { q: "Какой кабель взять для прокладки внутри зданий?", a: "Для внутренних сетей обычно используют медный кабель ВВГ или ВВГнг по ГОСТ 31996-2012. Индекс «нг» означает, что кабель не распространяет горение — его выбирают для общественных зданий и групповой прокладки." },
      { q: "Как заказать кабель и провод для объекта энергетики?", a: "Укажите марки, сечения и метраж в форме «Запросить КП» или позвоните по телефону +998 78 333 33 78. MKM Metal подготовит предложение и доставит продукцию по Ташкенту и регионам Узбекистана." },
    ],
    uz: [
      { q: "Elektr tarmoqlarini qurish uchun qanday mahsulotlar kerak?", a: "VVG, VVGng va AVVG kuch kabellari, havo liniyalari uchun o'zini ko'taruvchi SIP simlari, izolyatsiyasiz AS simi, shuningdek tayanchlar va mahkamlashlar uchun metizlar va metall konstruksiyalar." },
      { q: "0,4 kV havo liniyasi uchun qanday sim tanlash kerak?", a: "0,4 kV havo liniyalari uchun ГОСТ 31946-2012 bo'yicha o'zini ko'taruvchi izolyatsiyalangan SIP-2 simi qo'llaniladi. Liniyadan binolarga tarmoqlanish uchun SIP-4, 6–35 kV liniyalar uchun esa SIP-3 ishlatiladi." },
      { q: "Izolyatsiyasiz AS simi qayerda qo'llaniladi?", a: "ГОСТ 839-2019 bo'yicha po'lat o'zakli alyuminiy simlardan iborat AS simi havo elektr uzatish liniyalarida ishlatiladi: po'lat mexanik mustahkamlik, alyuminiy esa o'tkazuvchanlik beradi." },
      { q: "Bino ichida yotqizish uchun qanday kabel olish kerak?", a: "Ichki tarmoqlar uchun odatda ГОСТ 31996-2012 bo'yicha VVG yoki VVGng mis kabeli ishlatiladi. «ng» indeksi kabel yonishni tarqatmasligini bildiradi — u jamoat binolari va guruhli yotqizish uchun tanlanadi." },
      { q: "Energetika obyekti uchun kabel va simni qanday buyurtma qilish mumkin?", a: "Marka, kesim va metrajni «Tijorat taklifini so'rash» shaklida ko'rsating yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling. MKM Metal taklif tayyorlaydi va mahsulotni Toshkent hamda O'zbekiston viloyatlariga yetkazib beradi." },
    ],
  },
  promyshlennost: {
    ru: [
      { q: "Какой металлопрокат закупают промышленные предприятия?", a: "Сортовой и листовой прокат под обработку и сборку, трубы и детали трубопровода, запорную арматуру, специальные стали и сплавы, сварочные материалы и метизы — всё это MKM Metal поставляет по одной спецификации." },
      { q: "Можно ли закупать у одного поставщика сразу несколько групп товаров?", a: "Да, в каталоге MKM Metal более 100 наименований в 8 категориях — от чёрного и нержавеющего проката до кабеля и металлургического сырья. Это позволяет закрыть заявку предприятия одной поставкой." },
      { q: "Подойдёт ли металл для ремонта оборудования?", a: "Да, для ремонта подбирают марку стали по ГОСТ, ASTM или DIN под исходную деталь. Если нужна сразу готовая деталь, MKM Metal может изготовить её на токарных станках по образцу." },
      { q: "Поставляете ли вы сырьё для литейного производства?", a: "Да, в каталоге ферросплавы, чушки алюминия, бронзы, латуни, цинка и свинца, баббиты, графитированные электроды и металлургический кокс." },
      { q: "Как получить коммерческое предложение для предприятия?", a: "Отправьте спецификацию через форму «Запросить КП» или позвоните по телефону +998 78 333 33 78. MKM Metal подготовит предложение и организует доставку по Ташкенту и Узбекистану." },
    ],
    uz: [
      { q: "Sanoat korxonalari qanday metall prokat sotib oladi?", a: "Ishlov berish va yig'ish uchun navli va varaq prokat, quvurlar va quvur detallari, zaporli armatura, maxsus po'latlar va qotishmalar, payvandlash materiallari va metizlar — bularning barchasini MKM Metal bitta spetsifikatsiya bo'yicha yetkazib beradi." },
      { q: "Bir yetkazib beruvchidan bir nechta mahsulot guruhini sotib olsa bo'ladimi?", a: "Ha, MKM Metal katalogida 8 toifada 100 dan ortiq nom bor — qora va zanglamaydigan prokatdan kabel va metallurgiya xomashyosigacha. Bu korxona arizasini bitta yetkazib berish bilan yopish imkonini beradi." },
      { q: "Metall uskunani ta'mirlash uchun mos keladimi?", a: "Ha, ta'mirlash uchun po'lat markasi asl detalga qarab GOST, ASTM yoki DIN bo'yicha tanlanadi. Agar tayyor detal kerak bo'lsa, MKM Metal uni namuna bo'yicha tokarlik stanoklarida tayyorlashi mumkin." },
      { q: "Quyish ishlab chiqarishi uchun xomashyo yetkazib berasizmi?", a: "Ha, katalogda ferroqotishmalar, alyuminiy, bronza, latun, rux va qo'rg'oshin quymalari, babbitlar, grafitlangan elektrodlar va metallurgiya koksi bor." },
      { q: "Korxona uchun tijorat taklifini qanday olish mumkin?", a: "Spetsifikatsiyani «Tijorat taklifini so'rash» shakli orqali yuboring yoki +998 78 333 33 78 raqamiga qo'ng'iroq qiling. MKM Metal taklif tayyorlaydi va Toshkent hamda O'zbekiston bo'ylab yetkazib berishni tashkil qiladi." },
    ],
  },
};
