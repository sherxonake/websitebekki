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
import { DEMO_LEAD_STATUS } from "../../lib/demo-leads/types";
import {
  MOBILE_DEMO_PATH,
  MOBILE_DEMO_LEAD_QUERY_PARAM,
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
  assert.match(russian.request.submitNotice, /сохранит.*только.*браузер/i);
  assert.match(russian.request.submitNotice, /ничего не отправится/i);
  assert.match(uzbek.request.submitNotice, /faqat shu brauzer.*saqlaydi/i);
  assert.match(uzbek.request.submitNotice, /hech narsa yuborilmaydi/i);
  assert.match(russian.status.notOrder, /ZETA/);
  assert.match(russian.status.paymentNotice, /не реальный заказ/i);
  assert.match(russian.status.registryNotice, /только.*браузер/i);
  assert.match(uzbek.status.notOrder, /ZETA/);
  assert.match(uzbek.status.paymentNotice, /haqiqiy buyurtma emas/i);
  assert.match(uzbek.status.registryNotice, /faqat shu brauzer/i);
  assert.match(russian.status.unavailableValue, /недоступна.*браузере/i);
  assert.match(russian.status.unavailableNotice, /другом браузере/i);
  assert.match(uzbek.status.unavailableValue, /brauzerda mavjud emas/i);
  assert.match(uzbek.status.unavailableNotice, /boshqa brauzerda/i);
  assert.match(russian.request.saveError, /не удалось сохранить/i);
  assert.match(russian.request.saveError, /подборка не удалена/i);
  assert.match(uzbek.request.saveError, /saqlab bo‘lmad/i);
  assert.match(uzbek.request.saveError, /Tanlov o‘chirilmagan/i);
  assert.deepEqual(
    Object.keys(russian.status.statusLabels).sort(),
    Object.values(DEMO_LEAD_STATUS).sort(),
  );
  assert.deepEqual(
    Object.keys(uzbek.status.statusLabels).sort(),
    Object.values(DEMO_LEAD_STATUS).sort(),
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

test("mobile demo uses only the imported local registry and has no network, direct storage, PII-input or external-contact surface", async () => {
  const sources = await Promise.all(mobileDemoFiles.map(readOwnedFile));
  const clientSources = sources.slice(2, 5).join("\n");
  const appSource = sources[2] ?? "";
  const screensSource = sources[3] ?? "";

  assert.doesNotMatch(clientSources, forbiddenRuntimeApi);
  assert.match('fetch("/api/demo")', forbiddenRuntimeApi);
  assert.match("axios.post('/api/demo')", forbiddenRuntimeApi);
  assert.doesNotMatch(clientSources, /<form\b|<input\b|<textarea\b|<select\b/i);
  assert.doesNotMatch(clientSources, /href\s*=\s*["'{`](?:tel:|mailto:)/i);
  assert.doesNotMatch(clientSources, /\b(?:POST|PUT|PATCH|DELETE)\b/);
  assert.doesNotMatch(clientSources, /app\/api|route\.ts|action=/i);
  assert.match(
    appSource,
    /import \{ createDemoLead \} from "@\/lib\/demo-leads\/client-store"/,
  );
  assert.match(
    screensSource,
    /import \{ useDemoLeads \} from "@\/lib\/demo-leads\/use-demo-leads"/,
  );
  assert.doesNotMatch(
    clientSources,
    /(?:window\.)?(?:localStorage|sessionStorage)\s*[.[]/,
  );
  assert.match(clientSources, /useState/);
  assert.match(clientSources, /min-h-11/);
  assert.match(clientSources, /copy\.common\.demoBadge/);
  assert.match(clientSources, /copy\.common\.demoNotice/);
  assert.match(clientSources, /data-mobile-screen-heading/);
  assert.match(clientSources, /focus\(\{ preventScroll: true \}\)/);
  assert.match(clientSources, /aria-current=\{isActive \? "page"/);
});

test("mobile confirmation creates and retains the exact no-PII local lead contract", async () => {
  const [appSource, screensSource] = await Promise.all([
    readOwnedFile("components/mobile-demo/mobile-app-demo.tsx"),
    readOwnedFile("components/mobile-demo/mobile-app-screens.tsx"),
  ]);

  assert.match(appSource, /requestIdempotencyKey/);
  assert.match(
    appSource,
    /requestIdempotencyKeyRef\.current = createMobileDemoIdempotencyKey\(\)/,
  );
  assert.match(appSource, /createDemoLead\(\{/);
  assert.match(appSource, /DEMO_LEAD_CHANNEL\.IOS/);
  assert.match(appSource, /DEMO_LEAD_CHANNEL\.ANDROID/);
  assert.match(appSource, /DEMO_LEAD_LOCALE\.RU/);
  assert.match(appSource, /DEMO_LEAD_LOCALE\.UZ/);
  assert.match(appSource, /DEMO_LEAD_AUDIENCE\.PRIVATE/);
  assert.match(appSource, /DEMO_LEAD_AUDIENCE\.BUSINESS/);
  assert.match(appSource, /DEMO_LEAD_USE_CASE\.HOME/);
  assert.match(appSource, /DEMO_LEAD_USE_CASE\.OFFICE/);
  assert.match(appSource, /ownerToken: DEMO_LEAD_OWNER_TOKEN\.OPERATOR/);
  assert.match(
    appSource,
    /productLines: selectedProducts\.map\([\s\S]*productId: product\.id,\s*quantity: 1,/,
  );
  assert.match(
    appSource,
    /replaceMobileDemoLeadIdInUrl\(result\.lead\.id\)/,
  );
  const createCatchIndex = appSource.indexOf("    } catch {", appSource.indexOf("result = createDemoLead"));
  const urlUpdateIndex = appSource.indexOf(
    "replaceMobileDemoLeadIdInUrl(result.lead.id)",
  );
  assert.ok(createCatchIndex > -1 && urlUpdateIndex > createCatchIndex);
  assert.doesNotMatch(
    appSource.slice(createCatchIndex, urlUpdateIndex),
    /replaceMobileDemoLeadIdInUrl/,
  );
  assert.match(appSource, /setLeadIdOverride\(didUpdateUrl \? null : \{ id: result\.lead\.id \}\)/);
  assert.match(appSource, /setRequestError\(copy\.request\.saveError\)/);
  assert.match(screensSource, /errorMessage \? \([\s\S]*role="alert"/);
  assert.doesNotMatch(appSource, /regionCode\s*:/);
  assert.doesNotMatch(
    appSource,
    /\b(?:name|phone|email|address|comment|price|stock|payment|amount|total)\s*:/i,
  );

  assert.match(screensSource, /const demoLeads = useDemoLeads\(\)/);
  assert.match(screensSource, /candidate\.id === leadId/);
  assert.match(screensSource, /leadId\s*\? copy\.status\.unavailableValue/);
  assert.match(screensSource, /copy\.status\.localIdUnavailable/);
  assert.match(screensSource, /copy\.status\.unavailableNotice/);
  assert.match(screensSource, /copy\.status\.statusLabels\[lead\.currentStatus\]/);
  assert.match(screensSource, /copy\.status\.registryNotice/);
});

test("mobile request URL restores exactly one local lead and reset removes only its query pointer", async () => {
  const [appSource, typesSource] = await Promise.all([
    readOwnedFile("components/mobile-demo/mobile-app-demo.tsx"),
    readOwnedFile("lib/mobile-demo/types.ts"),
  ]);

  assert.equal(MOBILE_DEMO_LEAD_QUERY_PARAM, "demoLead");
  assert.match(typesSource, /MOBILE_DEMO_LEAD_QUERY_PARAM = "demoLead"/);
  assert.match(
    appSource,
    /new URL\(window\.location\.href\)\.searchParams\.get\([\s\S]*MOBILE_DEMO_LEAD_QUERY_PARAM/,
  );
  assert.match(appSource, /leadId\.length <= 160/);
  assert.match(
    appSource,
    /useSyncExternalStore\([\s\S]*readMobileDemoLeadIdFromUrl/,
  );
  assert.match(appSource, /createdLeadId && !hasNavigated[\s\S]*MOBILE_SCREEN\.STATUS/);
  assert.match(
    appSource,
    /url\.searchParams\.set\(MOBILE_DEMO_LEAD_QUERY_PARAM, leadId\)/,
  );
  assert.match(
    appSource,
    /url\.searchParams\.delete\(MOBILE_DEMO_LEAD_QUERY_PARAM\)/,
  );
  assert.match(
    appSource,
    /function replaceMobileDemoLeadIdInUrl\(leadId: string \| null\): boolean \{\s*try \{/,
  );
  assert.match(appSource, /catch \{\s*return false;\s*\}/);
  assert.match(
    appSource,
    /handleReset[\s\S]*replaceMobileDemoLeadIdInUrl\(null\)/,
  );
  assert.match(
    appSource,
    /getMobileDemoLocaleHref\(locale, leadId\)/,
  );
  assert.match(
    appSource,
    /`\$\{pathname\}\?\$\{MOBILE_DEMO_LEAD_QUERY_PARAM\}=\$\{encodeURIComponent\(leadId\)\}`/,
  );
  assert.doesNotMatch(appSource, /resetDemoLeads/);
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
