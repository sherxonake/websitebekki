import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";

import sitemap from "../../app/sitemap";
import robots from "../../app/robots";
import {
  localeCode,
  localeCookieName,
  localePath,
  localeRequestHeaderName,
} from "../../i18n/config";
import { backofficeCopy } from "../../lib/backoffice/copy";
import {
  backofficeAreas,
  backofficeOperator,
  backofficeSnapshot,
} from "../../lib/backoffice/demo-data";
import { backofficePageMetadata } from "../../lib/backoffice/metadata";
import {
  BACKOFFICE_PATH,
  BACKOFFICE_STATUS,
} from "../../lib/backoffice/types";
import { isBackofficeRequestPath, proxy } from "../../proxy";

const forbiddenDemoField = /^(?:address|cost|eta|phone|price|stock)$/i;
const fullUzbekPhonePattern = /(?:\+?998[\s-]?)?\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/;

test("RU and Uzbek Latin backoffice copy have exact key parity", () => {
  const russianKeys = collectShapeKeys(backofficeCopy[localeCode.ru]);
  const uzbekKeys = collectShapeKeys(backofficeCopy[localeCode.uz]);

  assert.deepEqual(uzbekKeys, russianKeys);
  assert.ok(russianKeys.length > 0);
  assert.ok(allStringsArePopulated(backofficeCopy[localeCode.ru]));
  assert.ok(allStringsArePopulated(backofficeCopy[localeCode.uz]));
});

test("global demo banner distinguishes ephemeral operations from browser-local leads", () => {
  const russianBanner = backofficeCopy[localeCode.ru].shell.demoBannerText;
  const uzbekBanner = backofficeCopy[localeCode.uz].shell.demoBannerText;

  assert.match(russianBanner, /операционные записи.*не сохраняются/i);
  assert.match(russianBanner, /заявки.*статусы.*только в этом браузере/i);
  assert.match(uzbekBanner, /operatsion yozuvlar.*saqlanmaydi/i);
  assert.match(uzbekBanner, /murojaatlar.*holati.*faqat shu brauzerda/i);
});

test("demo records are frozen, fictional and contain no commercial or PII fields", () => {
  assert.ok(Object.isFrozen(backofficeAreas));
  assert.ok(backofficeAreas.every((area) => Object.isFrozen(area)));
  assert.ok(Object.isFrozen(backofficeOperator));
  assert.ok(Object.isFrozen(backofficeSnapshot));

  const demoPayload = {
    areas: backofficeAreas,
    operator: backofficeOperator,
    snapshot: backofficeSnapshot,
  };
  const keys = collectFieldNames(demoPayload);
  assert.ok(keys.every((key) => !forbiddenDemoField.test(key)));

  const serialized = JSON.stringify(demoPayload);
  assert.doesNotMatch(serialized, fullUzbekPhonePattern);
  assert.doesNotMatch(serialized, /\/Users\/|\.local-data|street|улица|квартира/i);
  assert.ok(backofficeAreas.every((area) => area.sourceId.startsWith("DEMO-")));
  assert.ok(backofficeAreas.every((area) => area.ownerId.startsWith("DEMO-")));
  assert.ok(backofficeOperator.id.startsWith("DEMO-"));
});

test("overview navigation exposes stable live route contracts", async () => {
  assert.deepEqual(
    backofficeAreas.map((area) => area.path),
    [
      BACKOFFICE_PATH.SALES,
      BACKOFFICE_PATH.WAREHOUSE,
      BACKOFFICE_PATH.PROCUREMENT,
      BACKOFFICE_PATH.CATALOG_QUALITY,
    ],
  );
  assert.deepEqual(
    new Set(backofficeAreas.map((area) => area.status)),
    new Set([
      BACKOFFICE_STATUS.NOT_CONNECTED,
      BACKOFFICE_STATUS.AWAITING_VERIFICATION,
    ]),
  );

  const [copySource, navigationSource, overviewSource] = await Promise.all([
    readFile(path.resolve(process.cwd(), "lib/backoffice/copy.ts"), "utf8"),
    readFile(
      path.resolve(
        process.cwd(),
        "components/backoffice/backoffice-navigation.tsx",
      ),
      "utf8",
    ),
    readFile(
      path.resolve(
        process.cwd(),
        "app/[locale]/(backoffice)/backoffice/page.tsx",
      ),
      "utf8",
    ),
  ]);
  assert.doesNotMatch(
    [copySource, navigationSource, overviewSource].join("\n"),
    /forthcoming|Скоро|Tez orada/i,
  );
});

