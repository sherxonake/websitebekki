import assert from "node:assert/strict";
import test from "node:test";

import {
  catalogCandidateSchema,
  safeStorefrontPreviewSchema,
} from "../../lib/catalog-domain/schemas";
import {
  taxonomySnapshot,
} from "../../lib/catalog-domain/taxonomy";
import {
  IDENTITY_REVIEW_STATUS,
  ISSUE_SCOPE,
  ISSUE_SEVERITY,
  ISSUE_STATUS,
  MATCH_REVIEW_STATUS,
  PUBLISH_STATUS,
  RIGHTS_STATUS,
  SELL_MODE,
  SOURCE_KIND,
  SUPPORTED_CURRENCY,
  type CatalogCandidate,
  type ImportIssue,
  type MatchSuggestionCluster,
  type RawProductRecord,
  type SourceRecord,
} from "../../lib/catalog-domain/types";
import {
  buildMatchSuggestionClusters,
  extractStrictModelCandidate,
  stableCandidateKey,
} from "./identity";
import {
  buildSummary,
  CATALOG_OUTPUT_FILE,
  portableOutputKey,
  type CatalogOutputBundle,
} from "./io";
import { assertCatalogBundleInvariants } from "./invariants";
import { normalizeModel, normalizeWhitespace, slugify } from "./normalize";
import {
  buildIssues,
  completeBalancedSelection,
} from "./pilot-issues";
import {
  assertSafePreview,
  canPublishCandidate,
  toSafePreview,
} from "./publication";

interface StagedMatchFixture {
  rawRecords: RawProductRecord[];
  candidates: CatalogCandidate[];
  sourceRecords: SourceRecord[];
}

test("normalization and diacritic-safe slugs are stable", () => {
  assert.equal(normalizeWhitespace("  WD\u00a03   V-19/6/20 "), "WD 3 V-19/6/20");
  assert.equal(normalizeModel("wd 3 v–19 / 6 / 20"), "WD 3 V-19/6/20");
  assert.equal(slugify("Kärcher"), "karcher");
});

test("strict Samsung/Toshiba identity ignores annotations", () => {
  assert.equal(
    strictSamsung("NK24M1030IB/UR 3 уровня мощности"),
    "NK24M1030IB/UR",
  );
  assert.equal(
    strictSamsung("AR09TXHQASIXUA inverter"),
    "AR09TXHQASIXUA",
  );
  assert.equal(strictSamsung("DW-10F1CIS (S) (10 комплект)"), "DW-10F1CIS");
});

test("Kärcher title is never promoted wholesale to a model", () => {
  const title = "Профессиональный пылесос NT 22/1 Ap Te для сухой уборки";
  assert.equal(
    extractStrictModelCandidate({
      sourceKind: SOURCE_KIND.KARCHER,
      rawTitle: title,
      explicitModelRaw: null,
    }),
    "NT 22/1 AP TE",
  );
  assert.equal(
    extractStrictModelCandidate({
      sourceKind: SOURCE_KIND.KARCHER,
      rawTitle: "Комплект обтяжек для ручной насадки",
      explicitModelRaw: null,
    }),
    null,
  );
});

test("source-derived identity preserves duplicate and unresolved rows", () => {
  const first = rawRecord({ rowNumber: 8, rawTitle: "Неопознанный аксессуар" });
  const second = rawRecord({ rowNumber: 9, rawTitle: "Неопознанный аксессуар" });
  assert.notEqual(stableCandidateKey(first), stableCandidateKey(second));
});

