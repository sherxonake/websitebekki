import type { LucideIcon } from "lucide-react";
import {
  Bike,
  Cable,
  Dumbbell,
  PersonStanding,
  Route,
  Weight,
} from "lucide-react";

export const equipmentGroups = [
  {
    slug: "cardio",
    title: "Кардио",
    description: "Беговые дорожки, велотренажёры, эллипсы и гребные тренажёры.",
    items: ["Беговые дорожки", "Велотренажёры", "Эллиптические", "Гребные"],
    icon: Route,
    code: "01",
  },
  {
    slug: "strength",
    title: "Силовые тренажёры",
    description: "Профессиональные станции и тренажёры для всех мышечных групп.",
    items: ["Блочные", "Нагружаемые", "Мультистанции", "Скамьи и стойки"],
    icon: Cable,
    code: "02",
  },
  {
    slug: "free-weights",
    title: "Свободные веса",
    description: "Гантели, гири, грифы, диски и системы хранения.",
    items: ["Гантели", "Гири", "Грифы и диски", "Стойки"],
    icon: Dumbbell,
    code: "03",
  },
  {
    slug: "functional",
    title: "Функциональный тренинг",
    description: "Оборудование для кросс-тренинга, растяжки и групповых занятий.",
    items: ["Рамы", "Петли и канаты", "Плиобоксы", "Аксессуары"],
    icon: PersonStanding,
    code: "04",
  },
  {
    slug: "combat",
    title: "Единоборства",
    description: "Оснащение зон бокса и единоборств для клубов и секций.",
    items: ["Мешки", "Лапы", "Ринги", "Защита"],
    icon: Weight,
    code: "05",
  },
  {
    slug: "studio",
    title: "Студии и реабилитация",
    description: "Решения для небольших студий, восстановления и разминки.",
    items: ["Пилатес", "Йога", "Массаж", "Мобильный инвентарь"],
    icon: Bike,
    code: "06",
  },
] as const satisfies ReadonlyArray<{
  slug: string;
  title: string;
  description: string;
  items: readonly string[];
  icon: LucideIcon;
  code: string;
}>;

export type EquipmentGroup = (typeof equipmentGroups)[number];