test("public sitemap and navigation exclude backoffice routes", async () => {
  assert.ok(sitemap().every((entry) => !entry.url.includes("/backoffice")));

  const robotsPayload = JSON.stringify(robots());
  assert.match(robotsPayload, /\/ru\/backoffice/);
  assert.match(robotsPayload, /\/uz\/backoffice/);

  const publicChrome = await Promise.all([
    readFile(path.resolve(process.cwd(), "components/site-header.tsx"), "utf8"),
    readFile(path.resolve(process.cwd(), "components/site-footer.tsx"), "utf8"),
  ]);
  assert.doesNotMatch(publicChrome.join("\n"), /backoffice/i);
});

test("every backoffice route owns localized metadata and an exact self-canonical", async () => {
  const contracts = [
    {
      id: "overview",
      path: BACKOFFICE_PATH.OVERVIEW,
      createMetadata: backofficePageMetadata.overview,
      routeFile: "app/[locale]/(backoffice)/backoffice/page.tsx",
      accessor: "overview",
    },
    {
      id: "sales",
      path: BACKOFFICE_PATH.SALES,
      createMetadata: backofficePageMetadata.sales,
      routeFile: "app/[locale]/(backoffice)/backoffice/sales/page.tsx",
      accessor: "sales",
    },
    {
      id: "warehouse",
      path: BACKOFFICE_PATH.WAREHOUSE,
      createMetadata: backofficePageMetadata.warehouse,
      routeFile: "app/[locale]/(backoffice)/backoffice/warehouse/page.tsx",
      accessor: "warehouse",
    },
    {
      id: "procurement",
      path: BACKOFFICE_PATH.PROCUREMENT,
      createMetadata: backofficePageMetadata.procurement,
      routeFile: "app/[locale]/(backoffice)/backoffice/procurement/page.tsx",
      accessor: "procurement",
    },
    {
      id: "catalog-quality",
      path: BACKOFFICE_PATH.CATALOG_QUALITY,
      createMetadata: backofficePageMetadata.catalogQuality,
      routeFile:
        "app/[locale]/(backoffice)/backoffice/catalog-quality/page.tsx",
      accessor: "catalogQuality",
    },
  ] as const;

  for (const contract of contracts) {
    const russianMetadata = contract.createMetadata(localeCode.ru);
    const uzbekMetadata = contract.createMetadata(localeCode.uz);

    for (const [locale, metadata] of [
      [localeCode.ru, russianMetadata],
      [localeCode.uz, uzbekMetadata],
    ] as const) {
      assert.ok(
        typeof metadata.title === "string" && metadata.title.trim().length > 0,
        `${contract.id} title`,
      );
      assert.ok(
        typeof metadata.description === "string" &&
          metadata.description.trim().length > 0,
        `${contract.id} description`,
      );
      assert.equal(
        metadata.alternates?.canonical,
        localePath(locale, contract.path),
        `${contract.id} ${locale} canonical`,
      );
    }

    assert.notEqual(
      russianMetadata.title,
      uzbekMetadata.title,
      `${contract.id} title must be localized`,
    );
    assert.notEqual(
      russianMetadata.description,
      uzbekMetadata.description,
      `${contract.id} description must be localized`,
    );

    const routeSource = await readFile(
      path.resolve(process.cwd(), contract.routeFile),
      "utf8",
    );
    assert.match(
      routeSource,
      new RegExp(`backofficePageMetadata\\.${contract.accessor}\\(locale\\)`),
      `${contract.id} route metadata wiring`,
    );
  }

  const backofficeLayout = await readFile(
    path.resolve(
      process.cwd(),
      "app/[locale]/(backoffice)/backoffice/layout.tsx",
    ),
    "utf8",
  );
  assert.doesNotMatch(backofficeLayout, /canonical/);
  assert.match(backofficeLayout, /index:\s*false/);
  assert.match(backofficeLayout, /follow:\s*false/);
  assert.match(backofficeLayout, /nocache:\s*true/);
  assert.match(backofficeLayout, /noimageindex:\s*true/);
  assert.match(backofficeLayout, /openGraph:\s*null/);
  assert.match(backofficeLayout, /twitter:\s*null/);
});

test("backoffice path matching is segment-exact", () => {
  const backofficePaths = [
    "/backoffice",
    "/backoffice/",
    "/backoffice/sales",
    "/ru/backoffice",
    "/ru/backoffice/warehouse",
    "/uz/backoffice/catalog-quality",
  ];
  const storefrontPaths = [
    "/backoffice-tools",
    "/ru/backoffice-tools",
    "/uz/backofficeish",
    "/ru/catalog/backoffice",
  ];

  assert.ok(backofficePaths.every(isBackofficeRequestPath));
  assert.ok(storefrontPaths.every((pathname) => !isBackofficeRequestPath(pathname)));
});

