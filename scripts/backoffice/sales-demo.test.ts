import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { localeCode } from "../../i18n/config";
import { salesCopy } from "../../lib/backoffice/sales-copy";
import {
  SALES_DEMO_PRODUCT_IDS,
  SALES_DEMO_PRODUCT_INPUTS,
  salesDemoCases,
} from "../../lib/backoffice/sales-demo-data";
import { SALES_SAFE_PRODUCT_FIELDS } from "../../lib/backoffice/sales-types";

const forbiddenDemoField = /^(?:address|amount|cost|currency|delivery|payment|price|reservation|reserve|stock|total)$/i;
const fullUzbekPhonePattern = /(?:\+?998[\s-]?)?\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/;
const forbiddenBrowserApi = /\b(?:fetch|axios)\s*\(|\b(?:localStorage|sessionStorage)\b|document\.cookie|navigator\.|window\.|href=["'{`]tel:|["']use server["']|server action/i;

test("RU and Uzbek Latin sales copy have exact shape parity", () => {
  const russianKeys = collectShapeKeys(salesCopy[localeCode.ru]);
  const uzbekKeys = collectShapeKeys(salesCopy[localeCode.uz]);

  assert.deepEqual(uzbekKeys, russianKeys);
  assert.ok(russianKeys.length > 0);
  assert.ok(allStringsArePopulated(salesCopy[localeCode.ru]));
  assert.ok(allStringsArePopulated(salesCopy[localeCode.uz]));

  const serialized = JSON.stringify(salesCopy);
  assert.match(serialized, /ничего не отправляется, не сохраняется/i);
  assert.match(serialized, /hech narsa yuborilmaydi, saqlanmaydi/i);
  assert.doesNotMatch(serialized, /звонок выполнен|звонок соединён|qo‘ng‘iroq amalga oshirildi|qo‘ng‘iroq ulandi/i);
});

test("sales fixtures are deeply frozen, fictional and PII-masked", () => {
  assert.ok(Object.isFrozen(salesDemoCases));
  assert.ok(Object.isFrozen(SALES_DEMO_PRODUCT_INPUTS));
  assert.equal(salesDemoCases.length, 5);

  for (const demoCase of salesDemoCases) {
    assert.ok(Object.isFrozen(demoCase));
    assert.ok(Object.isFrozen(demoCase.productLines));
    assert.match(demoCase.id, /^DEMO-ZT-\d{3}$/);
    assert.match(demoCase.maskedPhone, /•/);
    assert.doesNotMatch(demoCase.maskedPhone, fullUzbekPhonePattern);
    assert.ok((demoCase.maskedPhone.match(/\d/g) ?? []).length <= 5);
    assert.match(demoCase.operatorToken, /^D-\d{2}$/);
    assert.equal(demoCase.customerToken.length, 1);
    assert.ok(demoCase.productLines.every((line) => Object.isFrozen(line)));
  }

  assert.equal(new Set(salesDemoCases.map((demoCase) => demoCase.id)).size, salesDemoCases.length);
});

test("demo records contain no commercial fields or asserted commercial values", () => {
  const keys = collectFieldNames(salesDemoCases);
  assert.ok(keys.every((key) => !forbiddenDemoField.test(key)));

  const serialized = JSON.stringify(salesDemoCases);
  assert.doesNotMatch(serialized, /\b(?:UZS|USD|EUR)\b|сум|so‘m|\$|€|₽/i);
  assert.doesNotMatch(serialized, /в наличии|зарезервирован|бесплатная доставка|mavjud|rezerv qilindi|bepul yetkazib/i);
  assert.doesNotMatch(serialized, /\/Users\/|\.local-data|улица|квартира|street|apartment/i);
});

test("server resolver permits exactly two products and six safe DTO fields", async () => {
  assert.deepEqual(SALES_DEMO_PRODUCT_IDS, [
    "cand-79b9e0762f46c5da59c3",
    "cand-655ab1fa7bb26d967686",
  ]);
  assert.equal(SALES_DEMO_PRODUCT_INPUTS.length, 2);
  assert.deepEqual(
    SALES_SAFE_PRODUCT_FIELDS,
    [
      "id",
      "brand",
      "model",
      "categoryId",
      "categoryNameRu",
      "categoryNameUzLatn",
    ],
  );

  const allowedIds = new Set(SALES_DEMO_PRODUCT_IDS);
  assert.ok(SALES_DEMO_PRODUCT_INPUTS.every((line) => allowedIds.has(line.productId)));
  assert.ok(salesDemoCases.every((demoCase) =>
    demoCase.productLines.every((line) => allowedIds.has(line.productId)),
  ));

  const repositorySource = await readOwnedFile("lib/backoffice/sales-repository.ts");
  assert.match(repositorySource, /import "server-only"/);
  assert.match(repositorySource, /resolveStorefrontLines/);
  assert.match(repositorySource, /SALES_DEMO_PRODUCT_INPUTS\.map/);
  for (const field of SALES_SAFE_PRODUCT_FIELDS) {
    assert.match(repositorySource, new RegExp(`${field}: product\\.${field}`));
  }
  assert.doesNotMatch(
    repositorySource,
    /(?:slug|publishStatus|departmentId|departmentSlug|nameRu|nameUzLatn):\s*product\./,
  );
});

test("client sales boundary contains no catalog snapshot, persistence or network APIs", async () => {
  const clientFiles = [
    "components/backoffice/sales/sales-workspace.tsx",
    "components/backoffice/sales/order-queue.tsx",
    "components/backoffice/sales/customer-summary.tsx",
    "components/backoffice/sales/order-lines.tsx",
    "components/backoffice/sales/status-timeline.tsx",
    "components/backoffice/sales/call-panel.tsx",
    "components/backoffice/sales/task-list.tsx",
    "components/backoffice/sales/operator-card.tsx",
  ];
  const clientSource = (await Promise.all(clientFiles.map(readOwnedFile))).join("\n");

  assert.doesNotMatch(clientSource, /storefront-preview\.json|@\/lib\/storefront|catalog\/snapshot/i);
  assert.doesNotMatch(clientSource, forbiddenBrowserApi);
  assert.doesNotMatch(clientSource, /href\s*=\s*["'{`]tel:/i);

  const pageSource = await readOwnedFile(
    "app/[locale]/(backoffice)/backoffice/sales/page.tsx",
  );
  assert.match(pageSource, /getSalesDemoWorkspace/);
  assert.match(pageSource, /<SalesWorkspace/);
  assert.doesNotMatch(pageSource, forbiddenBrowserApi);
});

function collectShapeKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) => collectShapeKeys(entry, `${prefix}[${index}]`));
  }
  if (!isRecord(value)) {
    return prefix ? [prefix] : [];
  }

  return Object.entries(value)
    .flatMap(([key, entry]) => {
      const nextPath = prefix ? `${prefix}.${key}` : key;
      return collectShapeKeys(entry, nextPath);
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

async function readOwnedFile(relativePath: string): Promise<string> {
  return readFile(path.resolve(process.cwd(), relativePath), "utf8");
}
