import type { LucideIcon } from "lucide-react";
import {
  Bike,
  Cable,
  Dumbbell,
  PersonStanding,
  Route,
  Weight,
} from "lucide-react";
import { localeCode, type Locale } from "@/i18n/config";

interface EquipmentGroupCore {
  slug: string;
  icon: LucideIcon;
  code: string;
}

interface EquipmentGroupTranslation {
  title: string;
  description: string;
  items: readonly string[];
}

export interface EquipmentGroup extends EquipmentGroupCore, EquipmentGroupTranslation {}

const equipmentGroupCores = [
  { slug: "cardio", icon: Route, code: "01" },
  { slug: "strength", icon: Cable, code: "02" },
  { slug: "free-weights", icon: Dumbbell, code: "03" },
  { slug: "functional", icon: PersonStanding, code: "04" },
  { slug: "combat", icon: Weight, code: "05" },
  { slug: "studio", icon: Bike, code: "06" },
] as const satisfies readonly EquipmentGroupCore[];

type EquipmentGroupSlug = (typeof equipmentGroupCores)[number]["slug"];

const equipmentGroupTranslations = {
  [localeCode.ru]: {
    cardio: {
      title: "Кардио",
      description: "Беговые дорожки, велотренажёры, эллипсы и гребные тренажёры.",
      items: ["Беговые дорожки", "Велотренажёры", "Эллиптические", "Гребные"],
    },
    strength: {
      title: "Силовые тренажёры",
      description: "Профессиональные станции и тренажёры для всех мышечных групп.",
      items: ["Блочные", "Нагружаемые", "Мультистанции", "Скамьи и стойки"],
    },
    "free-weights": {
      title: "Свободные веса",
      description: "Гантели, гири, грифы, диски и системы хранения.",
      items: ["Гантели", "Гири", "Грифы и диски", "Стойки"],
    },
    functional: {
      title: "Функциональный тренинг",
      description: "Оборудование для кросс-тренинга, растяжки и групповых занятий.",
      items: ["Рамы", "Петли и канаты", "Плиобоксы", "Аксессуары"],
    },
    combat: {
      title: "Единоборства",
      description: "Оснащение зон бокса и единоборств для клубов и секций.",
      items: ["Мешки", "Лапы", "Ринги", "Защита"],
    },
    studio: {
      title: "Студии и реабилитация",
      description: "Решения для небольших студий, восстановления и разминки.",
      items: ["Пилатес", "Йога", "Массаж", "Мобильный инвентарь"],
    },
  },
  [localeCode.uz]: {
    cardio: {
      title: "Kardio",
      description: "Yugurish yoʻlakchalari, velotrenajyorlar, elliptik va eshkak eshish trenajyorlari.",
      items: [
        "Yugurish yoʻlakchalari",
        "Velotrenajyorlar",
        "Elliptik trenajyorlar",
        "Eshkak eshish trenajyorlari",
      ],
    },
    strength: {
      title: "Kuch trenajyorlari",
      description: "Barcha mushak guruhlari uchun professional stansiyalar va trenajyorlar.",
      items: ["Blokli", "Disk yuklanadigan", "Multistansiyalar", "Skamyalar va stoykalar"],
    },
    "free-weights": {
      title: "Erkin ogʻirliklar",
      description: "Gantellar, giralar, griflar, disklar va saqlash tizimlari.",
      items: ["Gantellar", "Giralar", "Griflar va disklar", "Stoykalar"],
    },
    functional: {
      title: "Funksional trening",
      description: "Kross-trening, choʻzilish va guruh mashgʻulotlari uchun uskunalar.",
      items: ["Ramalar", "Ilmoqlar va arqonlar", "Pliobokslar", "Aksessuarlar"],
    },
    combat: {
      title: "Yakkakurashlar",
      description: "Klub va seksiyalar uchun boks hamda yakkakurash zonalarini jihozlash.",
      items: ["Qoplar", "Lapalar", "Ringlar", "Himoya vositalari"],
    },
    studio: {
      title: "Studiyalar va reabilitatsiya",
      description: "Kichik studiyalar, tiklanish va qizish uchun yechimlar.",
      items: ["Pilates", "Yoga", "Massaj", "Koʻchma inventar"],
    },
  },
} as const satisfies Record<
  Locale,
  Record<EquipmentGroupSlug, EquipmentGroupTranslation>
>;

function localizeEquipmentGroup(
  equipmentGroupCore: (typeof equipmentGroupCores)[number],
  locale: Locale,
): EquipmentGroup {
  return {
    ...equipmentGroupCore,
    ...equipmentGroupTranslations[locale][equipmentGroupCore.slug],
  };
}

export function getEquipmentGroups(locale: Locale = localeCode.ru): EquipmentGroup[] {
  return equipmentGroupCores.map((group) => localizeEquipmentGroup(group, locale));
}

/** Russian compatibility export for existing locale-neutral consumers. */
export const equipmentGroups: readonly EquipmentGroup[] = getEquipmentGroups(localeCode.ru);