test("WD 2 Plus becomes a cross-source suggestion, not an automatic merge", () => {
  const cleaned = withStrictModel(
    rawRecord({
      sourceKind: SOURCE_KIND.CLEANED_PRODUCTS,
      rawTitle: "Хозяйственный пылесос WD 2 Plus S V-15/4/18",
      rawPrice: "2200000",
      rowNumber: 50,
    }),
  );
  const karcher = withStrictModel(
    rawRecord({
      sourceKind: SOURCE_KIND.KARCHER,
      rawTitle: "WD 2 Plus S V-15/4/18",
      rawPrice: "142",
      sheetName: "Лист2",
      rowNumber: 9,
      sourceCells: [
        {
          field: "raw_title",
          cell: "B9",
          rawValue: "WD 2 Plus S V-15/4/18",
          fillArgb: "FFFF0000",
          fontArgb: "FF000000",
        },
      ],
    }),
  );
  const staged = stageForMatch([cleaned, karcher]);
  const clusters = buildMatchSuggestionClusters(staged);
  assert.equal(staged.candidates[0].id === staged.candidates[1].id, false);
  assert.equal(clusters.length, 1);
  assert.equal(clusters[0].crossSource, true);
  assert.equal(clusters[0].commercialConflict, true);
  assert.equal(clusters[0].candidateIds.length, 2);
});

test("Kärcher duplicate rows remain separate match suggestions", () => {
  const first = withStrictModel(rawRecord({ rawTitle: "WD 3 V-19/6/20", rowNumber: 10 }));
  const second = withStrictModel(rawRecord({ rawTitle: "WD 3 V-19/6/20", rowNumber: 11 }));
  const staged = stageForMatch([first, second]);
  const clusters = buildMatchSuggestionClusters(staged);
  assert.equal(staged.candidates.length, 2);
  assert.notEqual(staged.candidates[0].id, staged.candidates[1].id);
  assert.equal(clusters.length, 1);
  assert.equal(clusters[0].crossSource, false);
});

test("publication requires the complete explicit evidence contract", () => {
  const ready = fullyApprovedCandidate();
  assert.equal(canPublishCandidate(ready, []), true);

  const partialEvidence: Partial<CatalogCandidate>[] = [
    { identityReviewStatus: IDENTITY_REVIEW_STATUS.CANDIDATE },
    { approvedCanonicalModel: null },
    { approvedManufacturerSku: null },
    { approvedBrandName: null },
    { brandApproved: false },
    { approvedCategoryId: null },
    { approvedCategoryId: "cat-wrong" },
    { categoryApproved: false },
    { approvedPriceSourceId: null },
    { approvedPriceAmountMinor: null },
    { approvedCurrency: null },
    { priceEffectiveFrom: null },
    { priceEffectiveTo: null },
    { approvedInventorySourceId: null },
    { approvedStockAvailable: null },
    { inventoryAsOf: null },
    { salesTermsApproved: false },
    { deliveryTermsApproved: false },
    { warrantyTermsApproved: false },
    { taxTermsApproved: false },
    { mediaRightsStatus: RIGHTS_STATUS.UNKNOWN },
    { approvedMediaObjectKey: null },
    { approvedMediaChecksum: null },
    { ruContentReviewed: false },
    { uzLatnContentReviewed: false },
    { publicationReviewId: null },
  ];
  for (const missing of partialEvidence) {
    assert.equal(canPublishCandidate({ ...ready, ...missing }, []), false);
  }
  assert.equal(
    canPublishCandidate(
      { ...ready, sellMode: SELL_MODE.CONFIRM_BEFORE_SALE },
      [blockingIssue(ready.id)],
    ),
    false,
  );
  assert.equal(
    canPublishCandidate(
      {
        ...ready,
        sellMode: SELL_MODE.DIRECT_SALE,
        publishStatus: PUBLISH_STATUS.BLOCKED,
      },
      [],
    ),
    false,
  );
});

test("publication rejects invalid commercial, date and media evidence", () => {
  const ready = fullyApprovedCandidate();
  const invalidCandidates: CatalogCandidate[] = [
    { ...ready, approvedPriceAmountMinor: 0 },
    { ...ready, approvedPriceAmountMinor: -1 },
    { ...ready, approvedPriceAmountMinor: Number.POSITIVE_INFINITY },
    { ...ready, approvedStockAvailable: -1 },
    { ...ready, approvedStockAvailable: 1.5 },
    {
      ...ready,
      approvedCurrency: "EUR",
    } as unknown as CatalogCandidate,
    { ...ready, priceEffectiveFrom: "2026-02-30" },
    {
      ...ready,
      priceEffectiveFrom: "2026-10-01",
      priceEffectiveTo: "2026-09-01",
    },
    { ...ready, inventoryAsOf: "2026-08-30" },
    { ...ready, approvedMediaObjectKey: "https://supplier.invalid/a.jpg" },
    { ...ready, approvedMediaChecksum: "not-a-sha256" },
  ];
  for (const invalid of invalidCandidates) {
    assert.equal(catalogCandidateSchema.safeParse(invalid).success, false);
    assert.equal(canPublishCandidate(invalid, []), false);
  }
});

