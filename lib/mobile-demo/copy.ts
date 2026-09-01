import { localeCode, type Locale } from "@/i18n/config";
import { DEMO_LEAD_STATUS } from "@/lib/demo-leads/types";
import {
  MOBILE_PRODUCT_GROUP,
  type MobileDemoCopy,
} from "@/lib/mobile-demo/types";

const russianCopy: MobileDemoCopy = {
  meta: {
    title: "Мобильное приложение — интерактивный макет",
    description:
      "Кликабельный макет будущего приложения ZETA.UZ: каталог, подборка, демо-запрос и сценарий статуса.",
  },
  shell: {
    prototypeLabel: "ZETA / MOBILE CONCEPT 01",
    presentationTitle: "Один каталог. Два устройства.",
    presentationText:
      "Клиентский путь будущего приложения ZETA.UZ для iPhone и Android — от выбора техники до понятного статуса обращения.",
    flowLabel: "Кликабельный маршрут",
    platformLabel: "Оболочка устройства",
    localeLabel: "Язык макета",
    demoNote:
      "Интерактивный макет: демо-заявки сохраняются только в реестре этого браузера. В ZETA ничего не отправляется; реальный заказ и оплата не создаются.",
    reset: "Начать сначала",
    devicePreview: "Интерактивный экран приложения",
    flowSteps: [
      "Главная",
      "Каталог",
      "Товар",
      "Подборка",
      "Демо-запрос",
      "Статус",
    ],
  },
  common: {
    back: "Назад",
    open: "Открыть",
    add: "Добавить",
    added: "В подборке",
    remove: "Убрать",
    continue: "Продолжить",
    priceAvailabilityPending: "Цена и наличие уточняются",
    selectionCount: "В подборке",
    demoBadge: "Демо",
    demoNotice: "Локальное демо: в ZETA ничего не отправляется",
  },
  nav: {
    label: "Основные разделы приложения",
    home: "Главная",
    catalog: "Каталог",
    selection: "Подборка",
    status: "Статус",
  },
  home: {
    eyebrow: "ТЕХНИКА / УЗБЕКИСТАН",
    title: "Вся техника",
    titleAccent: "в одном месте",
    intro:
      "Бытовая, профессиональная и спортивная техника в каталоге ZETA.UZ — с поставками по всему Узбекистану.",
    primaryCta: "Открыть каталог",
    secondaryCta: "Моя подборка",
    featuredTitle: "Выбор для старта",
    featuredNote: "Без неподтверждённых цен и остатков",
    sourceTotalLabel: "моделей подготовлено",
    coverageTitle: "Весь Узбекистан",
    coverageText: "Единый клиентский маршрут для всех регионов.",
    serviceTitle: "Будущий сервис",
    serviceText: "Консультации и сопровождение после подключения CRM и колл-центра.",
    sportTitle: "Спорт и фитнес",
    sportText: "Модели добавим после поступления и проверки данных.",
    comingSoon: "Скоро",
    skuZero: "0 моделей в демо",
  },
  catalog: {
    eyebrow: "01 / SAFE CATALOG",
    title: "Каталог",
    intro: "На экране — безопасная выборка моделей из подготовленного каталога.",
    filterLabel: "Направление каталога",
    resultLabel: "моделей в демо",
    filters: {
      [MOBILE_PRODUCT_GROUP.ALL]: "Все",
      [MOBILE_PRODUCT_GROUP.APPLIANCES]: "Для дома",
      [MOBILE_PRODUCT_GROUP.CLEANING]: "Уборка",
    },
  },
  product: {
    eyebrow: "02 / PRODUCT",
    modelLabel: "Модель",
    categoryLabel: "Категория",
    commercialTitle: "Коммерческие данные",
    commercialText:
      "После подключения колл-центра оператор сможет подтвердить цену, наличие, доставку, оплату и условия.",
    selectionCta: "Добавить в подборку",
    openSelection: "Перейти в подборку",
  },
  selection: {
    eyebrow: "03 / SELECTION",
    title: "Подборка",
    intro: "Соберите технику для одной консультации ZETA.",
    emptyTitle: "Подборка пока пуста",
    emptyText: "Откройте каталог и добавьте подходящие модели.",
    emptyCta: "Выбрать технику",
    requestCta: "Перейти к демо-запросу",
    localOnly: "Подборка хранится в памяти этой вкладки. После подтверждения создаётся только локальная демо-заявка.",
  },
  request: {
    eyebrow: "04 / DEMO REQUEST",
    title: "Запрос консультации",
    intro: "Так будет выглядеть короткий шаг перед связью с колл-центром ZETA.",
    audienceLabel: "Сценарий",
    audienceHome: "Для дома",
    audienceBusiness: "Для бизнеса",
    contactLabel: "Контактные данные",
    contactValue: "Не собираются в демо",
    regionLabel: "Регион и адрес",
    regionValue: "Не запрашиваются в демо",
    commercialLabel: "Цена и наличие",
    commercialValue: "Будет уточнять оператор",
    cta: "Сохранить локальную демо-заявку",
    submitNotice:
      "Нажатие сохранит демо-заявку только в реестре этого браузера. В ZETA ничего не отправится; заказ и оплата не создаются.",
    saveError:
      "Не удалось сохранить демо-заявку в хранилище этого браузера. Подборка не удалена; разрешите локальное хранение и попробуйте снова.",
  },
  status: {
    eyebrow: "05 / STATUS",
    title: "Локальный статус",
    intro: "Статус этой демо-заявки обновляется из локального CRM-реестра браузера.",
    idleValue: "Локальная демо-заявка ещё не создана",
    unavailableValue: "Демо-заявка недоступна в этом браузере",
    localIdLabel: "ID локальной демо-заявки",
    localIdIdle: "Ещё не создан",
    localIdUnavailable: "Недоступен в этом браузере",
    notOrder: "Не отправлено в ZETA",
    paymentNotice: "Это не реальный заказ; заказ и оплата не создавались.",
    registryNotice:
      "Сохранено только в демо-реестре этого браузера. Данные не отправлены в ZETA и недоступны на другом устройстве.",
    unavailableNotice:
      "В URL указан локальный demo-ID, но соответствующей заявки нет в реестре этого браузера. Она могла быть создана в другом браузере или удалена из локального реестра.",
    currentLabel: "Текущий локальный статус",
    statusLabels: {
      [DEMO_LEAD_STATUS.NEW]: "Новая демо-заявка",
      [DEMO_LEAD_STATUS.CONTACT]: "Контакт — демо-этап",
      [DEMO_LEAD_STATUS.REQUEST_CONFIRMATION]: "Подтверждение запроса",
      [DEMO_LEAD_STATUS.AVAILABILITY_CHECK]: "Проверка наличия",
      [DEMO_LEAD_STATUS.DELIVERY_ALIGNMENT]: "Согласование доставки",
      [DEMO_LEAD_STATUS.COMPLETE]: "Демо завершено",
    },
    restart: "Вернуться в каталог",
  },
  announcement: {
    screenChanged: "Открыт экран",
    added: "Модель добавлена в локальную подборку",
    removed: "Модель удалена из локальной подборки",
    reset: "Демо начато сначала",
    requestSaved: "Локальная демо-заявка сохранена в этом браузере и не отправлена в ZETA.",
    requestSaveFailed:
      "Локальная демо-заявка не сохранена. Подборка осталась без изменений.",
  },
};

