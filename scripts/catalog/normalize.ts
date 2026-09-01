import { createHash } from "node:crypto";

import {
  CATEGORY_ID,
  DEPARTMENT_ID,
  PRODUCT_TYPE_ID,
} from "../../lib/catalog-domain/taxonomy";
import type { RawProductRecord } from "../../lib/catalog-domain/types";
import { SOURCE_KIND } from "../../lib/catalog-domain/types";

export interface CatalogClassification {
  departmentId: string;
  categoryId: string;
  productTypeId: string;
}

export function sha256(value: string | Buffer): string {
  return createHash("sha256").update(value).digest("hex");
}

export function normalizeWhitespace(value: string): string {
  return value
    .normalize("NFKC")
    .replace(/[\u00a0\s]+/g, " ")
    .trim();
}

export function normalizeModel(value: string): string {
  return normalizeWhitespace(value)
    .toUpperCase()
    .replace(/[–—−]/g, "-")
    .replace(/\s*([/+-])\s*/g, "$1")
    .replace(/[^\p{L}\p{N}./+\- ]/gu, "")
    .replace(/\s+/g, " ");
}

export function slugify(value: string): string {
  const transliterated = normalizeWhitespace(value)
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[а-яё]/g, (character) => CYRILLIC_TO_LATIN[character] ?? character)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return transliterated || `item-${sha256(value).slice(0, 10)}`;
}

export function classifyRecord(record: RawProductRecord): CatalogClassification {
  const haystack = normalizeWhitespace(
    `${record.sourceSection ?? ""} ${record.sourceCategory ?? ""} ${record.rawTitle}`,
  ).toLowerCase();

  if (record.sourceKind === SOURCE_KIND.SAMSUNG) {
    if (/[cс]тир|washing/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.LAUNDRY, PRODUCT_TYPE_ID.WASHING_MACHINE);
    }
    if (/холод|мороз|refriger/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.REFRIGERATION, PRODUCT_TYPE_ID.REFRIGERATOR);
    }
    if (/телев|tv|дисплей/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.TV_VIDEO, PRODUCT_TYPE_ID.TELEVISION);
    }
    if (/вытяж/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.KITCHEN, PRODUCT_TYPE_ID.HOOD);
    }
    if (/вароч|газ/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.KITCHEN, PRODUCT_TYPE_ID.HOB);
    }
    if (/духов/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.KITCHEN, PRODUCT_TYPE_ID.OVEN);
    }
    if (/посуд/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.KITCHEN, PRODUCT_TYPE_ID.DISHWASHER);
    }
    if (/микров/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.KITCHEN, PRODUCT_TYPE_ID.MICROWAVE);
    }
    if (/кондиц|air condition/.test(haystack)) {
      return classification(DEPARTMENT_ID.APPLIANCES, CATEGORY_ID.CLIMATE, PRODUCT_TYPE_ID.AIR_CONDITIONER);
    }
  }

  if (/хими|чистящ|средств|шампун|пена|\brm\s?\d/i.test(haystack)) {
    return classification(DEPARTMENT_ID.CLEANING_CARE, CATEGORY_ID.CLEANING_CHEMICALS, PRODUCT_TYPE_ID.CLEANING_CHEMICAL);
  }
  if (/аксесс|насад|фильтр|мешок|щетк|щёт|шланг|трубк|комплект/.test(haystack)) {
    return classification(DEPARTMENT_ID.CLEANING_CARE, CATEGORY_ID.CLEANING_ACCESSORIES, PRODUCT_TYPE_ID.CLEANING_ACCESSORY);
  }
  if (/мойк|высок.*давлен|\bk\s?\d/.test(haystack)) {
    return classification(DEPARTMENT_ID.CLEANING_CARE, CATEGORY_ID.PRESSURE_WASHERS, PRODUCT_TYPE_ID.PRESSURE_WASHER);
  }
  if (/воздухооч|air purifier|\baf\s?\d/.test(haystack)) {
    return classification(DEPARTMENT_ID.CLEANING_CARE, CATEGORY_ID.AIR_TREATMENT, PRODUCT_TYPE_ID.AIR_PURIFIER);
  }
  if (/поломо|электрошвабр|стеклооч|парооч|floor|\bfc\s?\d/.test(haystack)) {
    return classification(DEPARTMENT_ID.CLEANING_CARE, CATEGORY_ID.FLOOR_CARE, PRODUCT_TYPE_ID.FLOOR_CLEANER);
  }
  if (/профессиональ|\bnt\s?\d|\bpuzzi\s?\d/.test(haystack)) {
    return classification(DEPARTMENT_ID.CLEANING_CARE, CATEGORY_ID.PROFESSIONAL_CLEANING, PRODUCT_TYPE_ID.PROFESSIONAL_MACHINE);
  }
  if (/пылесос|vacuum|\bwd\s?\d|\bvc\s?\d|\bcv\s?\d/.test(haystack)) {
    return classification(DEPARTMENT_ID.CLEANING_CARE, CATEGORY_ID.HOME_VACUUMS, PRODUCT_TYPE_ID.VACUUM_CLEANER);
  }

  return classification(
    DEPARTMENT_ID.CLEANING_CARE,
    CATEGORY_ID.PROFESSIONAL_CLEANING,
    PRODUCT_TYPE_ID.PROFESSIONAL_MACHINE,
  );
}

