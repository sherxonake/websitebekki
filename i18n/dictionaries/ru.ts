import type { Dictionary } from "@/i18n/dictionary-types";

const dictionary = {
  header: {
    warehouse: "Склад · Ташкент",
    nationwideSupply: "Поставки по всему Узбекистану",
    stagingCatalog: "Рабочая витрина · 75 позиций",
    primaryNavigationLabel: "Основная навигация",
    mobileNavigationLabel: "Мобильная навигация",
    openCatalogLabel: "Открыть каталог",
    openMenuLabel: "Открыть меню",
    closeMenuLabel: "Закрыть меню",
    catalogCta: "Каталог",
    languageSwitcherLabel: "Выбор языка",
    switchToRussian: "Переключить сайт на русский язык",
    switchToUzbek: "Переключить сайт на узбекский язык",
    navigation: {
      catalog: "Каталог",
      appliances: "Для дома",
      cleaning: "Уборка",
      business: "Для бизнеса",
      warehouse: "О складе",
      sport: "Спорт",
    },
  },
  footer: {
    description:
      "Бытовая и профессиональная техника для дома и бизнеса. Большой склад в Ташкенте и поставки по всему Узбекистану.",
    navigationHeading: "Навигация",
    nextStepHeading: "Следующий шаг",
    selectEquipment: "Собрать подбор",
    location: "Ташкент · Узбекистан",
    nationwideWork: "Ташкент · Работаем по всей стране",
    stagingNotice: "Предпросмотр каталога · цены и наличие уточняются",
    navigation: {
      catalog: "Каталог",
      appliances: "Для дома",
      cleaning: "Уборка",
      business: "Для бизнеса",
      warehouse: "О складе",
      sport: "Спорт",
    },
  },
  common: {
    home: "На главную",
    homeAriaLabel: "ZETA.UZ — на главную",
    catalog: "Каталог",
    selection: "Подбор техники",
    siteTitle: "ZETA.UZ — техника для дома и бизнеса по Узбекистану",
    siteDescription:
      "Бытовая и профессиональная техника Samsung, Kärcher и Toshiba. Большой склад в Ташкенте, поставки для клиентов и бизнеса по всему Узбекистану.",
    socialDescription:
      "Большой склад в Ташкенте. Подбор техники для дома и бизнеса по всей стране.",
    socialImageAlt: "ZETA.UZ — техника со склада в Ташкенте",
    keywords: [
      "бытовая техника Узбекистан",
      "техника Samsung Ташкент",
      "Kärcher Узбекистан",
      "техника для бизнеса",
      "ZETA.UZ",
    ],
  },
} as const satisfies Dictionary;

export default dictionary;
