import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";

import robots from "../../app/robots";
import sitemap from "../../app/sitemap";
import {
  localeCode,
  localeCookieName,
  localePath,
  localeRequestHeaderName,
} from "../../i18n/config";
import { mobileDemoCopy } from "../../lib/mobile-demo/copy";
import { createMobileDemoMetadata } from "../../lib/mobile-demo/metadata";
import { getMobileDemoWorkspace } from "../../lib/mobile-demo/repository";
import {
  MOBILE_DEMO_PATH,
  MOBILE_SAFE_PRODUCT_FIELDS,
} from "../../lib/mobile-demo/types";
import { isMobileDemoRequestPath, proxy } from "../../proxy";

const mobileDemoFiles = [
  "app/[locale]/(mobile-demo)/mobile-app/layout.tsx",
  "app/[locale]/(mobile-demo)/mobile-app/page.tsx",
  "components/mobile-demo/mobile-app-demo.tsx",
  "components/mobile-demo/mobile-app-screens.tsx",
  "components/mobile-demo/mobile-product-visual.tsx",
  "lib/mobile-demo/types.ts",
  "lib/mobile-demo/copy.ts",
  "lib/mobile-demo/repository.ts",
  "lib/mobile-demo/metadata.ts",
] as const;

const forbiddenProductField = /^(?:address|amount|available|cost|currency|delivery|email|phone|price|quantity|stock|supplier|total)$/i;
const forbiddenRuntimeApi = /(?:\bfetch\s*\(|\baxios(?:\s*\(|\.)|\b(?:localStorage|sessionStorage|indexedDB|document\.cookie|cookies\s*\(|navigator\.|XMLHttpRequest|use server|server action)\b)/i;

test("RU and Uzbek Latin mobile copy have exact populated parity", () => {
  const russian = mobileDemoCopy[localeCode.ru];
  const uzbek = mobileDemoCopy[localeCode.uz];

  assert.deepEqual(collectShapeKeys(uzbek), collectShapeKeys(russian));
  assert.ok(allStringsArePopulated(russian));
  assert.ok(allStringsArePopulated(uzbek));
  assert.doesNotMatch(JSON.stringify(uzbek), /[А-Яа-яЁё]/);
  assert.equal(
    russian.common.priceAvailabilityPending,
    "Цена и наличие уточняются",
  );
  assert.equal(
    uzbek.common.priceAvailabilityPending,
    "Narx va mavjudlik aniqlanmoqda",
  );
  assert.match(russian.request.submitNotice, /ничего не отправляет и не сохраняет/i);
  assert.match(uzbek.request.submitNotice, /hech narsa yubormaydi yoki saqlamaydi/i);
  assert.equal(russian.status.notOrder, "Запрос не отправлен");
  assert.equal(
    russian.status.paymentNotice,
    "Номер заказа не создан, оплата не проводилась.",
  );
  assert.equal(uzbek.status.notOrder, "So‘rov yuborilmadi");
  assert.equal(
    uzbek.status.paymentNotice,
    "Buyurtma raqami yaratilmagan, to‘lov amalga oshirilmagan.",
  );
  assert.match(russian.home.skuZero, /^0 /);
  assert.match(uzbek.home.skuZero, /0 ta/);
  assert.equal(uzbek.nav.selection, "Tanlov");
});

test("mobile workspace exposes exactly eight whitelisted products and total 75", () => {
  for (const locale of [localeCode.ru, localeCode.uz]) {
    const workspace = getMobileDemoWorkspace(locale);

    assert.ok(Object.isFrozen(workspace));
    assert.ok(Object.isFrozen(workspace.products));
    assert.equal(workspace.products.length, 8);
    assert.equal(workspace.totalProducts, 75);

    for (const product of workspace.products) {
      assert.ok(Object.isFrozen(product));
      assert.deepEqual(
        Object.keys(product).sort(),
        [...MOBILE_SAFE_PRODUCT_FIELDS].sort(),
      );
      assert.ok(
        Object.keys(product).every((field) => !forbiddenProductField.test(field)),
      );
      if (locale === localeCode.uz) {
        assert.doesNotMatch(product.categoryName, /[А-Яа-яЁё]/);
      }
    }
  }
});

test("server repository owns snapshot access and client receives no catalog source", async () => {
  const [repositorySource, pageSource, clientSource, screensSource] = await Promise.all([
    readOwnedFile("lib/mobile-demo/repository.ts"),
    readOwnedFile("app/[locale]/(mobile-demo)/mobile-app/page.tsx"),
    readOwnedFile("components/mobile-demo/mobile-app-demo.tsx"),
    readOwnedFile("components/mobile-demo/mobile-app-screens.tsx"),
  ]);

  assert.match(repositorySource, /^import "server-only";/);
  assert.match(repositorySource, /getFeaturedStorefrontProducts\(MOBILE_DEMO_PRODUCT_LIMIT\)/);
  assert.match(repositorySource, /MOBILE_DEMO_PRODUCT_LIMIT = 8/);
  assert.match(pageSource, /getMobileDemoWorkspace\(locale\)/);
  assert.doesNotMatch(
    `${clientSource}\n${screensSource}`,
    /storefront-preview\.json|@\/lib\/storefront|catalog\/snapshot/i,
  );
});

test("mobile demo has no request, persistence, PII-input or external-contact surface", async () => {
  const sources = await Promise.all(mobileDemoFiles.map(readOwnedFile));
  const clientSources = sources.slice(2, 5).join("\n");

  assert.doesNotMatch(clientSources, forbiddenRuntimeApi);
  assert.match('fetch("/api/demo")', forbiddenRuntimeApi);
  assert.match("axios.post('/api/demo')", forbiddenRuntimeApi);
  assert.doesNotMatch(clientSources, /<form\b|<input\b|<textarea\b|<select\b/i);
  assert.doesNotMatch(clientSources, /href\s*=\s*["'{`](?:tel:|mailto:)/i);
  assert.doesNotMatch(clientSources, /\b(?:POST|PUT|PATCH|DELETE)\b/);
  assert.doesNotMatch(clientSources, /app\/api|route\.ts|action=/i);
  assert.match(clientSources, /useState/);
  assert.match(clientSources, /min-h-11/);
  assert.match(clientSources, /copy\.common\.demoBadge/);
  assert.match(clientSources, /copy\.common\.demoNotice/);
  assert.match(clientSources, /data-mobile-screen-heading/);
  assert.match(clientSources, /focus\(\{ preventScroll: true \}\)/);
  assert.match(clientSources, /aria-current=\{isActive \? "page"/);
});

test("route is isolated, private, canonical and absent from public navigation", async () => {
  await Promise.all(
    mobileDemoFiles.map((file) => access(path.resolve(process.cwd(), file))),
  );

  for (const locale of [localeCode.ru, localeCode.uz]) {
    const metadata = createMobileDemoMetadata(locale);
    assert.equal(
      metadata.alternates?.canonical,
      localePath(locale, MOBILE_DEMO_PATH),
    );
    assert.deepEqual(metadata.openGraph, null);
    assert.deepEqual(metadata.twitter, null);
    assert.deepEqual(metadata.robots, {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    });
  }

  assert.ok(sitemap().every((entry) => !entry.url.includes(MOBILE_DEMO_PATH)));
  const robotsPayload = JSON.stringify(robots());
  assert.match(robotsPayload, /\/ru\/mobile-app/);
  assert.match(robotsPayload, /\/uz\/mobile-app/);

  const publicChrome = await Promise.all([
    readOwnedFile("components/site-header.tsx"),
    readOwnedFile("components/site-footer.tsx"),
  ]);
  assert.doesNotMatch(publicChrome.join("\n"), /mobile-app/i);

  const mobileLayout = await readOwnedFile(
    "app/[locale]/(mobile-demo)/mobile-app/layout.tsx",
  );
  assert.doesNotMatch(mobileLayout, /CartProvider|SiteHeader|SiteFooter/);
});

test("mobile demo path matching is segment-exact", () => {
  const demoPaths = [
    "/mobile-app",
    "/mobile-app/",
    "/ru/mobile-app",
    "/ru/mobile-app/preview",
    "/uz/mobile-app",
  ];
  const publicPaths = [
    "/mobile-application",
    "/ru/mobile-apps",
    "/uz/catalog/mobile-app",
    "/catalog",
  ];

  assert.ok(demoPaths.every(isMobileDemoRequestPath));
  assert.ok(publicPaths.every((pathname) => !isMobileDemoRequestPath(pathname)));
});

test("mobile demo locale routing never writes a cookie", () => {
  for (const locale of [localeCode.ru, localeCode.uz]) {
    const response = proxy(
      new NextRequest(`https://zeta.uz/${locale}/mobile-app`),
    );

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("set-cookie"), null);
    assert.equal(response.cookies.get(localeCookieName), undefined);
    assert.equal(
      response.headers.get(`x-middleware-request-${localeRequestHeaderName}`),
      locale,
    );
  }

  const redirect = proxy(new NextRequest("https://zeta.uz/mobile-app"));
  assert.equal(redirect.status, 307);
  assert.equal(redirect.headers.get("location"), "https://zeta.uz/ru/mobile-app");
  assert.equal(redirect.headers.get("set-cookie"), null);
  assert.equal(redirect.cookies.get(localeCookieName), undefined);
});

function collectShapeKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) =>
      collectShapeKeys(entry, `${prefix}[${index}]`),
    );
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

function allStringsArePopulated(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) {
    return value.every((entry) => allStringsArePopulated(entry));
  }
  if (!isRecord(value)) return true;
  return Object.values(value).every((entry) => allStringsArePopulated(entry));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readOwnedFile(relativePath: string): Promise<string> {
  return readFile(path.resolve(process.cwd(), relativePath), "utf8");
}
