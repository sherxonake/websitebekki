import { localeCode, type Locale } from "@/i18n/config";

export const productCategory = {
  cardio: "cardio",
  strength: "strength",
} as const;

export type ProductCategory = (typeof productCategory)[keyof typeof productCategory];

export interface ProductSpec {
  label: string;
  value: string;
}

interface ProductCore {
  id: string;
  slug: string;
  sku: string;
  brand: string;
  model: string;
  category: ProductCategory;
  price: number;
  image: string;
}

interface ProductTranslation {
  name: string;
  categoryLabel: string;
  imageAlt: string;
  summary: string;
  description: string;
  stockLabel: string;
  badge: string;
  specs: readonly ProductSpec[];
  features: readonly string[];
}

export interface Product extends ProductCore, ProductTranslation {}

const productCores = [
  {
    id: "zt-run-pro",
    slug: "zt-run-pro",
    sku: "ZT-CR-001",
    brand: "ZETA",
    model: "ZETA RUN PRO",
    category: productCategory.cardio,
    price: 24_900_000,
    image: "/products/zeta-run-pro-v2.png",
  },
  {
    id: "zt-ellipse-e8",
    slug: "zt-ellipse-e8",
    sku: "ZT-CR-008",
    brand: "ZETA",
    model: "ZETA ELLIPSE E8",
    category: productCategory.cardio,
    price: 18_500_000,
    image: "/products/zeta-ellipse-e8-v2.png",
  },
  {
    id: "zt-station-x5",
    slug: "zt-station-x5",
    sku: "ZT-ST-005",
    brand: "ZETA",
    model: "ZETA STATION X5",
    category: productCategory.strength,
    price: 32_900_000,
    image: "/products/zeta-station-x5-v2.png",
  },
] as const satisfies readonly ProductCore[];

export type ProductId = (typeof productCores)[number]["id"];

