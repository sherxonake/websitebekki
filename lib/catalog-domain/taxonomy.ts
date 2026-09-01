import {
  ATTRIBUTE_DATA_TYPE,
  type AttributeDefinition,
  type Category,
  type Department,
  type ProductType,
  type TaxonomySnapshot,
} from "./types";

export const TAXONOMY_VERSION = "phase2-taxonomy-v1";

export const DEPARTMENT_ID = {
  APPLIANCES: "dept-appliances",
  CLEANING_CARE: "dept-cleaning-care",
  SPORT_FITNESS: "dept-sport-fitness",
} as const;

export const CATEGORY_ID = {
  LAUNDRY: "cat-laundry",
  REFRIGERATION: "cat-refrigeration",
  TV_VIDEO: "cat-tv-video",
  KITCHEN: "cat-kitchen",
  CLIMATE: "cat-climate",
  HOME_VACUUMS: "cat-home-vacuums",
  PROFESSIONAL_CLEANING: "cat-professional-cleaning",
  PRESSURE_WASHERS: "cat-pressure-washers",
  FLOOR_CARE: "cat-floor-care",
  AIR_TREATMENT: "cat-air-treatment",
  CLEANING_ACCESSORIES: "cat-cleaning-accessories",
  CLEANING_CHEMICALS: "cat-cleaning-chemicals",
  CARDIO: "cat-cardio",
  STRENGTH: "cat-strength",
  FREE_WEIGHTS: "cat-free-weights",
} as const;

export const PRODUCT_TYPE_ID = {
  WASHING_MACHINE: "type-washing-machine",
  REFRIGERATOR: "type-refrigerator",
  TELEVISION: "type-television",
  HOOD: "type-hood",
  HOB: "type-hob",
  OVEN: "type-oven",
  DISHWASHER: "type-dishwasher",
  MICROWAVE: "type-microwave",
  AIR_CONDITIONER: "type-air-conditioner",
  VACUUM_CLEANER: "type-vacuum-cleaner",
  PROFESSIONAL_MACHINE: "type-professional-cleaning-machine",
  PRESSURE_WASHER: "type-pressure-washer",
  FLOOR_CLEANER: "type-floor-cleaner",
  AIR_PURIFIER: "type-air-purifier",
  CLEANING_ACCESSORY: "type-cleaning-accessory",
  CLEANING_CHEMICAL: "type-cleaning-chemical",
  SPORT_EQUIPMENT: "type-sport-equipment",
} as const;

export const departments: Department[] = [
  {
    id: DEPARTMENT_ID.APPLIANCES,
    slug: "bytovaya-tehnika",
    label: { ru: "Бытовая техника", uzLatn: "Maishiy texnika" },
    sortOrder: 10,
    active: true,
  },
  {
    id: DEPARTMENT_ID.CLEANING_CARE,
    slug: "uborka-i-uhod",
    label: { ru: "Уборка и уход", uzLatn: "Tozalash va parvarish" },
    sortOrder: 20,
    active: true,
  },
  {
    id: DEPARTMENT_ID.SPORT_FITNESS,
    slug: "sport-i-fitnes",
    label: { ru: "Спорт и фитнес", uzLatn: "Sport va fitnes" },
    sortOrder: 30,
    active: true,
  },
];

export const categories: Category[] = [
  category(CATEGORY_ID.LAUNDRY, DEPARTMENT_ID.APPLIANCES, "stirka", "Стирка", "Kir yuvish", 10),
  category(CATEGORY_ID.REFRIGERATION, DEPARTMENT_ID.APPLIANCES, "holodilniki", "Холодильники", "Muzlatgichlar", 20),
  category(CATEGORY_ID.TV_VIDEO, DEPARTMENT_ID.APPLIANCES, "televizory", "Телевизоры", "Televizorlar", 30),
  category(CATEGORY_ID.KITCHEN, DEPARTMENT_ID.APPLIANCES, "kuhonnaya-tehnika", "Кухонная техника", "Oshxona texnikasi", 40),
  category(CATEGORY_ID.CLIMATE, DEPARTMENT_ID.APPLIANCES, "klimat", "Климатическая техника", "Iqlim texnikasi", 50),
  category(CATEGORY_ID.HOME_VACUUMS, DEPARTMENT_ID.CLEANING_CARE, "pylesosy", "Пылесосы", "Changyutgichlar", 10),
  category(CATEGORY_ID.PROFESSIONAL_CLEANING, DEPARTMENT_ID.CLEANING_CARE, "professionalnaya-uborka", "Профессиональная уборка", "Professional tozalash", 20),
  category(CATEGORY_ID.PRESSURE_WASHERS, DEPARTMENT_ID.CLEANING_CARE, "moyki-vysokogo-davleniya", "Мойки высокого давления", "Yuqori bosimli yuvish", 30),
  category(CATEGORY_ID.FLOOR_CARE, DEPARTMENT_ID.CLEANING_CARE, "uhod-za-polom", "Уход за полом", "Polni parvarishlash", 40),
  category(CATEGORY_ID.AIR_TREATMENT, DEPARTMENT_ID.CLEANING_CARE, "ochistka-vozduha", "Очистка воздуха", "Havoni tozalash", 50),
  category(CATEGORY_ID.CLEANING_ACCESSORIES, DEPARTMENT_ID.CLEANING_CARE, "aksessuary", "Аксессуары", "Aksessuarlar", 60),
  category(CATEGORY_ID.CLEANING_CHEMICALS, DEPARTMENT_ID.CLEANING_CARE, "chistyashie-sredstva", "Чистящие средства", "Tozalash vositalari", 70),
  category(CATEGORY_ID.CARDIO, DEPARTMENT_ID.SPORT_FITNESS, "kardio", "Кардиотренажёры", "Kardio trenajyorlar", 10),
  category(CATEGORY_ID.STRENGTH, DEPARTMENT_ID.SPORT_FITNESS, "silovye", "Силовые тренажёры", "Kuch trenajyorlari", 20),
  category(CATEGORY_ID.FREE_WEIGHTS, DEPARTMENT_ID.SPORT_FITNESS, "svobodnye-vesa", "Свободные веса", "Erkin og‘irliklar", 30),
];