export function rawCellValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return normalizeWhitespace(String(value));
  }
  if (value instanceof Date) return value.toISOString();
  if (typeof value !== "object") return normalizeWhitespace(String(value));

  if ("richText" in value && Array.isArray(value.richText)) {
    return normalizeWhitespace(
      value.richText
        .map((part) => {
          if (typeof part !== "object" || part === null || !("text" in part)) return "";
          return typeof part.text === "string" ? part.text : "";
        })
        .join(""),
    );
  }
  if ("text" in value && typeof value.text === "string") {
    return normalizeWhitespace(value.text);
  }
  if (
    ("formula" in value && typeof value.formula === "string") ||
    ("sharedFormula" in value && typeof value.sharedFormula === "string")
  ) {
    const formula =
      "formula" in value && typeof value.formula === "string"
        ? value.formula
        : "sharedFormula" in value && typeof value.sharedFormula === "string"
          ? `shared:${value.sharedFormula}`
          : "";
    const result = "result" in value ? rawCellValue(value.result) : "";
    return normalizeWhitespace(
      [formula ? `formula=${formula}` : "", result ? `result=${result}` : ""]
        .filter(Boolean)
        .join("; "),
    );
  }
  if ("result" in value) {
    return rawCellValue(value.result);
  }

  return normalizeWhitespace(JSON.stringify(value));
}

export function detectRawFlags(values: string[]): string[] {
  const joined = values.join(" | ");
  const flags = new Set<string>();
  if (/\d\s*[xх]\s*\|\s*\d|✔/i.test(joined)) flags.add("UNRESOLVED_PRICE_MARKUP_LEGEND");
  if (/\bБОР\b/i.test(joined)) flags.add("UNRESOLVED_BOR_LEGEND");
  if (/(^|\s)x($|\s|\|)/i.test(joined)) flags.add("UNRESOLVED_X_LEGEND");
  return [...flags].sort();
}

export function stableJson(value: unknown): string {
  return JSON.stringify(sortJson(value), null, 2) + "\n";
}

function sortJson(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortJson);
  if (typeof value !== "object" || value === null) return value;
  const entries = Object.entries(value).sort(([left], [right]) => left.localeCompare(right));
  return Object.fromEntries(entries.map(([key, child]) => [key, sortJson(child)]));
}

function classification(
  departmentId: string,
  categoryId: string,
  productTypeId: string,
): CatalogClassification {
  return { departmentId, categoryId, productTypeId };
}

const CYRILLIC_TO_LATIN: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh",
  з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts",
  ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};
