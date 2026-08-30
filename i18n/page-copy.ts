import { localeCode, type Locale } from "@/i18n/config";

interface FeatureCopy {
  title: string;
  text: string;
}

interface HomeCopy {
  eyebrow: string;
  titleTop: string;
  titleAccent: string;
  titleBottom: string;
  intro: string;
  catalogCta: string;
  businessCta: string;
  previewLabel: string;
  previewValue: string;
  previewNote: string;
  categoryEyebrow: string;
  categoryTitle: string;
  categoryText: string;
  openCategory: string;
  noSku: string;
  featuredEyebrow: string;
  featuredTitle: string;
  featuredText: string;
  allProducts: string;
  brandsEyebrow: string;
  brandsTitle: string;
  businessEyebrow: string;
  businessTitle: string;
  businessText: string;
  businessCtaText: string;
  features: readonly FeatureCopy[];
}

interface CatalogCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  stagingNotice: string;
  search: string;
  searchPlaceholder: string;
  department: string;
  category: string;
  brand: string;
  all: string;
  filters: string;
  apply: string;
  reset: string;
  results: string;
  resultCount: string;
  activeFilters: string;
  removeFilter: string;
  previous: string;
  next: string;
  page: string;
  paginationLabel: string;
  emptyTitle: string;
  emptyText: string;
  sportEmptyTitle: string;
  sportEmptyText: string;
}

interface ProductCopy {
  preview: string;
  priceStatus: string;
  draftLabel: string;
  collectionLink: string;
  category: string;
  model: string;
  brand: string;
  warehouseLabel: string;
  warehouseText: string;
  coverageLabel: string;
  coverageText: string;
  aboutEyebrow: string;
  relatedEyebrow: string;
  relatedTitle: string;
  allProducts: string;
  blockedNotice: string;
}

export interface SelectionCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  loading: string;
  emptyTitle: string;
  emptyText: string;
  openCatalog: string;
  quantity: string;
  decreaseQuantity: string;
  increaseQuantity: string;
  remove: string;
  clear: string;
  summaryTitle: string;
  summaryText: string;
  continue: string;
  resolveError: string;
}

export interface DemoFlowCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  noticeTitle: string;
  noticeText: string;
  contactLabel: string;
  contactPlaceholder: string;
  regionLabel: string;
  regionPlaceholder: string;
  commentLabel: string;
  commentPlaceholder: string;
  submit: string;
  back: string;
}

interface SuccessCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  text: string;
  notice: string;
  catalog: string;
  selection: string;
}

interface TrackCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  text: string;
  inputLabel: string;
  inputPlaceholder: string;
  button: string;
  demoResult: string;
  demoDetail: string;
  catalog: string;
}

interface NotFoundCopy {
  title: string;
  text: string;
  home: string;
}

interface PageCopy {
  home: HomeCopy;
  catalog: CatalogCopy;
  product: ProductCopy;
  selection: SelectionCopy;
  checkout: DemoFlowCopy;
  success: SuccessCopy;
  track: TrackCopy;
  notFound: NotFoundCopy;
}

