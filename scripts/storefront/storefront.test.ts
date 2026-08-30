import assert from "node:assert/strict";
import { readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { PUBLISH_STATUS } from "../../lib/catalog-domain/types";
import { createStorefrontRepository } from "../../lib/storefront/repository-core";
import {
  STOREFRONT_SNAPSHOT_COUNT,
  STOREFRONT_SNAPSHOT_FIELDS,
  parseStorefrontSnapshot,
} from "../../lib/storefront/snapshot";
import {
  STOREFRONT_PAGE_SIZE,
  STOREFRONT_QUANTITY_LIMIT,
} from "../../lib/storefront/types";
import {
  sanitizeSelectionStoragePayload,
  SELECTION_STORAGE_RULES,
} from "../../lib/storefront/selection-storage";
import {
  STOREFRONT_EXPORT_SOURCE,
  exportStorefrontSnapshot,
} from "../catalog/export-storefront";

const TRACKED_SNAPSHOT_PATH = path.resolve(
  process.cwd(),
  "data/catalog/storefront-preview.json",
);

const PRODUCT_DTO_FIELDS = [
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

async function readJson(filePath: string): Promise<unknown> {
  return JSON.parse(await readFile(filePath, "utf8")) as unknown;
}

test("tracked snapshot contains exactly 75 strict blocked rows", async () => {
  const parsed = parseStorefrontSnapshot(await readJson(TRACKED_SNAPSHOT_PATH));
  assert.equal(parsed.length, STOREFRONT_SNAPSHOT_COUNT);
  assert.equal(new Set(parsed.map((product) => product.id)).size, parsed.length);
  assert.equal(new Set(parsed.map((product) => product.slug)).size, parsed.length);
  assert.ok(
    parsed.every((product) => product.publishStatus === PUBLISH_STATUS.BLOCKED),
  );
  for (const product of parsed) {
    assert.deepEqual(Object.keys(product).sort(), [...STOREFRONT_SNAPSHOT_FIELDS].sort());
  }
});

test("export is deterministic and matches the tracked snapshot", async (context) => {
  const temporaryDirectory = await import("node:fs/promises").then(({ mkdtemp }) =>
    mkdtemp(path.join(tmpdir(), "zeta-storefront-")),
  );
  context.after(() => rm(temporaryDirectory, { recursive: true, force: true }));
  const destinationPath = path.join(temporaryDirectory, "preview.json");
  const first = await exportStorefrontSnapshot({
    sourcePath: STOREFRONT_EXPORT_SOURCE,
    destinationPath,
  });
  const second = await exportStorefrontSnapshot({
    sourcePath: STOREFRONT_EXPORT_SOURCE,
    destinationPath,
  });
  const tracked = await readFile(TRACKED_SNAPSHOT_PATH, "utf8");
  assert.equal(first, second);
  assert.equal(second, tracked);
});

test("repository joins canonical taxonomy without commercial or source fields", async () => {
  const repository = createStorefrontRepository(
    await readJson(TRACKED_SNAPSHOT_PATH),
  );
  const products = repository.list();
  assert.equal(products.length, STOREFRONT_SNAPSHOT_COUNT);
  assert.ok(products.every((product) => product.departmentNameRu.length > 0));
  assert.ok(products.every((product) => product.categoryNameUzLatn.length > 0));
  for (const product of products) {
    assert.deepEqual(Object.keys(product).sort(), [...PRODUCT_DTO_FIELDS].sort());
    const serialized = JSON.stringify(product);
    assert.doesNotMatch(
      serialized,
      /price|stock|inventory|warranty|delivery|source|image|\/Users\/|\.local-data/i,
    );
  }
  assert.deepEqual(repository.list(), products);
  assert.notEqual(repository.list(), products);
});

test("query supports search and all filters", async () => {
  const repository = createStorefrontRepository(
    await readJson(TRACKED_SNAPSHOT_PATH),
  );
  const samsungLaundry = repository.query({
    q: "Samsung",
    department: "bytovaya-tehnika",
    category: "stirka",
    brand: "sAmSuNg",
  });
  assert.ok(samsungLaundry.totalItems > 0);
  assert.ok(
    samsungLaundry.items.every(
      (product) =>
        product.brand === "Samsung" &&
        product.departmentId === "dept-appliances" &&
        product.categoryId === "cat-laundry",
    ),
  );
  assert.equal(samsungLaundry.filters.department, "bytovaya-tehnika");
  assert.equal(samsungLaundry.filters.category, "stirka");
  assert.equal(samsungLaundry.filters.brand, "Samsung");

  const byId = repository.query({ department: "dept-appliances" });
  assert.ok(byId.totalItems > 0);
  assert.ok(
    byId.items.every((product) => product.departmentId === "dept-appliances"),
  );
  assert.equal(repository.query({ q: "definitely-not-a-product" }).totalItems, 0);
});

test("query paginates at 12 and exposes contextual facets", async () => {
  const repository = createStorefrontRepository(
    await readJson(TRACKED_SNAPSHOT_PATH),
  );
  const first = repository.query();
  const last = repository.query({ page: 99 });
  assert.equal(first.pageSize, STOREFRONT_PAGE_SIZE);
  assert.equal(first.items.length, STOREFRONT_PAGE_SIZE);
  assert.equal(first.totalItems, STOREFRONT_SNAPSHOT_COUNT);
  assert.equal(first.totalPages, Math.ceil(75 / STOREFRONT_PAGE_SIZE));
  assert.equal(last.page, first.totalPages);
  assert.equal(last.items.length, 3);
  assert.equal(
    first.facets.departments.reduce((sum, facet) => sum + facet.count, 0),
    STOREFRONT_SNAPSHOT_COUNT,
  );
  assert.equal(
    first.facets.brands.reduce((sum, facet) => sum + facet.count, 0),
    STOREFRONT_SNAPSHOT_COUNT,
  );

  const appliances = repository.query({ department: "bytovaya-tehnika" });
  assert.ok(
    appliances.facets.categories.every((facet) =>
      [
        "stirka",
        "holodilniki",
        "televizory",
        "kuhonnaya-tehnika",
        "klimat",
      ].includes(facet.value),
    ),
  );
});

test("lookup, featured and related results are deterministic", async () => {
  const repository = createStorefrontRepository(
    await readJson(TRACKED_SNAPSHOT_PATH),
  );
  const featured = repository.featured(8);
  assert.equal(featured.length, 8);
  assert.equal(new Set(featured.map((product) => product.categoryId)).size, 8);
  assert.deepEqual(repository.featured(8), featured);

  const current = featured[0];
  assert.ok(current);
  assert.deepEqual(repository.getBySlug(current.slug), current);
  assert.equal(repository.getBySlug("missing-product"), null);
  const related = repository.related(current.slug, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((product) => product.id !== current.id));
  assert.equal(related[0]?.categoryId, current.categoryId);
});

test("line resolver validates ids, quantities and duplicate totals", async () => {
  const repository = createStorefrontRepository(
    await readJson(TRACKED_SNAPSHOT_PATH),
  );
  const [first, second] = repository.list();
  assert.ok(first);
  assert.ok(second);
  const result = repository.resolveLines([
    { id: first.id, quantity: 2 },
    { id: second.id, quantity: 1 },
    { id: first.id, quantity: 3 },
    { id: "missing-id", quantity: 1 },
    { id: second.id, quantity: 0 },
  ]);
  assert.deepEqual(
    result.lines.map((line) => [line.product.id, line.quantity]),
    [[first.id, 5]],
  );
  assert.deepEqual(result.missingIds, ["missing-id"]);
  assert.deepEqual(result.invalidQuantityIds, [second.id]);

  const overflow = repository.resolveLines([
    { id: first.id, quantity: STOREFRONT_QUANTITY_LIMIT.MAX },
    { id: first.id, quantity: 1 },
  ]);
  assert.equal(overflow.lines.length, 0);
  assert.deepEqual(overflow.invalidQuantityIds, [first.id]);
});

test("strict snapshot validation rejects extra fields and duplicates", async () => {
  const parsed = parseStorefrontSnapshot(await readJson(TRACKED_SNAPSHOT_PATH));
  const withExtraField: unknown = [
    { ...parsed[0], price: 100 },
    ...parsed.slice(1),
  ];
  assert.throws(() => parseStorefrontSnapshot(withExtraField));

  const withDuplicate = parsed.map((product, index) =>
    index === 1 ? { ...product, id: parsed[0]?.id ?? product.id } : product,
  );
  assert.throws(
    () => parseStorefrontSnapshot(withDuplicate),
    /duplicate id/,
  );
});

test("selection storage sanitizer normalizes ids and returns fresh exact rows", () => {
  const sourceLine = {
    id: "  cand-safe-selection  ",
    quantity: 2,
    price: 99_000,
    product: { title: "must not persist" },
  };
  const sanitized = sanitizeSelectionStoragePayload({
    version: 2,
    items: [sourceLine, { id: "invalid", quantity: 0, stock: 5 }],
  });

  assert.deepEqual(sanitized, [{ id: "cand-safe-selection", quantity: 2 }]);
  assert.deepEqual(Object.keys(sanitized[0] ?? {}).sort(), ["id", "quantity"]);
  sourceLine.quantity = 9;
  assert.equal(sanitized[0]?.quantity, 2);
});

test("selection storage sanitizer rejects blank and overlength normalized ids", () => {
  const maximumLengthId = "a".repeat(
    SELECTION_STORAGE_RULES.MAXIMUM_ID_LENGTH,
  );
  const sanitized = sanitizeSelectionStoragePayload({
    version: SELECTION_STORAGE_RULES.VERSION,
    items: [
      { id: "   ", quantity: 1 },
      { id: ` ${"b".repeat(SELECTION_STORAGE_RULES.MAXIMUM_ID_LENGTH + 1)} `, quantity: 1 },
      { id: ` ${maximumLengthId} `, quantity: 1 },
    ],
  });

  assert.deepEqual(sanitized, [{ id: maximumLengthId, quantity: 1 }]);
});

test("selection storage sanitizer deterministically merges duplicate ids and caps quantity", () => {
  const sanitized = sanitizeSelectionStoragePayload({
    version: SELECTION_STORAGE_RULES.VERSION,
    items: [
      { id: "cand-first", quantity: 2 },
      { id: " cand-second ", quantity: 15 },
      { id: "cand-first", quantity: 3, price: 1 },
      { id: "cand-second", quantity: 10, stock: 1 },
    ],
  });

  assert.deepEqual(sanitized, [
    { id: "cand-first", quantity: 5 },
    {
      id: "cand-second",
      quantity: SELECTION_STORAGE_RULES.MAXIMUM_QUANTITY,
    },
  ]);
  for (const line of sanitized) {
    assert.deepEqual(Object.keys(line).sort(), ["id", "quantity"]);
  }
});

test("selection storage sanitizer caps distinct rows but still merges accepted ids", () => {
  const distinctItems = Array.from(
    { length: SELECTION_STORAGE_RULES.MAXIMUM_DISTINCT_ITEMS + 3 },
    (_, index) => ({ id: `cand-${String(index).padStart(3, "0")}`, quantity: 1 }),
  );
  const sanitized = sanitizeSelectionStoragePayload({
    version: SELECTION_STORAGE_RULES.VERSION,
    items: [
      ...distinctItems,
      { id: "cand-000", quantity: SELECTION_STORAGE_RULES.MAXIMUM_QUANTITY },
    ],
  });

  assert.equal(
    sanitized.length,
    SELECTION_STORAGE_RULES.MAXIMUM_DISTINCT_ITEMS,
  );
  assert.equal(
    sanitized[0]?.quantity,
    SELECTION_STORAGE_RULES.MAXIMUM_QUANTITY,
  );
  assert.equal(
    sanitized.at(-1)?.id,
    `cand-${String(SELECTION_STORAGE_RULES.MAXIMUM_DISTINCT_ITEMS - 1).padStart(3, "0")}`,
  );
});