export const attributeDefinitions: AttributeDefinition[] = [
  attribute("attr-color", "color", "Цвет", "Rang", ATTRIBUTE_DATA_TYPE.ENUM, null, false, true),
  attribute("attr-width-mm", "width-mm", "Ширина", "Kenglik", ATTRIBUTE_DATA_TYPE.NUMBER, "mm", false, true),
  attribute("attr-height-mm", "height-mm", "Высота", "Balandlik", ATTRIBUTE_DATA_TYPE.NUMBER, "mm", false, true),
  attribute("attr-depth-mm", "depth-mm", "Глубина", "Chuqurlik", ATTRIBUTE_DATA_TYPE.NUMBER, "mm", false, true),
  attribute("attr-weight-kg", "weight-kg", "Вес", "Vazn", ATTRIBUTE_DATA_TYPE.NUMBER, "kg", false, true),
  attribute("attr-power-w", "power-w", "Мощность", "Quvvat", ATTRIBUTE_DATA_TYPE.NUMBER, "W", false, true),
  attribute("attr-capacity-l", "capacity-l", "Объём", "Hajm", ATTRIBUTE_DATA_TYPE.NUMBER, "L", false, true),
  attribute("attr-load-kg", "load-kg", "Загрузка", "Yuklama", ATTRIBUTE_DATA_TYPE.NUMBER, "kg", false, true),
  attribute("attr-screen-inch", "screen-inch", "Диагональ", "Diagonal", ATTRIBUTE_DATA_TYPE.NUMBER, "in", false, true),
  attribute("attr-energy-class", "energy-class", "Класс энергии", "Energiya sinfi", ATTRIBUTE_DATA_TYPE.ENUM, null, false, true),
  attribute("attr-pressure-bar", "pressure-bar", "Давление", "Bosim", ATTRIBUTE_DATA_TYPE.NUMBER, "bar", false, true),
  attribute("attr-cleaning-area-m2", "cleaning-area-m2", "Площадь уборки", "Tozalash maydoni", ATTRIBUTE_DATA_TYPE.NUMBER, "m2", false, true),
];

const DIMENSION_ATTRIBUTES = ["attr-width-mm", "attr-height-mm", "attr-depth-mm", "attr-weight-kg"];
const COMMON_FACETS = ["attr-color"];