test("source-level and match-cluster blockers affect every participant", () => {
  const samsungRecords = [
    samsungRawRecord(3, "WW80AG6S28AXLD"),
    samsungRawRecord(4, "RB33A32N0SA/WT"),
  ];
  const samsung = stageForMatch(samsungRecords);
  const sourceIssues = buildIssues({
    runId: "run-source-scope",
    rawRecords: samsung.rawRecords,
    sourceRecords: samsung.sourceRecords,
    allCandidates: samsung.candidates,
    matchSuggestions: [],
  });
  const sourceBlocker = sourceIssues.find(
    (issue) =>
      issue.code === "SOURCE_SHEET_UNCONFIRMED" &&
      issue.sourceValue === "Лист2!B2:D97",
  );
  assert.ok(sourceBlocker);
  assert.equal(sourceBlocker.scope, ISSUE_SCOPE.SOURCE);
  assert.deepEqual(
    sourceBlocker.affectedCandidateIds,
    samsung.candidates.map((item) => item.id).sort(),
  );
  for (const candidateId of sourceBlocker.affectedCandidateIds) {
    assert.equal(
      canPublishCandidate(
        { ...fullyApprovedCandidate(), id: candidateId },
        [sourceBlocker],
      ),
      false,
    );
  }

  const conflictRecords = [
    withStrictModel(
      rawRecord({ rowNumber: 10, rawTitle: "WD 3 V-19/6/20", rawPrice: "100" }),
    ),
    withStrictModel(
      rawRecord({ rowNumber: 11, rawTitle: "WD 3 V-19/6/20", rawPrice: "200" }),
    ),
  ];
  const conflict = stageForMatch(conflictRecords);
  const clusters = buildMatchSuggestionClusters(conflict);
  const clusterIssues = buildIssues({
    runId: "run-cluster-scope",
    rawRecords: conflict.rawRecords,
    sourceRecords: conflict.sourceRecords,
    allCandidates: conflict.candidates,
    matchSuggestions: clusters,
  });
  const conflictBlocker = clusterIssues.find(
    (issue) => issue.code === "SOURCE_CONFLICT",
  );
  assert.ok(conflictBlocker);
  assert.equal(conflictBlocker.scope, ISSUE_SCOPE.MATCH_CLUSTER);
  assert.deepEqual(
    conflictBlocker.affectedCandidateIds,
    conflict.candidates.map((item) => item.id).sort(),
  );
  for (const candidateId of conflictBlocker.affectedCandidateIds) {
    assert.equal(
      canPublishCandidate(
        { ...fullyApprovedCandidate(), id: candidateId },
        [conflictBlocker],
      ),
      false,
    );
  }
});

test("pilot selection avoids duplicate suggested matches deterministically", () => {
  const pool = Array.from({ length: 5 }, (_, index) =>
    candidate({
      id: `candidate-${index}`,
      categoryId: `category-${index % 2}`,
      selectionScore: 20 - index,
    }),
  );
  const match = matchCluster(pool[0], pool[1]);
  const selected = completeBalancedSelection(pool.slice(0, 2), pool, 3, [match]);
  const ids = selected.map((item) => item.id);
  assert.equal(ids.includes(pool[0].id) && ids.includes(pool[1].id), false);
  assert.equal(new Set(ids).size, 3);
});

test("deterministic output key is portable across output roots", () => {
  const hash = "a".repeat(64);
  assert.equal(
    portableOutputKey({ contentHash: hash, outputRoot: "/private/one" }),
    portableOutputKey({ contentHash: hash, outputRoot: "/different/two" }),
  );
});