test("backoffice proxy responses keep locale routing without writing cookies", () => {
  for (const locale of [localeCode.ru, localeCode.uz]) {
    const response = proxy(
      new NextRequest(`https://zeta.uz/${locale}/backoffice/sales`),
    );

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("set-cookie"), null);
    assert.equal(response.cookies.get(localeCookieName), undefined);
    assert.equal(
      response.headers.get(
        `x-middleware-request-${localeRequestHeaderName}`,
      ),
      locale,
    );
  }

  for (const [pathname, expectedLocation] of [
    ["/backoffice", "https://zeta.uz/ru/backoffice"],
    [
      "/backoffice/procurement",
      "https://zeta.uz/ru/backoffice/procurement",
    ],
  ] as const) {
    const redirect = proxy(new NextRequest(`https://zeta.uz${pathname}`));
    assert.equal(redirect.status, 307);
    assert.equal(redirect.headers.get("location"), expectedLocation);
    assert.equal(redirect.headers.get("set-cookie"), null);
    assert.equal(redirect.cookies.get(localeCookieName), undefined);
  }
});

test("storefront locale cookie behavior remains unchanged", () => {
  for (const pathname of ["/ru/catalog", "/ru/backoffice-tools"]) {
    const response = proxy(new NextRequest(`https://zeta.uz${pathname}`));

    assert.equal(response.status, 200);
    assert.equal(response.cookies.get(localeCookieName)?.value, localeCode.ru);
    assert.match(response.headers.get("set-cookie") ?? "", /zeta\.locale=ru/);
  }
});

test("route groups retain public URLs and isolate the internal shell", async () => {
  const routeFiles = [
    "app/[locale]/(storefront)/page.tsx",
    "app/[locale]/(storefront)/catalog/page.tsx",
    "app/[locale]/(storefront)/catalog/[slug]/page.tsx",
    "app/[locale]/(storefront)/cart/page.tsx",
    "app/[locale]/(storefront)/checkout/page.tsx",
    "app/[locale]/(storefront)/order/success/page.tsx",
    "app/[locale]/(storefront)/track/page.tsx",
    "app/[locale]/(backoffice)/backoffice/layout.tsx",
    "app/[locale]/(backoffice)/backoffice/page.tsx",
    "app/[locale]/(backoffice)/backoffice/sales/page.tsx",
    "app/[locale]/(backoffice)/backoffice/warehouse/page.tsx",
    "app/[locale]/(backoffice)/backoffice/procurement/page.tsx",
    "app/[locale]/(backoffice)/backoffice/catalog-quality/page.tsx",
  ];

  await Promise.all(
    routeFiles.map((routeFile) => access(path.resolve(process.cwd(), routeFile))),
  );

  const localeRootLayout = await readFile(
    path.resolve(process.cwd(), "app/[locale]/layout.tsx"),
    "utf8",
  );
  assert.doesNotMatch(localeRootLayout, /CartProvider|SiteHeader|SiteFooter/);

  const backofficeLayout = await readFile(
    path.resolve(process.cwd(), "app/[locale]/(backoffice)/backoffice/layout.tsx"),
    "utf8",
  );
  assert.match(backofficeLayout, /index:\s*false/);
  assert.match(backofficeLayout, /follow:\s*false/);
});

test("mobile backoffice menu is an isolated accessible client interaction", async () => {
  const [shellSource, mobileMenuSource] = await Promise.all([
    readFile(
      path.resolve(
        process.cwd(),
        "components/backoffice/backoffice-shell.tsx",
      ),
      "utf8",
    ),
    readFile(
      path.resolve(
        process.cwd(),
        "components/backoffice/backoffice-mobile-menu.tsx",
      ),
      "utf8",
    ),
  ]);

  assert.doesNotMatch(shellSource, /^["']use client["'];/);
  assert.doesNotMatch(shellSource, /<details|<summary/);
  assert.match(mobileMenuSource, /^["']use client["'];/);
  assert.match(mobileMenuSource, /usePathname/);
  assert.match(mobileMenuSource, /event\.key !== "Escape"/);
  assert.match(mobileMenuSource, /menuButtonRef\.current\?\.focus\(\)/);
  assert.match(mobileMenuSource, /aria-expanded=\{isOpen\}/);
  assert.ok(backofficeCopy[localeCode.ru].shell.openMenuLabel.length > 0);
  assert.ok(backofficeCopy[localeCode.ru].shell.closeMenuLabel.length > 0);
  assert.ok(backofficeCopy[localeCode.uz].shell.openMenuLabel.length > 0);
  assert.ok(backofficeCopy[localeCode.uz].shell.closeMenuLabel.length > 0);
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
