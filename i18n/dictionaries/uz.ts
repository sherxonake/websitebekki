import type { Dictionary } from "@/i18n/dictionary-types";

const dictionary = {
  header: {
    warehouse: "Ombor · Toshkent",
    nationwideSupply: "Butun O‘zbekiston bo‘ylab ta’minot",
    stagingCatalog: "Ishchi vitrina · 75 ta pozitsiya",
    primaryNavigationLabel: "Asosiy navigatsiya",
    mobileNavigationLabel: "Mobil navigatsiya",
    openCatalogLabel: "Katalogni ochish",
    openMenuLabel: "Menyuni ochish",
    closeMenuLabel: "Menyuni yopish",
    catalogCta: "Katalog",
    languageSwitcherLabel: "Tilni tanlash",
    switchToRussian: "Saytni rus tiliga oʻtkazish",
    switchToUzbek: "Saytni oʻzbek tiliga oʻtkazish",
    navigation: {
      catalog: "Katalog",
      appliances: "Uy uchun",
      cleaning: "Tozalash",
      business: "Biznes uchun",
      warehouse: "Ombor haqida",
      sport: "Sport",
    },
  },
  footer: {
    description:
      "Uy va biznes uchun maishiy hamda professional texnika. Toshkentdagi katta ombor va butun O‘zbekiston bo‘ylab ta’minot.",
    navigationHeading: "Navigatsiya",
    nextStepHeading: "Keyingi qadam",
    selectEquipment: "Texnika tanlovini tuzish",
    location: "Toshkent · Oʻzbekiston",
    nationwideWork: "Toshkent · Butun mamlakat boʻylab ishlaymiz",
    stagingNotice: "Katalog ko‘rib chiqish rejimida · narx va mavjudlik aniqlanmoqda",
    navigation: {
      catalog: "Katalog",
      appliances: "Uy uchun",
      cleaning: "Tozalash",
      business: "Biznes uchun",
      warehouse: "Ombor haqida",
      sport: "Sport",
    },
  },
  common: {
    home: "Bosh sahifaga",
    homeAriaLabel: "ZETA.UZ — bosh sahifaga",
    catalog: "Katalog",
    selection: "Texnika tanlovi",
    siteTitle: "ZETA.UZ — O‘zbekiston bo‘ylab uy va biznes texnikasi",
    siteDescription:
      "Samsung, Kärcher va Toshiba maishiy hamda professional texnikasi. Toshkentdagi katta ombor, O‘zbekiston bo‘ylab mijozlar va biznes uchun ta’minot.",
    socialDescription:
      "Toshkentdagi katta ombor. Butun mamlakat bo‘ylab uy va biznes uchun texnika tanlovi.",
    socialImageAlt: "ZETA.UZ — Toshkent omboridagi texnika",
    keywords: [
      "O‘zbekistonda maishiy texnika",
      "Toshkent Samsung texnikasi",
      "Kärcher O‘zbekiston",
      "biznes uchun texnika",
      "ZETA.UZ",
    ],
  },
} as const satisfies Dictionary;

export default dictionary;