test("taxonomy snapshot and safe preview use canonical IDs only", () => {
  assert.equal(
    taxonomySnapshot.departments.some(
      (department) => department.id === "dept-sport-fitness",
    ),
    true,
  );
  assert.equal(
    taxonomySnapshot.categories.find(
      (category) => category.id === "cat-air-treatment",
    )?.departmentId,
    "dept-cleaning-care",
  );
  const preview = [toSafePreview(candidate({ brandCandidate: "Kärcher" }))];
  assertSafePreview(preview);
  assert.equal(preview[0].slug.startsWith("karcher-"), true);
  const wrongStatus = {
    ...preview[0],
    publishStatus: PUBLISH_STATUS.REVIEW,
  };
  assert.equal(safeStorefrontPreviewSchema.safeParse(wrongStatus).success, false);
  assert.throws(() =>
    assertSafePreview(
      [wrongStatus] as unknown as Parameters<typeof assertSafePreview>[0],
    ),
  );
  const extraField = { ...preview[0], rawPrice: "100" };
  assert.equal(safeStorefrontPreviewSchema.safeParse(extraField).success, false);
});

test("bundle invariants enforce full referential integrity", () => {
  const bundle = invariantBundle();
  assert.doesNotThrow(() => assertCatalogBundleInvariants(bundle));

  const missingCandidateBundle: CatalogOutputBundle = {
    ...bundle,
    issues: [
      {
        ...bundle.issues[0],
        affectedCandidateIds: ["candidate-does-not-exist"],
      },
      ...bundle.issues.slice(1),
    ],
  };
  assert.throws(() => assertCatalogBundleInvariants(missingCandidateBundle));

  const clusterCandidates = [
    bundle.candidates[0].id,
    "candidate-does-not-exist",
  ].sort();
  const missingMatchBundle: CatalogOutputBundle = {
    ...bundle,
    matchSuggestions: [
      {
        id: "match-missing-reference",
        normalizedMatchKey: "model:missing",
        suggestedLabel: "Missing reference fixture",
        candidateIds: clusterCandidates,
        sourceRecordIds: [
          bundle.sourceRecords[0].id,
          bundle.sourceRecords[1].id,
        ].sort(),
        sourceKinds: [SOURCE_KIND.SAMSUNG],
        reviewStatus: MATCH_REVIEW_STATUS.SUGGESTED,
        rawCommercialValues: [],
        crossSource: false,
        commercialConflict: false,
      },
    ],
  };
  assert.throws(() => assertCatalogBundleInvariants(missingMatchBundle));
});

function strictSamsung(rawTitle: string): string | null {
  return extractStrictModelCandidate({
    sourceKind: SOURCE_KIND.SAMSUNG,
    rawTitle,
    explicitModelRaw: rawTitle,
  });
}

function withStrictModel(record: RawProductRecord): RawProductRecord {
  return {
    ...record,
    strictModelCandidate: extractStrictModelCandidate({
      sourceKind: record.sourceKind,
      rawTitle: record.rawTitle,
      explicitModelRaw: record.explicitModelRaw,
    }),
  };
}

function samsungRawRecord(rowNumber: number, rawTitle: string): RawProductRecord {
  return withStrictModel(
    rawRecord({
      sourceKind: SOURCE_KIND.SAMSUNG,
      sourceFileName: "Samsung fixture.xlsx",
      sheetName: "Лист2",
      rowNumber,
      brandRaw: "SAMSUNG",
      rawTitle,
      explicitModelRaw: rawTitle,
      sourceCells: [
        {
          field: "explicit_model_raw",
          cell: `C${rowNumber}`,
          rawValue: rawTitle,
          fillArgb: "FFFFC000",
          fontArgb: "FF000000",
        },
      ],
    }),
  );
}

