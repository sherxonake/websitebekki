import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { localeCode } from "../../i18n/config";
import { catalogQualityCopy } from "../../lib/backoffice/catalog-quality-copy";
import {
  CATALOG_QUALITY_GATE_STATUS,
  CATALOG_QUALITY_REFERENCE_FIELDS,
  getCatalogQualitySnapshot,
} from "../../lib/backoffice/catalog-quality-repository";
import { PUBLISH_STATUS } from "../../lib/catalog-domain/types";
import { listStorefrontProducts } from "../../lib/storefront/repository";

const STOREFRONT_PRODUCT_FIELDS = [
  "brand",
  "categoryId",
  "categoryNameRu",
  "categoryNameUzLatn",
  "categorySlug",
  "departmentId",
  "departmentNameRu",
  "departmentNameUzLatn",
  "departmentSlug",
  "id",
  "model",
  "nameRu",
  "nameUzLatn",
  "publishStatus",
  "slug",
] as const;

const EXPECTED_MANUFACTURERS = ["Kärcher", "Samsung", "Toshiba"] as const;
const EXPECTED_DEPARTMENTS = [
  "Бытовая техника",
  "Уборка и уход",
] as const;
const EXPECTED_CATEGORIES = [
  "Аксессуары",
  "Климатическая техника",
  "Кухонная техника",
  "Мойки высокого давления",
  "Очистка воздуха",
  "Профессиональная уборка",
  "Пылесосы",
  "Стирка",
  "Телевизоры",
  "Уход за полом",
  "Холодильники",
  "Чистящие средства",
] as const;

const forbiddenCommercialOrSourceField =
  /^(?:address|amount|availability|cost|currency|delivery|eta|inventory|path|phone|price|source|supplier|term|url|vendor|warranty|stock)$/i;

test("RU and Uzbek Latin Catalog Quality copy have exact parity", () => {
  const russianKeys = collectShapeKeys(catalogQualityCopy[localeCode.ru]);
  const uzbekKeys = collectShapeKeys(catalogQualityCopy[localeCode.uz]);

  assert.deepEqual(uzbekKeys, russianKeys);
  assert.ok(russianKeys.length > 0);
  assert.ok(allStringsArePopulated(catalogQualityCopy[localeCode.ru]));
  assert.ok(allStringsArePopulated(catalogQualityCopy[localeCode.uz]));
  assert.doesNotMatch(
    JSON.stringify(catalogQualityCopy[localeCode.uz]),
    /[\u0400-\u04ff]/,
  );
});

test("committed storefront repository exposes only the exact safe DTO fields", () => {
  const products = listStorefrontProducts();

  assert.equal(products.length, 75);
  for (const product of products) {
    assert.deepEqual(Object.keys(product).sort(), [...STOREFRONT_PRODUCT_FIELDS]);
    assert.equal(product.publishStatus, PUBLISH_STATUS.BLOCKED);
  }

  const fieldNames = collectFieldNames(products);
  assert.ok(
    fieldNames.every((fieldName) =>
      !forbiddenCommercialOrSourceField.test(fieldName),
    ),
  );
});

test("quality snapshot derives exact facets and keeps all 75 rows blocked", () => {
  const snapshot = getCatalogQualitySnapshot();

  assert.equal(snapshot.totalRows, 75);
  assert.equal(snapshot.blockedRows, 75);
  assert.equal(snapshot.publishableRows, 0);
  assert.equal(snapshot.allBlocked, true);
  assert.equal(snapshot.gateStatus, CATALOG_QUALITY_GATE_STATUS.BLOCKED);
  assert.equal(snapshot.manufacturerCount, 3);
  assert.equal(snapshot.departmentCount, 2);
  assert.equal(snapshot.categoryCount, 12);
  assert.equal(sumCounts(snapshot.manufacturers), 75);
  assert.equal(sumCounts(snapshot.departments), 75);
  assert.equal(sumCounts(snapshot.categories), 75);
  assert.ok(snapshot.manufacturers.every((row) => row.blockedCount === row.count));
  assert.ok(snapshot.departments.every((row) => row.blockedCount === row.count));
  assert.ok(snapshot.categories.every((row) => row.blockedCount === row.count));
  assert.deepEqual(
    snapshot.manufacturers.map((row) => row.label).sort(),
    [...EXPECTED_MANUFACTURERS],
  );
  assert.deepEqual(
    snapshot.departments.map((row) => row.labelRu).sort(),
    [...EXPECTED_DEPARTMENTS],
  );
  assert.deepEqual(
    snapshot.categories.map((row) => row.labelRu).sort(),
    [...EXPECTED_CATEGORIES],
  );
});

test("representative references remain frozen, blocked and strictly safe", () => {
  const snapshot = getCatalogQualitySnapshot();

  assert.ok(Object.isFrozen(snapshot));
  assert.ok(Object.isFrozen(snapshot.references));
  assert.equal(snapshot.references.length, 8);
  assert.ok(snapshot.references.every((reference) => Object.isFrozen(reference)));
  assert.ok(
    snapshot.references.every(
      (reference) => reference.publishStatus === PUBLISH_STATUS.BLOCKED,
    ),
  );

  for (const reference of snapshot.references) {
    assert.deepEqual(
      Object.keys(reference).sort(),
      [...CATALOG_QUALITY_REFERENCE_FIELDS].sort(),
    );
  }

  const fieldNames = collectFieldNames(snapshot);
  assert.ok(
    fieldNames.every((fieldName) =>
      !forbiddenCommercialOrSourceField.test(fieldName),
    ),
  );
  assert.doesNotMatch(
    JSON.stringify(snapshot),
    /https?:\/\/|\/Users\/|\.xlsx\b|\.local-data|\\Users\\/i,
  );
});

test("Catalog Quality stays server-only and does not opt into client JavaScript", async () => {
  const [repositorySource, componentSource, pageSource] = await Promise.all([
    readFile(
      path.resolve(process.cwd(), "lib/backoffice/catalog-quality-repository.ts"),
      "utf8",
    ),
    readFile(
      path.resolve(
        process.cwd(),
        "components/backoffice/catalog-quality-overview.tsx",
      ),
      "utf8",
    ),
    readFile(
      path.resolve(
        process.cwd(),
        "app/[locale]/(backoffice)/backoffice/catalog-quality/page.tsx",
      ),
      "utf8",
    ),
  ]);

  assert.match(repositorySource, /^import "server-only";/);
  assert.doesNotMatch(componentSource, /["']use client["']/);
  assert.doesNotMatch(pageSource, /["']use client["']/);
});

function sumCounts(rows: readonly { readonly count: number }[]): number {
  return rows.reduce((sum, row) => sum + row.count, 0);
}

function collectShapeKeys(value: unknown, prefix = ""): string[] {
  if (!isRecord(value)) {
    return [];
  }

  return Object.entries(value)
    .flatMap(([key, entry]) => {
      const nextPath = prefix ? `${prefix}.${key}` : key;
      const nestedKeys = collectShapeKeys(entry, nextPath);
      return nestedKeys.length > 0 ? nestedKeys : [nextPath];
    })
    .sort();
}

function collectFieldNames(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry) => collectFieldNames(entry));
  }
  if (!isRecord(value)) {
    return [];
  }

  return Object.entries(value).flatMap(([key, entry]) => [
    key,
    ...collectFieldNames(entry),
  ]);
}

function allStringsArePopulated(value: unknown): boolean {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  if (Array.isArray(value)) {
    return value.every((entry) => allStringsArePopulated(entry));
  }
  if (!isRecord(value)) {
    return true;
  }

  return Object.values(value).every((entry) => allStringsArePopulated(entry));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
