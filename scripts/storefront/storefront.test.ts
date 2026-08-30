import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { access, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";

import ruDictionary from "../../i18n/dictionaries/ru";
import uzDictionary from "../../i18n/dictionaries/uz";
import { getPageCopy } from "../../i18n/page-copy";
import { PUBLISH_STATUS } from "../../lib/catalog-domain/types";
import { siteConfig } from "../../lib/site";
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
import { isLocaleNeutralMetadataPath, proxy } from "../../proxy";

const TRACKED_SNAPSHOT_PATH = path.resolve(
  process.cwd(),
  "data/catalog/storefront-preview.json",
);

const LEGACY_PRODUCT_ARTIFACTS = [
  "public/og.png",
  "public/products/zeta-ellipse-e8-v2.png",
  "public/products/zeta-ellipse-e8.png",
  "public/products/zeta-run-pro-v2.png",
  "public/products/zeta-run-pro.png",
  "public/products/zeta-station-x5-v2.png",
  "public/products/zeta-station-x5.png",
  "lib/products.ts",
  "components/product-media.tsx",
  "docs/product-image-prompts.md",
  "docs/product-image-v2-prompts.md",
] as const;

const LEGACY_RUNTIME_MARKERS = [
  "/og.png",
  "/products/zeta-",
  "zt-run-pro",
  "zt-ellipse-e8",
  "zt-station-x5",
  "ZETA RUN PRO",
  "ZETA ELLIPSE E8",
  "ZETA STATION X5",
  "24_900_000",
  "18_500_000",
  "32_900_000",
] as const;

const RUNTIME_SOURCE_EXTENSIONS = new Set([".css", ".js", ".jsx", ".ts", ".tsx"]);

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

async function listRuntimeSourceFiles(directoryPath: string): Promise<string[]> {
  const entries = await readdir(directoryPath, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directoryPath, entry.name);

      if (entry.isDirectory()) {
        return listRuntimeSourceFiles(entryPath);
      }

      return RUNTIME_SOURCE_EXTENSIONS.has(path.extname(entry.name)) ? [entryPath] : [];
    }),
  );

  return nestedFiles.flat();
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