function invariantBundle(): CatalogOutputBundle {
  const rawRecords = Array.from({ length: 75 }, (_, index) =>
    samsungRawRecord(index + 2, `MODEL${String(index + 1).padStart(3, "0")}UZ`),
  );
  const staged = stageForMatch(rawRecords);
  const candidates = staged.candidates.map((item) => ({
    ...item,
    pilot: true,
  }));
  const issues = candidates.map((item, index) => ({
    ...blockingIssue(item.id),
    id: `issue-fixture-${String(index).padStart(3, "0")}`,
  }));
  const preview = candidates.map(toSafePreview);
  const summary = buildSummary({
    runId: "run-invariant-fixture",
    contentHash: "c".repeat(64),
    pipelineVersion: "fixture-v1",
    taxonomy: taxonomySnapshot,
    rawRecords,
    sourceRecords: staged.sourceRecords,
    allCandidates: candidates,
    pilotCandidates: candidates,
    issues,
    matchSuggestions: [],
    publishReadyCount: 0,
  });
  assert.equal(summary.outputFileCount, Object.keys(CATALOG_OUTPUT_FILE).length);
  return {
    summary,
    taxonomy: taxonomySnapshot,
    candidates,
    pilotCandidates: candidates,
    sourceRecords: staged.sourceRecords,
    issues,
    matchSuggestions: [],
    preview,
  };
}

function stageForMatch(records: RawProductRecord[]): StagedMatchFixture {
  const stagedCandidates = records.map((record) =>
    candidate({
      id: `cand-${record.rowNumber}-${record.sourceKind}`,
      candidateKey: stableCandidateKey(record),
      rawTitle: record.rawTitle,
      strictModelCandidate: record.strictModelCandidate,
    }),
  );
  const sourceRecords = records.map((record, index) =>
    sourceRecord(record, stagedCandidates[index]),
  );
  const candidates = stagedCandidates.map((stagedCandidate, index) => ({
    ...stagedCandidate,
    sourceRecordIds: [sourceRecords[index].id],
  }));
  return { rawRecords: records, candidates, sourceRecords };
}

function rawRecord(
  overrides: Partial<RawProductRecord> = {},
): RawProductRecord {
  return {
    sourceKind: SOURCE_KIND.KARCHER,
    sourceFileName: "fixture.xlsx",
    sourceFileHash: "a".repeat(64),
    sheetName: "Лист2",
    rowNumber: 2,
    brandRaw: "Kärcher",
    rawTitle: "Тестовый товар",
    explicitModelRaw: null,
    strictModelCandidate: null,
    sourceSection: null,
    sourceCategory: "Пылесосы",
    rawPrice: "100",
    descriptionRu: "Fixture description",
    sourceImageUrl: "https://example.invalid/image.jpg",
    sourceCells: [
      {
        field: "raw_title",
        cell: "B2",
        rawValue: "Тестовый товар",
        fillArgb: null,
        fontArgb: null,
      },
    ],
    rawFlags: [],
    ...overrides,
  };
}

function candidate(
  overrides: Partial<CatalogCandidate> = {},
): CatalogCandidate {
  return {
    id: "candidate-default",
    candidateKey: "source|record|type",
    rawTitle: "MODEL-1",
    brandCandidate: "Samsung",
    strictModelCandidate: "MODEL-1",
    manufacturerSkuCandidate: "MODEL-1",
    identityReviewStatus: IDENTITY_REVIEW_STATUS.CANDIDATE,
    approvedCanonicalModel: null,
    approvedManufacturerSku: null,
    approvedBrandName: null,
    brandApproved: false,
    departmentId: "dept-appliances",
    categoryId: "cat-tv-video",
    approvedCategoryId: null,
    categoryApproved: false,
    productTypeId: "type-television",
    nameRuDraft: "Samsung MODEL-1",
    nameUzLatnDraft: null,
    descriptionRuDraft: null,
    sourceImageUrlInternal: null,
    mediaRightsStatus: RIGHTS_STATUS.UNKNOWN,
    approvedMediaObjectKey: null,
    approvedMediaChecksum: null,
    sourcePriceRawInternal: null,
    approvedPriceSourceId: null,
    approvedPriceAmountMinor: null,
    approvedCurrency: null,
    priceEffectiveFrom: null,
    priceEffectiveTo: null,
    approvedInventorySourceId: null,
    approvedStockAvailable: null,
    inventoryAsOf: null,
    salesTermsApproved: false,
    deliveryTermsApproved: false,
    warrantyTermsApproved: false,
    taxTermsApproved: false,
    ruContentReviewed: false,
    uzLatnContentReviewed: false,
    publicationReviewId: null,
    sellMode: SELL_MODE.CONFIRM_BEFORE_SALE,
    publishStatus: PUBLISH_STATUS.BLOCKED,
    sourceRecordIds: [],
    selectionScore: 0,
    pilot: false,
    ...overrides,
  };
}

