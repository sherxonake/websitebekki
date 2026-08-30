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
import { getSalesDemoWorkspace } from "../../lib/backoffice/sales-repository";
import {
  SALES_CASE_ORIGIN,
  SALES_SAFE_PRODUCT_FIELDS,
} from "../../lib/backoffice/sales-types";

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
  assert.match(serialized, /сохраняются только в этом браузере/i);
  assert.match(serialized, /faqat shu brauzerda saqlanadi/i);
  assert.match(serialized, /ничего не отправляется наружу/i);
  assert.match(serialized, /hech narsa tashqariga yuborilmaydi/i);
  assert.equal(salesCopy[localeCode.ru].queue.demoRecordsLabel, "Демо-записи");
  assert.equal(salesCopy[localeCode.uz].queue.demoRecordsLabel, "Demo yozuvlar");
  assert.doesNotMatch(serialized, /только вымышленные записи|faqat xayoliy yozuvlar/i);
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

test("server repository exposes all 75 products through six safe DTO fields", async () => {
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

  const workspace = getSalesDemoWorkspace();
  assert.equal(workspace.products.length, 75);
  assert.equal(new Set(workspace.products.map((product) => product.id)).size, 75);
  for (const product of workspace.products) {
    assert.deepEqual(
      Object.keys(product).sort(),
      [...SALES_SAFE_PRODUCT_FIELDS].sort(),
    );
  }

  const repositorySource = await readOwnedFile("lib/backoffice/sales-repository.ts");
  assert.match(repositorySource, /import "server-only"/);
  assert.match(repositorySource, /listStorefrontProducts\(\)/);
  assert.match(repositorySource, /products\.length !== 75/);
  for (const field of SALES_SAFE_PRODUCT_FIELDS) {
    assert.match(repositorySource, new RegExp(`${field}: product\\.${field}`));
  }
  assert.doesNotMatch(
    repositorySource,
    /(?:slug|publishStatus|departmentId|departmentSlug|nameRu|nameUzLatn):\s*product\./,
  );
});

test("browser-local leads are mapped anonymously and keep live status and history", async () => {
  const [
    workspaceSource,
    queueSource,
    customerSource,
    timelineSource,
    pageSource,
    languageSwitcherSource,
    typesSource,
  ] =
    await Promise.all([
      readOwnedFile("components/backoffice/sales/sales-workspace.tsx"),
      readOwnedFile("components/backoffice/sales/order-queue.tsx"),
      readOwnedFile("components/backoffice/sales/customer-summary.tsx"),
      readOwnedFile("components/backoffice/sales/status-timeline.tsx"),
      readOwnedFile("app/[locale]/(backoffice)/backoffice/sales/page.tsx"),
      readOwnedFile("components/backoffice/backoffice-language-switcher.tsx"),
      readOwnedFile("lib/backoffice/sales-types.ts"),
    ]);

  assert.equal(SALES_CASE_ORIGIN.BROWSER_LOCAL, "browser-local");
  assert.match(workspaceSource, /useDemoLeads\(\)/);
  assert.match(workspaceSource, /\.\.\.localCases, \.\.\.fixtureCases/);
  assert.match(workspaceSource, /transitionDemoLead\(\{/);
  assert.doesNotMatch(workspaceSource, /resetDemoLeads/);
  assert.match(workspaceSource, /actorToken: DEMO_LEAD_ACTOR_TOKEN\.OPERATOR/);
  assert.match(workspaceSource, /customerToken: "LOCAL"/);
  assert.match(workspaceSource, /maskedPhone: "—"/);
  assert.match(workspaceSource, /audience: lead\.audience/);
  assert.match(workspaceSource, /useCase: lead\.useCase/);
  assert.match(workspaceSource, /copy\.customer\.localCustomerName/);
  assert.match(workspaceSource, /nextCase\?\.origin === SALES_CASE_ORIGIN\.BROWSER_LOCAL/);
  assert.match(workspaceSource, /copy\.page\.localCaseSelectionAnnouncement/);
  assert.match(workspaceSource, /copy\.page\.fixtureCaseSelectionAnnouncement/);
  assert.match(queueSource, /copy\.demoRecordsLabel/);
  assert.match(queueSource, /cases\.length\.toString\(\)\.padStart/);
  assert.match(typesSource, /audience: DemoLeadAudience \| null/);
  assert.match(typesSource, /useCase: DemoLeadUseCase \| null/);
  assert.match(queueSource, /statusByCase\[demoCase\.id\]/);
  assert.doesNotMatch(queueSource, /stepLabels\[demoCase\.initialStep\]/);
  assert.doesNotMatch(queueSource, /text-\[(?:0\.[0-5]\d*rem|[89](?:\.\d+)?px)\]/);
  assert.match(customerSource, /copy\.contactNotCollected/);
  assert.match(customerSource, /copy\.localCaseLabel/);
  assert.match(customerSource, /copy\.regionLabels\[demoCase\.regionCode\]/);
  assert.match(customerSource, /copy\.audienceLabels\[demoCase\.audience\]/);
  assert.match(customerSource, /copy\.useCaseLabels\[demoCase\.useCase\]/);
  assert.match(timelineSource, /history\.map\(\(event\)/);
  assert.match(timelineSource, /copy\.stepLabels\[event\.status\]/);
  assert.match(timelineSource, /canTransitionDemoLeadStatus\(currentStep, stepId\)/);
  assert.match(timelineSource, /disabled=\{!canSelect\}/);
  assert.match(workspaceSource, /try \{/);
  assert.match(workspaceSource, /catch \{/);
  assert.match(workspaceSource, /copy\.timeline\.transitionError/);
  assert.match(workspaceSource, /useSyncExternalStore\(/);
  assert.match(workspaceSource, /hasExplicitRequest && !isHydrated/);
  assert.match(workspaceSource, /hasExplicitRequest && !requestedCase/);
  assert.match(pageSource, /searchParams/);
  assert.match(pageSource, /requestedLeadId=\{requestedLeadId\}/);
  assert.match(pageSource, /hasRequestedLead=\{hasRequestedLead\}/);
  assert.match(languageSwitcherSource, /useSearchParams\(\)/);
  assert.match(languageSwitcherSource, /getAll\("request"\)/);
  assert.match(languageSwitcherSource, /localDemoRequestPattern\.test\(request\)/);
  assert.doesNotMatch(
    `${workspaceSource}\n${queueSource}\n${customerSource}\n${timelineSource}`,
    /href\s*=\s*["'{`](?:tel:|mailto:)/i,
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
  assert.match(clientSource, /useDemoLeads/);
  assert.match(clientSource, /transitionDemoLead/);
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