const pageCopy = {
  [localeCode.ru]: {
    home: {
      eyebrow: "ZETA.UZ · Ташкент · Узбекистан",
      titleTop: "Техника,",
      titleAccent: "собранная",
      titleBottom: "в систему",
      intro: "Бытовая и профессиональная техника для дома, бизнеса и объектов. Большой склад в Ташкенте, подбор и поставки по всему Узбекистану.",
      catalogCta: "Открыть каталог",
      businessCta: "Для бизнеса",
      previewLabel: "Рабочая витрина",
      previewValue: "75 моделей",
      previewNote: "Цены и наличие появятся после подтверждения склада.",
      categoryEyebrow: "01 · Архитектура каталога",
      categoryTitle: "От кухни до профессиональной уборки",
      categoryText: "Категории выстроены под реальные задачи дома и бизнеса. Спортивное оборудование остаётся постоянным направлением ZETA.",
      openCategory: "Смотреть раздел",
      noSku: "Скоро в каталоге",
      featuredEyebrow: "02 · Пилотный каталог",
      featuredTitle: "Модели для первого просмотра",
      featuredText: "Без неподтверждённых цен, остатков, фотографий и условий.",
      allProducts: "Все 75 моделей",
      brandsEyebrow: "03 · Производители",
      brandsTitle: "Оригинальные бренды. Единый сервис ZETA.",
      businessEyebrow: "04 · B2B и оптовые поставки",
      businessTitle: "Один запрос — комплект техники для объекта",
      businessText: "Соберём предварительный перечень для офиса, гостиницы, магазина, клининга или жилого проекта. Колл-центр и CRM подключим на следующих этапах.",
      businessCtaText: "Собрать подбор",
      features: [
        { title: "Большой склад", text: "Операционная база проекта находится в Ташкенте." },
        { title: "Весь Узбекистан", text: "Работаем с частными и корпоративными клиентами по всей стране." },
        { title: "Единый подбор", text: "Дом, бизнес, клининг и спорт — в одной системе категорий." },
      ],
    },
    catalog: {
      metaTitle: "Каталог техники",
      metaDescription: "Рабочий каталог бытовой и профессиональной техники ZETA.UZ.",
      eyebrow: "Каталог · рабочая витрина",
      title: "Техника по задаче",
      intro: "Ищите по модели, бренду или разделу. Все позиции доступны для предварительного подбора.",
      stagingNotice: "Цены, наличие и коммерческие условия пока не опубликованы и уточняются отдельно.",
      search: "Поиск",
      searchPlaceholder: "Бренд или модель",
      department: "Направление",
      category: "Категория",
      brand: "Бренд",
      all: "Все",
      filters: "Фильтры каталога",
      apply: "Применить",
      reset: "Сбросить",
      results: "Результаты",
      resultCount: "позиций",
      activeFilters: "Активные фильтры",
      removeFilter: "Убрать фильтр",
      previous: "Назад",
      next: "Дальше",
      page: "Страница",
      paginationLabel: "Навигация по страницам каталога",
      emptyTitle: "По этому запросу моделей нет",
      emptyText: "Сбросьте часть фильтров или вернитесь ко всему каталогу.",
      sportEmptyTitle: "Спортивная техника остаётся в ZETA",
      sportEmptyText: "Раздел уже заложен в структуру. Первые тренажёры добавим после поступления и проверки данных.",
    },
    product: {
      preview: "Предпросмотр",
      priceStatus: "Цена и наличие уточняются",
      draftLabel: "Черновое название поставщика",
      collectionLink: "Открыть подбор",
      category: "Категория",
      model: "Модель",
      brand: "Производитель",
      warehouseLabel: "Склад проекта",
      warehouseText: "Ташкент",
      coverageLabel: "География",
      coverageText: "Весь Узбекистан",
      aboutEyebrow: "Карточка · предварительные данные",
      relatedEyebrow: "Похожие модели",
      relatedTitle: "Продолжить просмотр",
      allProducts: "Весь каталог",
      blockedNotice: "Страница не индексируется до подтверждения карточки, цены, наличия и прав на материалы.",
    },
    selection: {
      metaTitle: "Подбор техники",
      metaDescription: "Предварительный подбор техники ZETA.UZ.",
      eyebrow: "Рабочий подбор",
      title: "Техника для вашего запроса",
      intro: "Соберите список моделей. Стоимость и наличие будут уточняться отдельно после запуска CRM и склада.",
      loading: "Проверяем выбранные модели…",
      emptyTitle: "Подбор пока пуст",
      emptyText: "Добавьте модели из каталога — цены для этого не нужны.",
      openCatalog: "Открыть каталог",
      quantity: "Количество",
      decreaseQuantity: "Уменьшить количество",
      increaseQuantity: "Увеличить количество",
      remove: "Удалить",
      clear: "Очистить подбор",
      summaryTitle: "Что будет дальше",
      summaryText: "Это демонстрация будущего запроса менеджеру. Сейчас данные не отправляются и не сохраняются.",
      continue: "Перейти к демо-запросу",
      resolveError: "Не удалось обновить подбор. Попробуйте ещё раз.",
    },
    checkout: {
      metaTitle: "Демо-запрос",
      metaDescription: "Демонстрация будущей заявки ZETA.UZ без отправки данных.",
      eyebrow: "Staging · ничего не отправляется",
      title: "Запрос на подбор",
      noticeTitle: "Это демонстрационный экран",
      noticeText: "Введённые данные остаются только в текущей вкладке, не отправляются менеджеру и не сохраняются.",
      contactLabel: "Как к вам обращаться",
      contactPlaceholder: "Например, Бекзод",
      regionLabel: "Город или область",
      regionPlaceholder: "Например, Самарканд",
      commentLabel: "Задача",
      commentPlaceholder: "Дом, офис, гостиница, клининг…",
      submit: "Показать финальный экран",
      back: "Вернуться в подбор",
    },
    success: {
      metaTitle: "Демо завершено",
      metaDescription: "Финальный демонстрационный экран ZETA.UZ.",
      eyebrow: "Демонстрация завершена",
      title: "Запрос не отправлен",
      text: "Вы прошли будущий путь клиента. После подключения CRM здесь появится подтверждение реальной заявки.",
      notice: "Номер заказа не создан, оплата не проводилась, данные не сохранялись.",
      catalog: "Вернуться в каталог",
      selection: "Открыть подбор",
    },
    track: {
      metaTitle: "Демо отслеживания",
      metaDescription: "Демонстрация будущего отслеживания заявки ZETA.UZ.",
      eyebrow: "Будущий личный кабинет",
      title: "Отслеживание пока не подключено",
      text: "После запуска CRM и ERP клиент сможет видеть подтверждение, комплектацию и движение реальной заявки.",
      inputLabel: "Номер заявки",
      inputPlaceholder: "Например, ZT-0000",
      button: "Недоступно в демо",
      demoResult: "Демо-режим",
      demoDetail: "Заявки ещё не создаются и статусы не обновляются.",
      catalog: "Вернуться в каталог",
    },
    notFound: { title: "Страница не найдена", text: "Возможно, модель ещё не вошла в рабочую витрину.", home: "На главную" },
  },
  [localeCode.uz]: {
    home: {
      eyebrow: "ZETA.UZ · Toshkent · O‘zbekiston",
      titleTop: "Texnika,",
      titleAccent: "yagona",
      titleBottom: "tizimda",
      intro: "Uy, biznes va obyektlar uchun maishiy hamda professional texnika. Toshkentdagi katta ombor, tanlov va butun O‘zbekiston bo‘ylab ta’minot.",
      catalogCta: "Katalogni ochish",
      businessCta: "Biznes uchun",
      previewLabel: "Ishchi vitrina",
      previewValue: "75 ta model",
      previewNote: "Narx va mavjudlik ombor tasdig‘idan keyin chiqadi.",
      categoryEyebrow: "01 · Katalog arxitekturasi",
      categoryTitle: "Oshxonadan professional tozalashgacha",
      categoryText: "Kategoriyalar uy va biznesning real vazifalari bo‘yicha tuzilgan. Sport uskunalari ZETA’ning doimiy yo‘nalishi bo‘lib qoladi.",
      openCategory: "Bo‘limni ko‘rish",
      noSku: "Tez orada katalogda",
      featuredEyebrow: "02 · Pilot katalog",
      featuredTitle: "Birinchi ko‘rib chiqish uchun modellar",
      featuredText: "Tasdiqlanmagan narx, qoldiq, surat va shartlarsiz.",
      allProducts: "75 ta modelning barchasi",
      brandsEyebrow: "03 · Ishlab chiqaruvchilar",
      brandsTitle: "Asl brendlar. Yagona ZETA xizmati.",
      businessEyebrow: "04 · B2B va ulgurji ta’minot",
      businessTitle: "Bitta so‘rov — obyekt uchun texnika to‘plami",
      businessText: "Ofis, mehmonxona, do‘kon, klining yoki turar joy loyihasi uchun dastlabki ro‘yxat tuzamiz. Koll-markaz va CRM keyingi bosqichlarda ulanadi.",
      businessCtaText: "Tanlov tuzish",
      features: [
        { title: "Katta ombor", text: "Loyihaning operatsion bazasi Toshkentda joylashgan." },
        { title: "Butun O‘zbekiston", text: "Mamlakat bo‘ylab xususiy va korporativ mijozlar bilan ishlaymiz." },
        { title: "Yagona tanlov", text: "Uy, biznes, tozalash va sport — bitta kategoriya tizimida." },
      ],
    },
    catalog: {
      metaTitle: "Texnika katalogi",
      metaDescription: "ZETA.UZ maishiy va professional texnikasining ishchi katalogi.",
      eyebrow: "Katalog · ishchi vitrina",
      title: "Vazifaga mos texnika",
      intro: "Model, brend yoki bo‘lim bo‘yicha qidiring. Barcha pozitsiyalar dastlabki tanlov uchun ochiq.",
      stagingNotice: "Narx, mavjudlik va tijorat shartlari hozircha e’lon qilinmagan va alohida aniqlanadi.",
      search: "Qidiruv",
      searchPlaceholder: "Brend yoki model",
      department: "Yo‘nalish",
      category: "Kategoriya",
      brand: "Brend",
      all: "Barchasi",
      filters: "Katalog filtrlari",
      apply: "Qo‘llash",
      reset: "Tozalash",
      results: "Natijalar",
      resultCount: "ta pozitsiya",
      activeFilters: "Faol filtrlar",
      removeFilter: "Filtrni olib tashlash",
      previous: "Orqaga",
      next: "Keyingi",
      page: "Sahifa",
      paginationLabel: "Katalog sahifalari navigatsiyasi",
      emptyTitle: "Bu so‘rov bo‘yicha model yo‘q",
      emptyText: "Filtrlarning bir qismini tozalang yoki to‘liq katalogga qayting.",
      sportEmptyTitle: "Sport texnikasi ZETA tarkibida qoladi",
      sportEmptyText: "Bo‘lim tuzilmaga kiritilgan. Birinchi trenajyorlar kelib, ma’lumotlar tekshirilgach qo‘shiladi.",
    },
    product: {
      preview: "Ko‘rib chiqish",
      priceStatus: "Narx va mavjudlik aniqlanmoqda",
      draftLabel: "Yetkazib beruvchining qoralama nomi",
      collectionLink: "Tanlovni ochish",
      category: "Kategoriya",
      model: "Model",
      brand: "Ishlab chiqaruvchi",
      warehouseLabel: "Loyiha ombori",
      warehouseText: "Toshkent",
      coverageLabel: "Hudud",
      coverageText: "Butun O‘zbekiston",
      aboutEyebrow: "Kartochka · dastlabki ma’lumotlar",
      relatedEyebrow: "O‘xshash modellar",
      relatedTitle: "Ko‘rishni davom ettirish",
      allProducts: "To‘liq katalog",
      blockedNotice: "Kartochka, narx, mavjudlik va materiallarga huquq tasdiqlanmaguncha sahifa indekslanmaydi.",
    },
    selection: {
      metaTitle: "Texnika tanlovi",
      metaDescription: "ZETA.UZ texnikasining dastlabki tanlovi.",
      eyebrow: "Ishchi tanlov",
      title: "So‘rovingiz uchun texnika",
      intro: "Modellar ro‘yxatini tuzing. Narx va mavjudlik CRM hamda ombor ishga tushgach alohida aniqlanadi.",
      loading: "Tanlangan modellar tekshirilmoqda…",
      emptyTitle: "Tanlov hozircha bo‘sh",
      emptyText: "Katalogdan modellar qo‘shing — buning uchun narx kerak emas.",
      openCatalog: "Katalogni ochish",
      quantity: "Miqdor",
      decreaseQuantity: "Miqdorni kamaytirish",
      increaseQuantity: "Miqdorni oshirish",
      remove: "Olib tashlash",
      clear: "Tanlovni tozalash",
      summaryTitle: "Keyin nima bo‘ladi",
      summaryText: "Bu kelajakdagi menejer so‘rovining namoyishi. Hozir ma’lumotlar yuborilmaydi va saqlanmaydi.",
      continue: "Demo-so‘rovga o‘tish",
      resolveError: "Tanlovni yangilab bo‘lmadi. Yana urinib ko‘ring.",
    },
    checkout: {
      metaTitle: "Demo-so‘rov",
      metaDescription: "Ma’lumot yuborilmaydigan ZETA.UZ kelajakdagi ariza namoyishi.",
      eyebrow: "Staging · hech narsa yuborilmaydi",
      title: "Texnika tanlash so‘rovi",
      noticeTitle: "Bu namoyish ekrani",
      noticeText: "Kiritilgan ma’lumotlar faqat joriy oynada qoladi, menejerga yuborilmaydi va saqlanmaydi.",
      contactLabel: "Sizga qanday murojaat qilaylik",
      contactPlaceholder: "Masalan, Bekzod",
      regionLabel: "Shahar yoki viloyat",
      regionPlaceholder: "Masalan, Samarqand",
      commentLabel: "Vazifa",
      commentPlaceholder: "Uy, ofis, mehmonxona, klining…",
      submit: "Yakuniy ekranni ko‘rsatish",
      back: "Tanlovga qaytish",
    },
    success: {
      metaTitle: "Demo yakunlandi",
      metaDescription: "ZETA.UZ yakuniy namoyish ekrani.",
      eyebrow: "Namoyish yakunlandi",
      title: "So‘rov yuborilmadi",
      text: "Siz kelajakdagi mijoz yo‘lidan o‘tdingiz. CRM ulangach bu yerda haqiqiy ariza tasdig‘i paydo bo‘ladi.",
      notice: "Buyurtma raqami yaratilmagan, to‘lov qilinmagan, ma’lumotlar saqlanmagan.",
      catalog: "Katalogga qaytish",
      selection: "Tanlovni ochish",
    },
    track: {
      metaTitle: "Kuzatuv demosi",
      metaDescription: "ZETA.UZ kelajakdagi ariza kuzatuvi namoyishi.",
      eyebrow: "Kelajakdagi shaxsiy kabinet",
      title: "Kuzatuv hali ulanmagan",
      text: "CRM va ERP ishga tushgach mijoz haqiqiy arizaning tasdig‘i, jamlanishi va harakatini ko‘ra oladi.",
      inputLabel: "Ariza raqami",
      inputPlaceholder: "Masalan, ZT-0000",
      button: "Demoda ishlamaydi",
      demoResult: "Demo rejimi",
      demoDetail: "Arizalar hali yaratilmaydi va statuslar yangilanmaydi.",
      catalog: "Katalogga qaytish",
    },
    notFound: { title: "Sahifa topilmadi", text: "Ehtimol, model hali ishchi vitrinaga kiritilmagan.", home: "Bosh sahifaga" },
  },
} as const satisfies Record<Locale, PageCopy>;

export function getPageCopy(locale: Locale): PageCopy {
  return pageCopy[locale];
}