function fullyApprovedCandidate(): CatalogCandidate {
  return candidate({
    identityReviewStatus: IDENTITY_REVIEW_STATUS.APPROVED,
    approvedCanonicalModel: "MODEL-1",
    approvedManufacturerSku: "MODEL-1-UZ",
    approvedBrandName: "Samsung",
    brandApproved: true,
    approvedCategoryId: "cat-tv-video",
    categoryApproved: true,
    approvedPriceSourceId: "price-book-1",
    approvedPriceAmountMinor: 100_000,
    approvedCurrency: SUPPORTED_CURRENCY.UZS,
    priceEffectiveFrom: "2026-08-30",
    priceEffectiveTo: "2026-09-30",
    approvedInventorySourceId: "warehouse-1",
    approvedStockAvailable: 1,
    inventoryAsOf: "2026-08-30T10:00:00Z",
    salesTermsApproved: true,
    deliveryTermsApproved: true,
    warrantyTermsApproved: true,
    taxTermsApproved: true,
    mediaRightsStatus: RIGHTS_STATUS.CONFIRMED,
    approvedMediaObjectKey: "catalog/approved/model-1.webp",
    approvedMediaChecksum: "b".repeat(64),
    ruContentReviewed: true,
    uzLatnContentReviewed: true,
    publicationReviewId: "review-1",
    publishStatus: PUBLISH_STATUS.READY,
  });
}

function sourceRecord(
  raw: RawProductRecord,
  stagedCandidate: CatalogCandidate,
): SourceRecord {
  return {
    id: `source-${raw.rowNumber}-${raw.sourceKind}`,
    importRunId: "run-fixture",
    sourceKind: raw.sourceKind,
    sourceFileName: raw.sourceFileName,
    sourceFileHash: raw.sourceFileHash,
    sheetName: raw.sheetName,
    rowNumber: raw.rowNumber,
    candidateKey: stagedCandidate.candidateKey,
    rawTitle: raw.rawTitle,
    explicitModelRaw: raw.explicitModelRaw,
    strictModelCandidate: raw.strictModelCandidate,
    sourceSection: raw.sourceSection,
    sourceCategory: raw.sourceCategory,
    sourceCells: raw.sourceCells,
    rawFlags: raw.rawFlags,
  };
}

function matchCluster(
  first: CatalogCandidate,
  second: CatalogCandidate,
): MatchSuggestionCluster {
  return {
    id: "match-fixture",
    normalizedMatchKey: "model:fixture",
    suggestedLabel: "Fixture",
    candidateIds: [first.id, second.id],
    sourceRecordIds: ["source-1", "source-2"],
    sourceKinds: [SOURCE_KIND.KARCHER],
    reviewStatus: MATCH_REVIEW_STATUS.SUGGESTED,
    rawCommercialValues: [],
    crossSource: false,
    commercialConflict: false,
  };
}

function blockingIssue(candidateId: string): ImportIssue {
  return {
    id: "issue-1",
    importRunId: "run-1",
    scope: ISSUE_SCOPE.CANDIDATE,
    affectedCandidateIds: [candidateId],
    candidateId,
    sourceRecordId: null,
    code: "BLOCKING_FIXTURE",
    severity: ISSUE_SEVERITY.SEVERITY_1,
    status: ISSUE_STATUS.OPEN,
    field: null,
    message: "Fixture blocking issue",
    sourceValue: null,
  };
}