const productTranslations = {
  [localeCode.ru]: {
    "zt-run-pro": {
      name: "Беговая дорожка",
      categoryLabel: "Кардио",
      imageAlt: "Профессиональная беговая дорожка ZETA RUN PRO",
      summary: "Мощная дорожка для регулярных тренировок дома и в фитнес-пространстве.",
      description:
        "ZETA RUN PRO — флагманская беговая дорожка стартовой витрины ZETA.UZ. Конструкция рассчитана на интенсивные тренировки, а широкое полотно помогает сохранять естественный шаг.",
      stockLabel: "В наличии на складе в Ташкенте",
      badge: "В наличии",
      specs: [
        { label: "Скорость", value: "до 22 км/ч" },
        { label: "Полотно", value: "150 × 52 см" },
        { label: "Класс", value: "профессиональный" },
        { label: "Доставка", value: "по Узбекистану" },
      ],
      features: [
        "Подбор места и консультация перед заказом",
        "Доставка и монтаж по согласованному адресу",
        "Сервисное сопровождение после запуска",
      ],
    },
    "zt-ellipse-e8": {
      name: "Эллиптический тренажёр",
      categoryLabel: "Кардио",
      imageAlt: "Профессиональный эллиптический тренажёр ZETA ELLIPSE E8",
      summary: "Плавная кардионагрузка для дома, студии или коммерческого зала.",
      description:
        "ZETA ELLIPSE E8 подходит для равномерной кардионагрузки без резких ударов на суставы. Коммерческая рама и устойчивое основание рассчитаны на регулярное использование.",
      stockLabel: "В наличии на складе в Ташкенте",
      badge: "В наличии",
      specs: [
        { label: "Назначение", value: "кардиотренировка" },
        { label: "Нагрузка", value: "плавная" },
        { label: "Класс", value: "коммерческий" },
        { label: "Монтаж", value: "командой ZETA" },
      ],
      features: [
        "Подходит для домашнего и коммерческого использования",
        "Комплексная доставка по регионам страны",
        "Консультация по размещению в тренировочной зоне",
      ],
    },
    "zt-station-x5": {
      name: "Силовая станция",
      categoryLabel: "Силовые",
      imageAlt: "Многофункциональная силовая станция ZETA STATION X5",
      summary: "Многофункциональная станция для полноценной силовой зоны.",
      description:
        "ZETA STATION X5 объединяет основные силовые упражнения в одной устойчивой конструкции. Подходит для частного пространства, корпоративного зала или фитнес-клуба.",
      stockLabel: "В наличии на складе в Ташкенте",
      badge: "В наличии",
      specs: [
        { label: "Формат", value: "мультистанция" },
        { label: "Зона", value: "всё тело" },
        { label: "Класс", value: "профессиональный" },
        { label: "Установка", value: "под ключ" },
      ],
      features: [
        "Проверка габаритов помещения до поставки",
        "Профессиональная сборка и установка",
        "Можно включить в комплексное оснащение зала",
      ],
    },
  },
  [localeCode.uz]: {
    "zt-run-pro": {
      name: "Yugurish yoʻlakchasi",
      categoryLabel: "Kardio",
      imageAlt: "Professional ZETA RUN PRO yugurish yoʻlakchasi",
      summary: "Uyda va fitnes maydonida muntazam mashgʻulotlar uchun kuchli yugurish yoʻlakchasi.",
      description:
        "ZETA RUN PRO — ZETA.UZ boshlangʻich vitrinasining flagman yugurish yoʻlakchasi. Mustahkam konstruksiya intensiv mashgʻulotlarga moʻljallangan, keng yugurish tasmasi esa tabiiy qadamni saqlashga yordam beradi.",
      stockLabel: "Toshkentdagi omborda mavjud",
      badge: "Mavjud",
      specs: [
        { label: "Tezlik", value: "22 km/soatgacha" },
        { label: "Yugurish tasmasi", value: "150 × 52 sm" },
        { label: "Toifa", value: "professional" },
        { label: "Yetkazib berish", value: "Oʻzbekiston boʻylab" },
      ],
      features: [
        "Buyurtmadan oldin joy tanlash va maslahat",
        "Kelishilgan manzilga yetkazib berish va oʻrnatish",
        "Ishga tushirilgandan keyingi servis xizmati",
      ],
    },
    "zt-ellipse-e8": {
      name: "Elliptik trenajyor",
      categoryLabel: "Kardio",
      imageAlt: "Professional ZETA ELLIPSE E8 elliptik trenajyori",
      summary: "Uy, studiya yoki tijoriy sport zali uchun ravon kardio yuklama.",
      description:
        "ZETA ELLIPSE E8 boʻgʻimlarga keskin zarba bermasdan bir maromdagi kardio yuklama uchun mos. Tijoriy darajadagi rama va barqaror asos muntazam foydalanishga moʻljallangan.",
      stockLabel: "Toshkentdagi omborda mavjud",
      badge: "Mavjud",
      specs: [
        { label: "Maqsad", value: "kardio mashgʻuloti" },
        { label: "Yuklama", value: "ravon" },
        { label: "Toifa", value: "tijoriy" },
        { label: "Oʻrnatish", value: "ZETA jamoasi tomonidan" },
      ],
      features: [
        "Uyda va tijoriy maqsadda foydalanish uchun mos",
        "Mamlakat hududlariga kompleks yetkazib berish",
        "Mashgʻulot zonasida joylashtirish boʻyicha maslahat",
      ],
    },
    "zt-station-x5": {
      name: "Kuch stansiyasi",
      categoryLabel: "Kuch trenajyorlari",
      imageAlt: "Koʻp funksiyali ZETA STATION X5 kuch stansiyasi",
      summary: "Toʻliq kuch mashqlari zonasi uchun koʻp funksiyali stansiya.",
      description:
        "ZETA STATION X5 asosiy kuch mashqlarini bitta mustahkam konstruksiyada birlashtiradi. Xususiy mashgʻulot xonasi, korporativ sport zali yoki fitnes-klub uchun mos.",
      stockLabel: "Toshkentdagi omborda mavjud",
      badge: "Mavjud",
      specs: [
        { label: "Format", value: "multistansiya" },
        { label: "Zona", value: "butun tana" },
        { label: "Toifa", value: "professional" },
        { label: "Oʻrnatish", value: "toʻliq tayyor holda" },
      ],
      features: [
        "Yetkazib berishdan oldin xona oʻlchamlarini tekshirish",
        "Professional yigʻish va oʻrnatish",
        "Sport zalini kompleks jihozlash tarkibiga qoʻshish mumkin",
      ],
    },
  },
} as const satisfies Record<Locale, Record<ProductId, ProductTranslation>>;

const priceFormatters = {
  [localeCode.ru]: new Intl.NumberFormat("ru-RU"),
  [localeCode.uz]: new Intl.NumberFormat("uz-Latn-UZ"),
} satisfies Record<Locale, Intl.NumberFormat>;

const currencyLabels = {
  [localeCode.ru]: "сум",
  [localeCode.uz]: "soʻm",
} as const satisfies Record<Locale, string>;

function localizeProduct(
  productCore: (typeof productCores)[number],
  locale: Locale,
): Product {
  return {
    ...productCore,
    ...productTranslations[locale][productCore.id],
  };
}

export function getProducts(locale: Locale = localeCode.ru): Product[] {
  return productCores.map((productCore) => localizeProduct(productCore, locale));
}

export function formatPrice(price: number, locale: Locale = localeCode.ru): string {
  return `${priceFormatters[locale].format(price)} ${currencyLabels[locale]}`;
}

export function getProductById(
  id: string,
  locale: Locale = localeCode.ru,
): Product | undefined {
  const productCore = productCores.find((product) => product.id === id);
  return productCore ? localizeProduct(productCore, locale) : undefined;
}

export function getProductBySlug(
  slug: string,
  locale: Locale = localeCode.ru,
): Product | undefined {
  const productCore = productCores.find((product) => product.slug === slug);
  return productCore ? localizeProduct(productCore, locale) : undefined;
}

/** Russian compatibility export for locale-neutral consumers such as cart validation. */
export const products: readonly Product[] = getProducts(localeCode.ru);