const uzbekCopy: MobileDemoCopy = {
  meta: {
    title: "Mobil ilova — interaktiv maket",
    description:
      "ZETA.UZ bo‘lajak ilovasining bosiladigan maketi: katalog, tanlov, demo-so‘rov va holat ssenariysi.",
  },
  shell: {
    prototypeLabel: "ZETA / MOBILE CONCEPT 01",
    presentationTitle: "Bitta katalog. Ikki qurilma.",
    presentationText:
      "iPhone va Android uchun bo‘lajak ZETA.UZ ilovasidagi mijoz yo‘li — texnika tanlashdan murojaat holatigacha.",
    flowLabel: "Bosiladigan yo‘nalish",
    platformLabel: "Qurilma qobig‘i",
    localeLabel: "Maket tili",
    demoNote:
      "Interaktiv maket: demo-murojaatlar faqat shu brauzer reyestrida saqlanadi. ZETA’ga hech narsa yuborilmaydi; haqiqiy buyurtma va to‘lov yaratilmaydi.",
    reset: "Boshidan boshlash",
    devicePreview: "Ilovaning interaktiv ekrani",
    flowSteps: [
      "Bosh sahifa",
      "Katalog",
      "Mahsulot",
      "Tanlov",
      "Demo-so‘rov",
      "Holat",
    ],
  },
  common: {
    back: "Orqaga",
    open: "Ochish",
    add: "Qo‘shish",
    added: "Tanlovda",
    remove: "Olib tashlash",
    continue: "Davom etish",
    priceAvailabilityPending: "Narx va mavjudlik aniqlanmoqda",
    selectionCount: "Tanlovda",
    demoBadge: "Demo",
    demoNotice: "Mahalliy demo: ZETA’ga hech narsa yuborilmaydi",
  },
  nav: {
    label: "Ilovaning asosiy bo‘limlari",
    home: "Bosh sahifa",
    catalog: "Katalog",
    selection: "Tanlov",
    status: "Holat",
  },
  home: {
    eyebrow: "TEXNIKA / O‘ZBEKISTON",
    title: "Barcha texnika",
    titleAccent: "bir joyda",
    intro:
      "ZETA.UZ katalogidagi maishiy, professional va sport texnikasi — butun O‘zbekiston bo‘ylab ta’minot bilan.",
    primaryCta: "Katalogni ochish",
    secondaryCta: "Mening tanlovim",
    featuredTitle: "Boshlash uchun tanlov",
    featuredNote: "Tasdiqlanmagan narx va qoldiqsiz",
    sourceTotalLabel: "ta model tayyorlangan",
    coverageTitle: "Butun O‘zbekiston",
    coverageText: "Barcha hududlar uchun yagona mijoz yo‘li.",
    serviceTitle: "Bo‘lajak servis",
    serviceText: "CRM va koll-markaz ulangach maslahat hamda kuzatuv.",
    sportTitle: "Sport va fitnes",
    sportText: "Modellar kelib, ma’lumotlar tekshirilgach qo‘shiladi.",
    comingSoon: "Tez orada",
    skuZero: "Demoda 0 ta model",
  },
  catalog: {
    eyebrow: "01 / SAFE CATALOG",
    title: "Katalog",
    intro: "Ekranda tayyorlangan katalogdan xavfsiz model tanlovi ko‘rsatiladi.",
    filterLabel: "Katalog yo‘nalishi",
    resultLabel: "ta demo model",
    filters: {
      [MOBILE_PRODUCT_GROUP.ALL]: "Barchasi",
      [MOBILE_PRODUCT_GROUP.APPLIANCES]: "Uy uchun",
      [MOBILE_PRODUCT_GROUP.CLEANING]: "Tozalash",
    },
  },
  product: {
    eyebrow: "02 / PRODUCT",
    modelLabel: "Model",
    categoryLabel: "Toifa",
    commercialTitle: "Tijorat ma’lumotlari",
    commercialText:
      "Koll-markaz ulangach operator narx, mavjudlik, yetkazib berish, to‘lov va shartlarni tasdiqlay oladi.",
    selectionCta: "Tanlovga qo‘shish",
    openSelection: "Tanlovga o‘tish",
  },
  selection: {
    eyebrow: "03 / SELECTION",
    title: "Tanlov",
    intro: "Bitta ZETA maslahati uchun texnikani jamlang.",
    emptyTitle: "Tanlov hozircha bo‘sh",
    emptyText: "Katalogni oching va mos modellarni qo‘shing.",
    emptyCta: "Texnika tanlash",
    requestCta: "Demo-so‘rovga o‘tish",
    localOnly: "Tanlov shu oynaning xotirasida turadi. Tasdiqlangach faqat mahalliy demo-murojaat yaratiladi.",
  },
  request: {
    eyebrow: "04 / DEMO REQUEST",
    title: "Maslahat so‘rovi",
    intro: "ZETA koll-markazi bilan bog‘lanishdan oldingi qisqa qadam shunday ko‘rinadi.",
    audienceLabel: "Ssenariy",
    audienceHome: "Uy uchun",
    audienceBusiness: "Biznes uchun",
    contactLabel: "Aloqa ma’lumotlari",
    contactValue: "Demoda yig‘ilmaydi",
    regionLabel: "Hudud va manzil",
    regionValue: "Demoda so‘ralmaydi",
    commercialLabel: "Narx va mavjudlik",
    commercialValue: "Operator keyin aniqlaydi",
    cta: "Mahalliy demo-murojaatni saqlash",
    submitNotice:
      "Bosish demo-murojaatni faqat shu brauzer reyestrida saqlaydi. ZETA’ga hech narsa yuborilmaydi; buyurtma va to‘lov yaratilmaydi.",
    saveError:
      "Demo-murojaatni ushbu brauzer xotirasiga saqlab bo‘lmadi. Tanlov o‘chirilmagan; mahalliy saqlashga ruxsat berib, qayta urinib ko‘ring.",
  },
  status: {
    eyebrow: "05 / STATUS",
    title: "Mahalliy holat",
    intro: "Bu demo-murojaat holati brauzerdagi mahalliy CRM reyestridan yangilanadi.",
    idleValue: "Mahalliy demo-murojaat hali yaratilmagan",
    unavailableValue: "Demo-murojaat bu brauzerda mavjud emas",
    localIdLabel: "Mahalliy demo-murojaat ID si",
    localIdIdle: "Hali yaratilmagan",
    localIdUnavailable: "Bu brauzerda mavjud emas",
    notOrder: "ZETA’ga yuborilmagan",
    paymentNotice: "Bu haqiqiy buyurtma emas; buyurtma va to‘lov yaratilmagan.",
    registryNotice:
      "Faqat shu brauzerning demo-reyestrida saqlangan. Ma’lumot ZETA’ga yuborilmagan va boshqa qurilmada ko‘rinmaydi.",
    unavailableNotice:
      "URL ichida mahalliy demo-ID bor, ammo unga mos murojaat bu brauzer reyestrida topilmadi. U boshqa brauzerda yaratilgan yoki mahalliy reyestrdan o‘chirilgan bo‘lishi mumkin.",
    currentLabel: "Joriy mahalliy holat",
    statusLabels: {
      [DEMO_LEAD_STATUS.NEW]: "Yangi demo-murojaat",
      [DEMO_LEAD_STATUS.CONTACT]: "Aloqa — demo-bosqich",
      [DEMO_LEAD_STATUS.REQUEST_CONFIRMATION]: "Murojaatni tasdiqlash",
      [DEMO_LEAD_STATUS.AVAILABILITY_CHECK]: "Mavjudlikni tekshirish",
      [DEMO_LEAD_STATUS.DELIVERY_ALIGNMENT]: "Yetkazib berishni kelishish",
      [DEMO_LEAD_STATUS.COMPLETE]: "Demo yakunlandi",
    },
    restart: "Katalogga qaytish",
  },
  announcement: {
    screenChanged: "Ekran ochildi",
    added: "Model mahalliy tanlovga qo‘shildi",
    removed: "Model mahalliy tanlovdan olib tashlandi",
    reset: "Demo boshidan boshlandi",
    requestSaved: "Mahalliy demo-murojaat shu brauzerda saqlandi va ZETA’ga yuborilmadi.",
    requestSaveFailed:
      "Mahalliy demo-murojaat saqlanmadi. Tanlov o‘zgarishsiz qoldi.",
  },
};

export const mobileDemoCopy = {
  [localeCode.ru]: russianCopy,
  [localeCode.uz]: uzbekCopy,
} as const satisfies Record<Locale, MobileDemoCopy>;

export function getMobileDemoCopy(locale: Locale): MobileDemoCopy {
  return mobileDemoCopy[locale];
}
