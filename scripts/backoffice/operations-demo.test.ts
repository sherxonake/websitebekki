import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { localeCode } from "../../i18n/config";
import { operationsCopy } from "../../lib/backoffice/operations-copy";
import {
  procurementOrders,
  procurementSuppliers,
  procurementTimeline,
  procurementVerifications,
  warehouseVerifications,
  warehouseWorkflow,
  warehouseZones,
} from "../../lib/backoffice/operations-demo-data";
import { OPERATIONS_STATUS } from "../../lib/backoffice/operations-types";

const operationsFiles = [
  "app/[locale]/(backoffice)/backoffice/warehouse/page.tsx",
  "app/[locale]/(backoffice)/backoffice/procurement/page.tsx",
  "components/backoffice/warehouse-operations.tsx",
  "components/backoffice/procurement-operations.tsx",
  "lib/backoffice/operations-types.ts",
  "lib/backoffice/operations-copy.ts",
  "lib/backoffice/operations-demo-data.ts",
] as const;

const bannedDataField = /^(?:address|amount|arrivalDate|available|cost|count|currency|deadline|deliveryDate|eta|inventory|onHand|price|quantity|sla|stock|supplierLegalName)$/i;
const forbiddenRuntimeApi = /\b(?:fetch\s*\(|localStorage|sessionStorage|indexedDB|document\.cookie|cookies\s*\(|navigator\.|XMLHttpRequest|use server|server action)\b/i;
const fullUzbekPhonePattern = /(?:\+?998[\s-]?)?\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/;
const monetaryClaimPattern = /(?:\b(?:UZS|USD|EUR)\b|\b\d[\d\s.,]*\s*(?:сум|so['‘’]?m)\b)/i;
const unitClaimPattern = /\b\d+(?:[.,]\d+)?\s*(?:шт|ед\.?|dona|units?|pcs|паллет|pallet)\b/i;
const calendarClaimPattern = /\b\d{1,2}[./]\d{1,2}(?:[./]\d{2,4})?\b/;

test("RU and Uzbek Latin operations copy have exact populated parity", () => {
  const russian = operationsCopy[localeCode.ru];
  const uzbek = operationsCopy[localeCode.uz];

  assert.deepEqual(collectShapeKeys(uzbek), collectShapeKeys(russian));
  assert.ok(allStringsArePopulated(russian));
  assert.ok(allStringsArePopulated(uzbek));
  assert.deepEqual(
    Object.keys(russian.shared.statusLabel).toSorted(),
    Object.values(OPERATIONS_STATUS).toSorted(),
  );
  assert.deepEqual(
    Object.keys(uzbek.shared.statusLabel).toSorted(),
    Object.values(OPERATIONS_STATUS).toSorted(),
  );
});

test("all operations records are frozen, fictional and DEMO-prefixed", () => {
  const collections = [
    warehouseWorkflow,
    warehouseZones,
    warehouseVerifications,
    procurementSuppliers,
    procurementOrders,
    procurementTimeline,
    procurementVerifications,
  ] as const;

  for (const collection of collections) {
    assert.ok(Object.isFrozen(collection));
    assert.ok(collection.every((entry) => Object.isFrozen(entry)));
  }

  const references = collectValuesByKey(collections, "reference");
  assert.ok(references.length > 0);
  assert.ok(references.every((reference) => reference.startsWith("DEMO-")));

  const russianSuppliers = Object.values(
    operationsCopy[localeCode.ru].procurement.suppliers,
  );
  const uzbekSuppliers = Object.values(
    operationsCopy[localeCode.uz].procurement.suppliers,
  );
  assert.ok(russianSuppliers.every((supplier) => /вымышлен/i.test(supplier.title)));
  assert.ok(uzbekSuppliers.every((supplier) => /xayoliy/i.test(supplier.title)));
});

test("operations data exposes only the four approved non-claim statuses", () => {
  const payload = {
    procurementOrders,
    procurementSuppliers,
    procurementTimeline,
    procurementVerifications,
    warehouseVerifications,
    warehouseWorkflow,
    warehouseZones,
  };
  const approvedStatuses = new Set<string>(Object.values(OPERATIONS_STATUS));
  const statusValues = collectValuesForMatchingKeys(payload, /Status$|^status$/);

  assert.ok(statusValues.length > 0);
  assert.ok(statusValues.every((status) => approvedStatuses.has(status)));
  assert.deepEqual(
    new Set(statusValues),
    new Set(Object.values(OPERATIONS_STATUS)),
  );
});

test("operations payload and copy contain no commercial, personal or warehouse claims", () => {
  const payload = {
    copy: operationsCopy,
    procurementOrders,
    procurementSuppliers,
    procurementTimeline,
    procurementVerifications,
    warehouseVerifications,
    warehouseWorkflow,
    warehouseZones,
  };
  const fieldNames = collectFieldNames(payload);
  const serialized = JSON.stringify(payload);

  assert.ok(fieldNames.every((fieldName) => !bannedDataField.test(fieldName)));
  assert.doesNotMatch(serialized, fullUzbekPhonePattern);
  assert.doesNotMatch(serialized, monetaryClaimPattern);
  assert.doesNotMatch(serialized, unitClaimPattern);
  assert.doesNotMatch(serialized, calendarClaimPattern);
  assert.doesNotMatch(serialized, /\/Users\/|\.local-data|улица|квартира|street|apartment/i);
  assert.doesNotMatch(serialized, /Samsung|Kärcher|Toshiba|Ташкент|Toshkent/i);
});

test("operations UI is local-only and contains no persistence or network surface", async () => {
  await Promise.all(
    operationsFiles.map((file) => access(path.resolve(process.cwd(), file))),
  );
  const sources = await Promise.all(
    operationsFiles.map((file) => readFile(path.resolve(process.cwd(), file), "utf8")),
  );
  const combined = sources.join("\n");

  assert.doesNotMatch(combined, forbiddenRuntimeApi);
  assert.doesNotMatch(combined, /\b(?:POST|PUT|PATCH|DELETE)\b/);
  assert.doesNotMatch(combined, /app\/api|route\.ts|action=/i);
});

test("operations UI keeps semantic desktop tables and intentional mobile cards", async () => {
  const [warehouseSource, procurementSource] = await Promise.all([
    readFile(
      path.resolve(process.cwd(), "components/backoffice/warehouse-operations.tsx"),
      "utf8",
    ),
    readFile(
      path.resolve(process.cwd(), "components/backoffice/procurement-operations.tsx"),
      "utf8",
    ),
  ]);

  for (const source of [warehouseSource, procurementSource]) {
    assert.match(source, /<ol/);
    assert.match(source, /<table/);
    assert.match(source, /md:hidden/);
    assert.match(source, /min-h-11/);
    assert.match(source, /aria-live="polite"/);
    assert.match(source, /aria-expanded=/);
  }
});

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

function collectValuesByKey(value: unknown, targetKey: string): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry) => collectValuesByKey(entry, targetKey));
  }
  if (!isRecord(value)) {
    return [];
  }

  return Object.entries(value).flatMap(([key, entry]) => {
    const ownValue = key === targetKey && typeof entry === "string" ? [entry] : [];
    return [...ownValue, ...collectValuesByKey(entry, targetKey)];
  });
}

function collectValuesForMatchingKeys(value: unknown, pattern: RegExp): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry) => collectValuesForMatchingKeys(entry, pattern));
  }
  if (!isRecord(value)) {
    return [];
  }

  return Object.entries(value).flatMap(([key, entry]) => {
    const ownValue = pattern.test(key) && typeof entry === "string" ? [entry] : [];
    return [...ownValue, ...collectValuesForMatchingKeys(entry, pattern)];
  });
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
