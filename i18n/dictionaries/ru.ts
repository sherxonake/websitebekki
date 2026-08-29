import type { Dictionary } from "@/i18n/dictionary-types";

const dictionary = {
  header: {
    warehouse: "Склад · Ташкент",
    nationwideDelivery: "Доставка по всему Узбекистану",
    onlineCatalog: "Онлайн-каталог · 24/7",
    primaryNavigationLabel: "Основная навигация",
    mobileNavigationLabel: "Мобильная навигация",
    openCatalogLabel: "Открыть каталог",
    openMenuLabel: "Открыть меню",
    catalogCta: "Каталог",
    languageSwitcherLabel: "Выбор языка",
    switchToRussian: "Переключить сайт на русский язык",
    switchToUzbek: "Переключить сайт на узбекский язык",
    navigation: {
      catalog: "Каталог",
      business: "Для бизнеса",
      delivery: "Доставка",
      service: "Сервис",
    },
  },
  footer: {
    description:
      "Фитнес-оборудование для дома, бизнеса и профессиональных залов с доставкой по всему Узбекистану.",
    navigationHeading: "Навигация",
    nextStepHeading: "Следующий шаг",
    selectEquipment: "Подобрать оборудование",
    location: "Ташкент · Узбекистан",
    nationwideWork: "Ташкент · Работаем по всей стране",
    navigation: {
      catalog: "Каталог",
      business: "Для бизнеса",
      delivery: "Доставка",
      service: "Сервис",
    },
  },
  common: {
    home: "На главную",
    homeAriaLabel: "ZETA.UZ — на главную",
    catalog: "Каталог",
    cart: "Корзина",
    currencySuffix: "сум",
    siteTitle: "ZETA.UZ — фитнес-оборудование по всему Узбекистану",
    siteDescription:
      "Фитнес-оборудование для дома, бизнеса и профессиональных залов. Большой склад в Ташкенте, доставка, монтаж и сервис по всему Узбекистану.",
    socialDescription:
      "Склад в Ташкенте. Подбор, доставка, монтаж и сервис по всей стране.",
    socialImageAlt: "ZETA.UZ — фитнес-оборудование со склада в Ташкенте",
    keywords: [
      "фитнес оборудование Узбекистан",
      "тренажеры Ташкент",
      "оборудование для спортзала",
      "ZETA.UZ",
    ],
  },
} as const satisfies Dictionary;

export default dictionary;