test("social image metadata uses the neutral generated ZETA endpoint", async () => {
  const imageSource = await readFile(
    path.resolve(process.cwd(), "app/opengraph-image.tsx"),
    "utf8",
  );
  const localeLayoutSource = await readFile(
    path.resolve(process.cwd(), "app/[locale]/layout.tsx"),
    "utf8",
  );
  const metadataSource = await readFile(
    path.resolve(process.cwd(), "i18n/metadata.ts"),
    "utf8",
  );
  const globalNotFoundSource = await readFile(
    path.resolve(process.cwd(), "app/global-not-found.tsx"),
    "utf8",
  );
  const [
    homeSource,
    catalogSource,
    productSource,
    cartSource,
    checkoutSource,
    successSource,
    trackSource,
  ] = await Promise.all(
    [
      "app/[locale]/(storefront)/page.tsx",
      "app/[locale]/(storefront)/catalog/page.tsx",
      "app/[locale]/(storefront)/catalog/[slug]/page.tsx",
      "app/[locale]/(storefront)/cart/page.tsx",
      "app/[locale]/(storefront)/checkout/page.tsx",
      "app/[locale]/(storefront)/order/success/page.tsx",
      "app/[locale]/(storefront)/track/page.tsx",
    ].map((relativePath) =>
      readFile(path.resolve(process.cwd(), relativePath), "utf8"),
    ),
  );

  assert.deepEqual(siteConfig.socialImage, {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "ZETA.UZ — техника для дома и бизнеса",
  });
  assert.equal(
    ruDictionary.common.socialImageAlt,
    "ZETA.UZ — техника для дома и бизнеса",
  );
  assert.equal(
    uzDictionary.common.socialImageAlt,
    "ZETA.UZ — uy va biznes uchun texnika",
  );
  assert.doesNotMatch(
    `${ruDictionary.common.socialImageAlt} ${uzDictionary.common.socialImageAlt}`,
    /warehouse|склад|ombor|stock|inventory|в наличии|mavjud/i,
  );

  assert.match(imageSource, /import \{ ImageResponse \} from "next\/og"/);
  assert.match(imageSource, /width: 1200/);
  assert.match(imageSource, /height: 630/);
  assert.match(imageSource, /export const contentType = "image\/png"/);
  assert.match(imageSource, /#f4f0e7/);
  assert.match(imageSource, /#171c1f/);
  assert.match(imageSource, /#ff4b13/);
  assert.doesNotMatch(
    imageSource,
    /https?:|<img|fetch\(|warehouse|склад|ombor|stock|inventory|в наличии|mavjud|treadmill|беговая|yugurish|samsung|kärcher|toshiba/i,
  );
  assert.match(
    localeLayoutSource,
    /const socialImage = getSocialImageMetadata\(dictionary\.common\.socialImageAlt\)/,
  );
  assert.equal(
    (localeLayoutSource.match(/images: \[socialImage\]/g) ?? []).length,
    2,
    "locale layout must use the same localized image object for Open Graph and Twitter",
  );
  assert.match(
    metadataSource,
    /const socialImage = getSocialImageMetadata\(dictionary\.common\.socialImageAlt\)/,
  );
  assert.equal(
    (metadataSource.match(/images: \[socialImage\]/g) ?? []).length,
    2,
    "private metadata must use the same localized image object for Open Graph and Twitter",
  );
  assert.doesNotMatch(
    `${localeLayoutSource}\n${metadataSource}`,
    /images: \[siteConfig\.socialImage\.url\]/,
  );
  assert.match(localeLayoutSource, /metadataBase: getSiteUrl\(\)/);
  assert.match(globalNotFoundSource, /metadataBase: getSiteUrl\(\)/);

  for (const [route, source] of [
    ["/", homeSource],
    ["/catalog", catalogSource],
    ["/catalog/[slug]", productSource],
  ] as const) {
    assert.doesNotMatch(
      source,
      /\b(?:openGraph|twitter)\s*:/,
      `${route} must inherit localized social images from the locale layout`,
    );
  }
  for (const [route, source, pathExpression] of [
    ["/cart", cartSource, /path: "\/cart"/],
    ["/checkout", checkoutSource, /path: "\/checkout"/],
    ["/order/success", successSource, /path: "\/order\/success"/],
    ["/track", trackSource, /path: "\/track"/],
  ] as const) {
    assert.match(source, /getPrivatePageMetadata/);
    assert.match(source, pathExpression, `${route} must use its private metadata path`);
  }

  const metadataRuntimeCheck = spawnSync(
    process.execPath,
    [
      "--conditions=react-server",
      "--import",
      "tsx",
      "--input-type=module",
      "--eval",
      `
        const { getPrivatePageMetadata, getSocialImageMetadata } = await import("./i18n/metadata.ts");
        const inheritedPaths = ["/", "/catalog", "/catalog/[slug]"];
        const privatePaths = ["/cart", "/checkout", "/order/success", "/track"];
        const rows = [];
        for (const locale of ["ru", "uz"]) {
          const dictionaryExport = (await import("./i18n/dictionaries/" + locale + ".ts")).default;
          const dictionary = dictionaryExport.default ?? dictionaryExport;
          const inheritedImage = getSocialImageMetadata(dictionary.common.socialImageAlt);
          for (const route of inheritedPaths) {
            rows.push({ locale, route, openGraphImages: [inheritedImage], twitterImages: [inheritedImage] });
          }
          for (const route of privatePaths) {
            const metadata = await getPrivatePageMetadata({ locale, path: route, title: "Test", description: "Test" });
            rows.push({
              locale,
              route,
              openGraphImages: metadata.openGraph?.images,
              twitterImages: metadata.twitter?.images,
            });
          }
        }
        process.stdout.write(JSON.stringify(rows));
      `,
    ],
    {
      cwd: process.cwd(),
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_PATH: path.resolve(process.cwd(), "node_modules/next/dist/compiled"),
      },
    },
  );
  assert.equal(metadataRuntimeCheck.status, 0, metadataRuntimeCheck.stderr);
  const metadataRows = JSON.parse(metadataRuntimeCheck.stdout) as Array<{
    locale: string;
    route: string;
    openGraphImages: unknown;
    twitterImages: unknown;
  }>;
  assert.equal(metadataRows.length, 14);
  for (const row of metadataRows) {
    assert.ok(row.locale === "ru" || row.locale === "uz");
    const expectedAlt =
      row.locale === "ru"
        ? ruDictionary.common.socialImageAlt
        : uzDictionary.common.socialImageAlt;
    const expectedImages = [{ ...siteConfig.socialImage, alt: expectedAlt }];
    assert.deepEqual(
      row.openGraphImages,
      expectedImages,
      `${row.locale}${row.route} Open Graph alt must match its locale dictionary`,
    );
    assert.deepEqual(
      row.twitterImages,
      expectedImages,
      `${row.locale}${row.route} Twitter alt must match its locale dictionary`,
    );
  }

  assert.equal(isLocaleNeutralMetadataPath("/opengraph-image"), true);
  assert.equal(isLocaleNeutralMetadataPath("/opengraph-image-tools"), false);
  assert.equal(isLocaleNeutralMetadataPath("/ru/opengraph-image"), false);
  const metadataResponse = proxy(
    new NextRequest("https://zeta.uz/opengraph-image"),
  );
  assert.equal(metadataResponse.status, 200);
  assert.equal(metadataResponse.headers.get("location"), null);
  assert.equal(metadataResponse.headers.get("set-cookie"), null);
});

test("legacy fabricated product fixture is absent from runtime and public paths", async () => {
  for (const relativePath of LEGACY_PRODUCT_ARTIFACTS) {
    await assert.rejects(
      access(path.resolve(process.cwd(), relativePath)),
      (error: unknown) => (error as NodeJS.ErrnoException).code === "ENOENT",
      `${relativePath} must stay deleted`,
    );
  }

  const runtimeFiles = (
    await Promise.all(
      ["app", "components", "lib"].map((directory) =>
        listRuntimeSourceFiles(path.resolve(process.cwd(), directory)),
      ),
    )
  ).flat();
  const runtimeSource = (
    await Promise.all(runtimeFiles.map((filePath) => readFile(filePath, "utf8")))
  ).join("\n");

  for (const marker of LEGACY_RUNTIME_MARKERS) {
    assert.equal(
      runtimeSource.includes(marker),
      false,
      `legacy runtime marker must stay absent: ${marker}`,
    );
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

test("checkout creates a local demo lead only after exact server resolution", async () => {
  const checkoutSource = await readFile(
    path.resolve(process.cwd(), "components/checkout-form.tsx"),
    "utf8",
  );
  const resolverIndex = checkoutSource.indexOf('fetch("/api/catalog/resolve"');
  const createIndex = checkoutSource.indexOf("createDemoLead({");
  const clearIndex = checkoutSource.indexOf("clearCart();");
  const navigateIndex = checkoutSource.indexOf("router.push(");

  assert.ok(resolverIndex >= 0);
  assert.ok(createIndex > resolverIndex);
  assert.ok(clearIndex > createIndex);
  assert.ok(navigateIndex > clearIndex);
  assert.match(checkoutSource, /isExactResolution\(value, items\)/);
  assert.match(checkoutSource, /DEMO_LEAD_CHANNEL\.SITE/);
  assert.match(checkoutSource, /DEMO_LEAD_OWNER_TOKEN\.OPERATOR/);
  assert.match(checkoutSource, /focus-within:outline/);
  assert.match(checkoutSource, /\?request=\$\{encodeURIComponent\(result\.lead\.id\)\}/);
  assert.doesNotMatch(checkoutSource, /demo-name|demo-comment|<textarea|type="text"/);
  assert.doesNotMatch(checkoutSource, /price|stock|payment|phone|address/i);
});

test("success and tracking read the shared local registry and preserve request IDs", async () => {
  const [successSource, trackerSource, successPageSource, trackPageSource] =
    await Promise.all(
      [
        "components/demo-leads/local-demo-lead-success.tsx",
        "components/demo-leads/local-demo-lead-tracker.tsx",
        "app/[locale]/(storefront)/order/success/page.tsx",
        "app/[locale]/(storefront)/track/page.tsx",
      ].map((relativePath) =>
        readFile(path.resolve(process.cwd(), relativePath), "utf8"),
      ),
    );

  assert.match(successSource, /useDemoLeads\(\)/);
  assert.match(successSource, /\/track/);
  assert.match(successSource, /\/backoffice\/sales/);
  assert.match(successSource, /encodeURIComponent\(lead\.id\)/);
  assert.match(successSource, /copy\.statusLabels\[lead\.currentStatus\]/);
  assert.match(successSource, /inline-flex min-h-11 items-center justify-center/);
  assert.match(trackerSource, /useDemoLeads\(\)/);
  assert.match(trackerSource, /lead\.history\.map/);
  assert.match(trackerSource, /copy\.statusLabels\[event\.status\]/);
  assert.match(trackerSource, /copy\.unknownTitle/);
  assert.match(trackerSource, /copy\.idleTitle/);
  assert.match(trackerSource, /resultAnnouncement/);
  assert.match(trackerSource, /aria-live="polite"/);
  assert.match(successPageSource, /searchParams: Promise/);
  assert.match(trackPageSource, /searchParams: Promise/);
  assert.match(`${successPageSource}\n${trackPageSource}`, /slice\(0, 160\)/);
});

test("RU and Uzbek Latin local lead flows have exact shape parity and truthful copy", () => {
  const russian = getPageCopy("ru");
  const uzbek = getPageCopy("uz");
  const russianFlow = {
    checkout: russian.checkout,
    success: russian.success,
    track: russian.track,
  };
  const uzbekFlow = {
    checkout: uzbek.checkout,
    success: uzbek.success,
    track: uzbek.track,
  };

  assert.deepEqual(collectShapeKeys(uzbekFlow), collectShapeKeys(russianFlow));
  assert.doesNotMatch(JSON.stringify(uzbekFlow), /[\u0400-\u04FF]/);
  assert.match(JSON.stringify(russianFlow), /только в этом браузере|Только этот браузер/i);
  assert.match(JSON.stringify(russian.success), /не реальный заказ/i);
  assert.match(JSON.stringify(russian.success), /оплата не проводилась/i);
  assert.match(JSON.stringify(russian.selection), /только в этом браузере/i);
  assert.match(JSON.stringify(russian.selection), /ничего не отправляется наружу/i);
  assert.match(JSON.stringify(russian.selection), /локальная демо-заявка/i);
  assert.match(JSON.stringify(uzbek.success), /haqiqiy buyurtma emas/i);
  assert.match(JSON.stringify(uzbek.success), /to‘lov qilinmadi/i);
  assert.match(JSON.stringify(uzbek.selection), /faqat shu brauzerda/i);
  assert.match(JSON.stringify(uzbek.selection), /hech narsa tashqariga yuborilmaydi/i);
  assert.match(JSON.stringify(uzbek.selection), /mahalliy demo-ariza/i);
});

function collectShapeKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) =>
      collectShapeKeys(entry, `${prefix}[${index}]`),
    );
  }
  if (!value || typeof value !== "object") {
    return prefix ? [prefix] : [];
  }

  return Object.entries(value)
    .flatMap(([key, entry]) =>
      collectShapeKeys(entry, prefix ? `${prefix}.${key}` : key),
    )
    .sort();
}
