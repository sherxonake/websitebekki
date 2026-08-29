export const productCategory = {
  cardio: "cardio",
  strength: "strength",
} as const;

export type ProductCategory = (typeof productCategory)[keyof typeof productCategory];

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  brand: string;
  name: string;
  model: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  stockLabel: string;
  badge: string;
  specs: readonly ProductSpec[];
  features: readonly string[];
}

export const products = [
  {
    id: "zt-run-pro",
    slug: "zt-run-pro",
    sku: "ZT-CR-001",
    brand: "ZETA",
    name: "Беговая дорожка",
    model: "ZETA RUN PRO",
    category: productCategory.cardio,
    categoryLabel: "Кардио",
    price: 24_900_000,
    image: "/products/zeta-run-pro-v2.png",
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
  {
    id: "zt-ellipse-e8",
    slug: "zt-ellipse-e8",
    sku: "ZT-CR-008",
    brand: "ZETA",
    name: "Эллиптический тренажёр",
    model: "ZETA ELLIPSE E8",
    category: productCategory.cardio,
    categoryLabel: "Кардио",
    price: 18_500_000,
    image: "/products/zeta-ellipse-e8-v2.png",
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
  {
    id: "zt-station-x5",
    slug: "zt-station-x5",
    sku: "ZT-ST-005",
    brand: "ZETA",
    name: "Силовая станция",
    model: "ZETA STATION X5",
    category: productCategory.strength,
    categoryLabel: "Силовые",
    price: 32_900_000,
    image: "/products/zeta-station-x5-v2.png",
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
] as const satisfies readonly Product[];

export type ProductId = (typeof products)[number]["id"];

const priceFormatter = new Intl.NumberFormat("ru-RU");

export function formatPrice(price: number): string {
  return `${priceFormatter.format(price)} сум`;
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
