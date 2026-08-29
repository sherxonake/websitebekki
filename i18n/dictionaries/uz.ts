import type { Dictionary } from "@/i18n/dictionary-types";

const dictionary = {
  header: {
    warehouse: "Ombor · Toshkent",
    nationwideDelivery: "Butun Oʻzbekiston boʻylab yetkazib berish",
    onlineCatalog: "Onlayn katalog · 24/7",
    primaryNavigationLabel: "Asosiy navigatsiya",
    mobileNavigationLabel: "Mobil navigatsiya",
    openCatalogLabel: "Katalogni ochish",
    openMenuLabel: "Menyuni ochish",
    catalogCta: "Katalog",
    languageSwitcherLabel: "Tilni tanlash",
    switchToRussian: "Saytni rus tiliga oʻtkazish",
    switchToUzbek: "Saytni oʻzbek tiliga oʻtkazish",
    navigation: {
      catalog: "Katalog",
      business: "Biznes uchun",
      delivery: "Yetkazib berish",
      service: "Servis",
    },
  },
  footer: {
    description:
      "Uy, biznes va professional sport zallari uchun fitnes uskunalari. Butun Oʻzbekiston boʻylab yetkazib beramiz.",
    navigationHeading: "Navigatsiya",
    nextStepHeading: "Keyingi qadam",
    selectEquipment: "Uskunani tanlash",
    location: "Toshkent · Oʻzbekiston",
    nationwideWork: "Toshkent · Butun mamlakat boʻylab ishlaymiz",
    navigation: {
      catalog: "Katalog",
      business: "Biznes uchun",
      delivery: "Yetkazib berish",
      service: "Servis",
    },
  },
  common: {
    home: "Bosh sahifaga",
    homeAriaLabel: "ZETA.UZ — bosh sahifaga",
    catalog: "Katalog",
    cart: "Savat",
    currencySuffix: "soʻm",
    siteTitle: "ZETA.UZ — butun Oʻzbekiston boʻylab fitnes uskunalari",
    siteDescription:
      "Uy, biznes va professional sport zallari uchun fitnes uskunalari. Toshkentdagi katta ombor, butun Oʻzbekiston boʻylab yetkazib berish, oʻrnatish va servis.",
    socialDescription:
      "Toshkentdagi ombor. Butun mamlakat boʻylab tanlash, yetkazib berish, oʻrnatish va servis.",
    socialImageAlt: "ZETA.UZ — Toshkent omboridagi fitnes uskunalari",
    keywords: [
      "Oʻzbekistonda fitnes uskunalari",
      "Toshkent trenajyorlari",
      "sport zali uskunalari",
      "ZETA.UZ",
    ],
  },
} as const satisfies Dictionary;

export default dictionary;
