import { localeCode, type Locale } from "@/i18n/config";
import type {
  DemoLeadAudience,
  DemoLeadRegionCode,
  DemoLeadStatus,
  DemoLeadUseCase,
} from "@/lib/demo-leads/types";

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
  audienceLabel: string;
  audienceOptions: readonly DemoFlowOptionCopy<DemoLeadAudience>[];
  useCaseLabel: string;
  useCaseOptions: readonly DemoFlowOptionCopy<DemoLeadUseCase>[];
  regionLabel: string;
  regionPlaceholder: string;
  regionOptions: readonly DemoFlowOptionCopy<DemoLeadRegionCode>[];
  errorTitle: string;
  resolveError: string;
  createError: string;
  tooManyLinesError: string;
  submit: string;
  back: string;
}

interface DemoFlowOptionCopy<TValue extends string> {
  value: TValue;
  label: string;
}

export interface SuccessCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  text: string;
  notice: string;
  localBadge: string;
  requestLabel: string;
  statusLabel: string;
  statusLabels: Record<DemoLeadStatus, string>;
  missingTitle: string;
  missingText: string;
  tracking: string;
  crm: string;
  catalog: string;
  selection: string;
}

export interface TrackCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  text: string;
  inputLabel: string;
  inputPlaceholder: string;
  button: string;
  idleTitle: string;
  idleDetail: string;
  demoResult: string;
  demoDetail: string;
  localBadge: string;
  requestLabel: string;
  currentStatusLabel: string;
  historyTitle: string;
  historyEmpty: string;
  unknownTitle: string;
  unknownText: string;
  actorCustomer: string;
  actorOperator: string;
  statusLabels: Record<DemoLeadStatus, string>;
  audienceLabels: Record<DemoLeadAudience, string>;
  useCaseLabels: Record<DemoLeadUseCase, string>;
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
      intro: "Соберите список моделей. Выбор хранится только в этом браузере; стоимость и наличие пока не подтверждены.",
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
      summaryText: "Ничего не отправляется наружу. После подтверждения параметров будет создана локальная демо-заявка только для этого браузера.",
      continue: "Создать локальную демо-заявку",
      resolveError: "Не удалось обновить подбор. Попробуйте ещё раз.",
    },
    checkout: {
      metaTitle: "Демо-запрос",
      metaDescription: "Демонстрация будущей заявки ZETA.UZ без отправки данных.",
      eyebrow: "Staging · ничего не отправляется",
      title: "Запрос на подбор",
      noticeTitle: "Локальная демонстрация",
      noticeText: "Заявка сохранится только в этом браузере для показа сайта и CRM. Контакты, цены, остатки и оплата не собираются.",
      audienceLabel: "Для кого подбор",
      audienceOptions: [
        { value: "private", label: "Для дома" },
        { value: "business", label: "Для бизнеса" },
      ],
      useCaseLabel: "Задача",
      useCaseOptions: [
        { value: "home", label: "Дом" },
        { value: "office", label: "Офис" },
        { value: "hotel", label: "Гостиница" },
        { value: "retail", label: "Магазин" },
        { value: "cleaning", label: "Клининг" },
        { value: "sport", label: "Спорт" },
        { value: "other", label: "Другая задача" },
      ],
      regionLabel: "Регион — необязательно",
      regionPlaceholder: "Не указывать регион",
      regionOptions: [
        { value: "UZ-AN", label: "Андижанская область" },
        { value: "UZ-BU", label: "Бухарская область" },
        { value: "UZ-FA", label: "Ферганская область" },
        { value: "UZ-JI", label: "Джизакская область" },
        { value: "UZ-NG", label: "Наманганская область" },
        { value: "UZ-NW", label: "Навоийская область" },
        { value: "UZ-QA", label: "Кашкадарьинская область" },
        { value: "UZ-QR", label: "Республика Каракалпакстан" },
        { value: "UZ-SA", label: "Самаркандская область" },
        { value: "UZ-SI", label: "Сырдарьинская область" },
        { value: "UZ-SU", label: "Сурхандарьинская область" },
        { value: "UZ-TK", label: "Город Ташкент" },
        { value: "UZ-TO", label: "Ташкентская область" },
        { value: "UZ-XO", label: "Хорезмская область" },
      ],
      errorTitle: "Заявка не создана",
      resolveError: "Не удалось проверить выбранные модели. Подбор сохранён — попробуйте ещё раз.",
      createError: "Не удалось сохранить локальную демо-заявку. Подбор не очищен.",
      tooManyLinesError: "Для одной демо-заявки можно выбрать не более 12 разных моделей.",
      submit: "Создать локальную демо-заявку",
      back: "Вернуться в подбор",
    },
    success: {
      metaTitle: "Локальная демо-заявка",
      metaDescription: "Подтверждение локальной демо-заявки ZETA.UZ.",
      eyebrow: "Локальный сценарий создан",
      title: "Демо-заявка готова",
      text: "Заявка появилась в демонстрационном центре продаж этого браузера и получила локальную историю.",
      notice: "Это не реальный заказ: заявка не отправлена наружу, менеджер не уведомлён, цена и наличие не подтверждены, оплата не проводилась.",
      localBadge: "Только этот браузер",
      requestLabel: "Номер демо-заявки",
      statusLabel: "Статус",
      statusLabels: {
        new: "Новая",
        contact: "Связаться",
        "request-confirmation": "Подтвердить запрос",
        "availability-check": "Проверить наличие",
        "delivery-alignment": "Согласовать доставку",
        complete: "Завершена",
      },
      missingTitle: "Демо-заявка не найдена",
      missingText: "Она могла быть создана в другом браузере или локальные данные были очищены.",
      tracking: "Открыть отслеживание",
      crm: "Показать в демо-CRM",
      catalog: "Вернуться в каталог",
      selection: "Открыть подбор",
    },
    track: {
      metaTitle: "Отслеживание локальной заявки",
      metaDescription: "Локальная история демо-заявки ZETA.UZ.",
      eyebrow: "Локальная история",
      title: "Отслеживание демо-заявки",
      text: "Введите локальный номер. Здесь отображаются только события, действительно сохранённые в этом браузере.",
      inputLabel: "Номер демо-заявки",
      inputPlaceholder: "DEMO-LOCAL-LEAD-…",
      button: "Найти заявку",
      idleTitle: "Введите локальный номер",
      idleDetail: "Номер начинается с DEMO-LOCAL-LEAD и доступен только в браузере, где была создана заявка.",
      demoResult: "Заявка найдена",
      demoDetail: "Это локальная демонстрация без внешней отправки, реального заказа и оплаты.",
      localBadge: "Только этот браузер",
      requestLabel: "Демо-заявка",
      currentStatusLabel: "Текущий статус",
      historyTitle: "История изменений",
      historyEmpty: "История ещё не создана.",
      unknownTitle: "Локальная заявка не найдена",
      unknownText: "Проверьте номер. Данные из другого браузера или устройства здесь недоступны.",
      actorCustomer: "Клиентский демо-сценарий",
      actorOperator: "Демо-оператор D-01",
      statusLabels: {
        new: "Новая",
        contact: "Связаться",
        "request-confirmation": "Подтвердить запрос",
        "availability-check": "Проверить наличие",
        "delivery-alignment": "Согласовать доставку",
        complete: "Завершена",
      },
      audienceLabels: { private: "Для дома", business: "Для бизнеса" },
      useCaseLabels: {
        home: "Дом",
        office: "Офис",
        hotel: "Гостиница",
        retail: "Магазин",
        cleaning: "Клининг",
        sport: "Спорт",
        other: "Другая задача",
      },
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
      intro: "Modellar ro‘yxatini tuzing. Tanlov faqat shu brauzerda saqlanadi; narx va mavjudlik hali tasdiqlanmagan.",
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
      summaryText: "Hech narsa tashqariga yuborilmaydi. Parametrlar tasdiqlangach faqat shu brauzer uchun mahalliy demo-ariza yaratiladi.",
      continue: "Mahalliy demo-ariza yaratish",
      resolveError: "Tanlovni yangilab bo‘lmadi. Yana urinib ko‘ring.",
    },
    checkout: {
      metaTitle: "Demo-so‘rov",
      metaDescription: "Ma’lumot yuborilmaydigan ZETA.UZ kelajakdagi ariza namoyishi.",
      eyebrow: "Staging · hech narsa yuborilmaydi",
      title: "Texnika tanlash so‘rovi",
      noticeTitle: "Mahalliy namoyish",
      noticeText: "Ariza sayt va CRM namoyishi uchun faqat shu brauzerda saqlanadi. Kontakt, narx, qoldiq va to‘lov ma’lumotlari yig‘ilmaydi.",
      audienceLabel: "Tanlov kim uchun",
      audienceOptions: [
        { value: "private", label: "Uy uchun" },
        { value: "business", label: "Biznes uchun" },
      ],
      useCaseLabel: "Vazifa",
      useCaseOptions: [
        { value: "home", label: "Uy" },
        { value: "office", label: "Ofis" },
        { value: "hotel", label: "Mehmonxona" },
        { value: "retail", label: "Do‘kon" },
        { value: "cleaning", label: "Klining" },
        { value: "sport", label: "Sport" },
        { value: "other", label: "Boshqa vazifa" },
      ],
      regionLabel: "Hudud — ixtiyoriy",
      regionPlaceholder: "Hududni ko‘rsatmaslik",
      regionOptions: [
        { value: "UZ-AN", label: "Andijon viloyati" },
        { value: "UZ-BU", label: "Buxoro viloyati" },
        { value: "UZ-FA", label: "Farg‘ona viloyati" },
        { value: "UZ-JI", label: "Jizzax viloyati" },
        { value: "UZ-NG", label: "Namangan viloyati" },
        { value: "UZ-NW", label: "Navoiy viloyati" },
        { value: "UZ-QA", label: "Qashqadaryo viloyati" },
        { value: "UZ-QR", label: "Qoraqalpog‘iston Respublikasi" },
        { value: "UZ-SA", label: "Samarqand viloyati" },
        { value: "UZ-SI", label: "Sirdaryo viloyati" },
        { value: "UZ-SU", label: "Surxondaryo viloyati" },
        { value: "UZ-TK", label: "Toshkent shahri" },
        { value: "UZ-TO", label: "Toshkent viloyati" },
        { value: "UZ-XO", label: "Xorazm viloyati" },
      ],
      errorTitle: "Ariza yaratilmadi",
      resolveError: "Tanlangan modellarni tekshirib bo‘lmadi. Tanlov saqlandi — yana urinib ko‘ring.",
      createError: "Mahalliy demo-arizani saqlab bo‘lmadi. Tanlov tozalanmadi.",
      tooManyLinesError: "Bitta demo-arizaga ko‘pi bilan 12 xil model tanlash mumkin.",
      submit: "Mahalliy demo-ariza yaratish",
      back: "Tanlovga qaytish",
    },
    success: {
      metaTitle: "Mahalliy demo-ariza",
      metaDescription: "ZETA.UZ mahalliy demo-arizasi tasdig‘i.",
      eyebrow: "Mahalliy ssenariy yaratildi",
      title: "Demo-ariza tayyor",
      text: "Ariza shu brauzerdagi namoyish savdo markazida paydo bo‘ldi va mahalliy tarix oldi.",
      notice: "Bu haqiqiy buyurtma emas: ariza tashqariga yuborilmadi, menejerga xabar berilmadi, narx va mavjudlik tasdiqlanmadi, to‘lov qilinmadi.",
      localBadge: "Faqat shu brauzerda",
      requestLabel: "Demo-ariza raqami",
      statusLabel: "Holat",
      statusLabels: {
        new: "Yangi",
        contact: "Bog‘lanish",
        "request-confirmation": "So‘rovni tasdiqlash",
        "availability-check": "Mavjudlikni tekshirish",
        "delivery-alignment": "Yetkazishni kelishish",
        complete: "Yakunlangan",
      },
      missingTitle: "Demo-ariza topilmadi",
      missingText: "U boshqa brauzerda yaratilgan yoki mahalliy ma’lumotlar tozalangan bo‘lishi mumkin.",
      tracking: "Kuzatuvni ochish",
      crm: "Demo-CRMda ko‘rsatish",
      catalog: "Katalogga qaytish",
      selection: "Tanlovni ochish",
    },
    track: {
      metaTitle: "Mahalliy arizani kuzatish",
      metaDescription: "ZETA.UZ demo-arizasining mahalliy tarixi.",
      eyebrow: "Mahalliy tarix",
      title: "Demo-arizani kuzatish",
      text: "Mahalliy raqamni kiriting. Bu yerda faqat shu brauzerda haqiqatda saqlangan hodisalar ko‘rsatiladi.",
      inputLabel: "Demo-ariza raqami",
      inputPlaceholder: "DEMO-LOCAL-LEAD-…",
      button: "Arizani topish",
      idleTitle: "Mahalliy raqamni kiriting",
      idleDetail: "Raqam DEMO-LOCAL-LEAD bilan boshlanadi va faqat ariza yaratilgan brauzerda mavjud.",
      demoResult: "Ariza topildi",
      demoDetail: "Bu tashqi yuborishsiz, haqiqiy buyurtmasiz va to‘lovsiz mahalliy namoyish.",
      localBadge: "Faqat shu brauzerda",
      requestLabel: "Demo-ariza",
      currentStatusLabel: "Joriy holat",
      historyTitle: "O‘zgarishlar tarixi",
      historyEmpty: "Tarix hali yaratilmagan.",
      unknownTitle: "Mahalliy ariza topilmadi",
      unknownText: "Raqamni tekshiring. Boshqa brauzer yoki qurilmadagi ma’lumotlar bu yerda mavjud emas.",
      actorCustomer: "Mijoz demo-ssenariysi",
      actorOperator: "Demo-operator D-01",
      statusLabels: {
        new: "Yangi",
        contact: "Bog‘lanish",
        "request-confirmation": "So‘rovni tasdiqlash",
        "availability-check": "Mavjudlikni tekshirish",
        "delivery-alignment": "Yetkazishni kelishish",
        complete: "Yakunlangan",
      },
      audienceLabels: { private: "Uy uchun", business: "Biznes uchun" },
      useCaseLabels: {
        home: "Uy",
        office: "Ofis",
        hotel: "Mehmonxona",
        retail: "Do‘kon",
        cleaning: "Klining",
        sport: "Sport",
        other: "Boshqa vazifa",
      },
      catalog: "Katalogga qaytish",
    },
    notFound: { title: "Sahifa topilmadi", text: "Ehtimol, model hali ishchi vitrinaga kiritilmagan.", home: "Bosh sahifaga" },
  },
} as const satisfies Record<Locale, PageCopy>;

export function getPageCopy(locale: Locale): PageCopy {
  return pageCopy[locale];
}