export const productTypes: ProductType[] = [
  productType(PRODUCT_TYPE_ID.WASHING_MACHINE, CATEGORY_ID.LAUNDRY, "washing-machine", "Стиральная машина", "Kir yuvish mashinasi", [...DIMENSION_ATTRIBUTES, "attr-load-kg", "attr-energy-class"], [...COMMON_FACETS, "attr-load-kg", "attr-energy-class"]),
  productType(PRODUCT_TYPE_ID.REFRIGERATOR, CATEGORY_ID.REFRIGERATION, "refrigerator", "Холодильник", "Muzlatgich", [...DIMENSION_ATTRIBUTES, "attr-capacity-l", "attr-energy-class"], [...COMMON_FACETS, "attr-capacity-l", "attr-energy-class"]),
  productType(PRODUCT_TYPE_ID.TELEVISION, CATEGORY_ID.TV_VIDEO, "television", "Телевизор", "Televizor", ["attr-screen-inch"], ["attr-screen-inch"]),
  productType(PRODUCT_TYPE_ID.HOOD, CATEGORY_ID.KITCHEN, "hood", "Вытяжка", "Havo tortgich", DIMENSION_ATTRIBUTES, COMMON_FACETS),
  productType(PRODUCT_TYPE_ID.HOB, CATEGORY_ID.KITCHEN, "hob", "Варочная поверхность", "Pishirish paneli", DIMENSION_ATTRIBUTES, COMMON_FACETS),
  productType(PRODUCT_TYPE_ID.OVEN, CATEGORY_ID.KITCHEN, "oven", "Духовой шкаф", "Duxovka", [...DIMENSION_ATTRIBUTES, "attr-capacity-l", "attr-power-w"], COMMON_FACETS),
  productType(PRODUCT_TYPE_ID.DISHWASHER, CATEGORY_ID.KITCHEN, "dishwasher", "Посудомоечная машина", "Idish yuvish mashinasi", DIMENSION_ATTRIBUTES, COMMON_FACETS),
  productType(PRODUCT_TYPE_ID.MICROWAVE, CATEGORY_ID.KITCHEN, "microwave", "Микроволновая печь", "Mikroto‘lqinli pech", [...DIMENSION_ATTRIBUTES, "attr-capacity-l", "attr-power-w"], COMMON_FACETS),
  productType(PRODUCT_TYPE_ID.AIR_CONDITIONER, CATEGORY_ID.CLIMATE, "air-conditioner", "Кондиционер", "Konditsioner", ["attr-power-w"], []),
  productType(PRODUCT_TYPE_ID.VACUUM_CLEANER, CATEGORY_ID.HOME_VACUUMS, "vacuum-cleaner", "Пылесос", "Changyutgich", ["attr-power-w", "attr-capacity-l", "attr-weight-kg"], ["attr-power-w", "attr-capacity-l"]),
  productType(PRODUCT_TYPE_ID.PROFESSIONAL_MACHINE, CATEGORY_ID.PROFESSIONAL_CLEANING, "professional-cleaning-machine", "Профессиональная уборочная техника", "Professional tozalash texnikasi", ["attr-power-w", "attr-weight-kg"], ["attr-power-w"]),
  productType(PRODUCT_TYPE_ID.PRESSURE_WASHER, CATEGORY_ID.PRESSURE_WASHERS, "pressure-washer", "Мойка высокого давления", "Yuqori bosimli yuvish apparati", ["attr-power-w", "attr-pressure-bar"], ["attr-pressure-bar"]),
  productType(PRODUCT_TYPE_ID.FLOOR_CLEANER, CATEGORY_ID.FLOOR_CARE, "floor-cleaner", "Техника для пола", "Pol tozalash texnikasi", ["attr-power-w", "attr-cleaning-area-m2"], ["attr-cleaning-area-m2"]),
  productType(PRODUCT_TYPE_ID.AIR_PURIFIER, CATEGORY_ID.AIR_TREATMENT, "air-purifier", "Воздухоочиститель", "Havo tozalagich", ["attr-cleaning-area-m2"], ["attr-cleaning-area-m2"]),
  productType(PRODUCT_TYPE_ID.CLEANING_ACCESSORY, CATEGORY_ID.CLEANING_ACCESSORIES, "cleaning-accessory", "Аксессуар", "Aksessuar", [], []),
  productType(PRODUCT_TYPE_ID.CLEANING_CHEMICAL, CATEGORY_ID.CLEANING_CHEMICALS, "cleaning-chemical", "Чистящее средство", "Tozalash vositasi", ["attr-capacity-l"], ["attr-capacity-l"]),
  productType(PRODUCT_TYPE_ID.SPORT_EQUIPMENT, CATEGORY_ID.CARDIO, "sport-equipment", "Спортивное оборудование", "Sport uskunasi", DIMENSION_ATTRIBUTES, []),
];

function category(
  id: string,
  departmentId: string,
  slug: string,
  ru: string,
  uzLatn: string,
  sortOrder: number,
): Category {
  return {
    id,
    departmentId,
    parentCategoryId: null,
    slug,
    label: { ru, uzLatn },
    sortOrder,
    active: true,
  };
}

function productType(
  id: string,
  categoryId: string,
  slug: string,
  ru: string,
  uzLatn: string,
  attributeDefinitionIds: string[],
  facetDefinitionIds: string[],
): ProductType {
  return {
    id,
    categoryId,
    slug,
    label: { ru, uzLatn },
    attributeDefinitionIds,
    facetDefinitionIds,
  };
}

function attribute(
  id: string,
  slug: string,
  ru: string,
  uzLatn: string,
  dataType: AttributeDefinition["dataType"],
  unit: string | null,
  requiredForPublish: boolean,
  facetable: boolean,
): AttributeDefinition {
  return {
    id,
    slug,
    label: { ru, uzLatn },
    dataType,
    unit,
    requiredForPublish,
    facetable,
    allowedValues: [],
  };
}

export const taxonomySnapshot: TaxonomySnapshot = {
  version: TAXONOMY_VERSION,
  departments,
  categories,
  productTypes,
  attributeDefinitions,
  sportPilotSkuCount: 0,
};
