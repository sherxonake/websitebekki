import path from "node:path";

import {
  taxonomySnapshot,
} from "../../lib/catalog-domain/taxonomy";
import {
  IDENTITY_REVIEW_STATUS,
  PUBLISH_STATUS,
  RIGHTS_STATUS,
  SELL_MODE,
  type CatalogCandidate,
  type RawProductRecord,
  type SourceRecord,
} from "../../lib/catalog-domain/types";
import {
  readCleanedProducts,
  readKarcher,
  readSamsung,
} from "./adapters";
import {
  brandCandidate,
  buildMatchSuggestionClusters,
  manufacturerSkuCandidate,
  stableCandidateKey,
} from "./identity";
import {
  assertDeterministicOutputFiles,
  buildSummary,
  writeDeterministicOutputs,
  type CatalogOutputBundle,
} from "./io";
import {
  assertCatalogBundleInvariants,
  pilotCandidatesFromBundle,
} from "./invariants";
import { classifyRecord, sha256, stableJson } from "./normalize";
import { buildIssues, selectPilotIds } from "./pilot-issues";
import {
  assertSafePreview,
  canPublishCandidate,
  toSafePreview,
} from "./publication";

export const PIPELINE_VERSION = "phase2-v2.1.0";

export interface CatalogInputPaths {
  cleanedProducts: string;
  samsung: string;
  karcher: string;
}

export interface CatalogPipelineOptions {
  inputs: CatalogInputPaths;
  outputRoot: string;
  writeOutputs: boolean;
}

export type CatalogPipelineResult = CatalogOutputBundle;

export async function runCatalogPipeline(
  options: CatalogPipelineOptions,
): Promise<CatalogPipelineResult> {
  const adapterResults = await Promise.all([
    readCleanedProducts(options.inputs.cleanedProducts),
    readSamsung(options.inputs.samsung),
    readKarcher(options.inputs.karcher),
  ]);
  const sourceFileHashes = Object.fromEntries(
    adapterResults
      .map((result) => [result.fileName, result.fileHash] as const)
      .sort(([left], [right]) => left.localeCompare(right)),
  );
  const contentHash = sha256(
    stableJson({
      pipelineVersion: PIPELINE_VERSION,
      taxonomyVersion: taxonomySnapshot.version,
      sourceFileHashes,
    }),
  );
  const runId = `run-${contentHash.slice(0, 20)}`;
  const outputDirectory = catalogOutputDirectory(options.outputRoot, contentHash);
  const rawRecords = adapterResults
    .flatMap((result) => result.records)
    .sort(compareRawRecords);
  const sourceRecords = buildSourceRecords(rawRecords, runId);
  const sourceRecordIdByKey = new Map(
    sourceRecords.map((record) => [record.candidateKey, record.id]),
  );
  const stagedCandidates = rawRecords.map((record) =>
    buildCandidate(record, sourceRecordIdByKey),
  );
  const matchSuggestions = buildMatchSuggestionClusters({
    rawRecords,
    candidates: stagedCandidates,
    sourceRecords,
  });
  const selectedIds = selectPilotIds(
    stagedCandidates,
    rawRecords,
    matchSuggestions,
  );
  const candidates = stagedCandidates
    .map((candidate) => ({
      ...candidate,
      pilot: selectedIds.has(candidate.id),
    }))
    .sort((left, right) => left.id.localeCompare(right.id));
  const pilotCandidates = pilotCandidatesFromBundle(candidates);
  if (pilotCandidates.length !== 75) {
    throw new Error(
      `Pilot selection must contain exactly 75 candidates; received ${pilotCandidates.length}`,
    );
  }

  const issues = buildIssues({
    runId,
    rawRecords,
    sourceRecords,
    allCandidates: candidates,
    matchSuggestions,
  });
  const preview = pilotCandidates
    .map(toSafePreview)
    .sort((left, right) => left.id.localeCompare(right.id));
  const publishReadyCount = candidates.filter((candidate) =>
    canPublishCandidate(candidate, issues),
  ).length;
  const summary = buildSummary({
    runId,
    contentHash,
    pipelineVersion: PIPELINE_VERSION,
    taxonomy: taxonomySnapshot,
    rawRecords,
    sourceRecords,
    allCandidates: candidates,
    pilotCandidates,
    issues,
    matchSuggestions,
    publishReadyCount,
  });
  const result: CatalogPipelineResult = {
    summary,
    taxonomy: taxonomySnapshot,
    candidates,
    pilotCandidates,
    sourceRecords,
    issues,
    matchSuggestions,
    preview,
  };

  assertSafePreview(preview);
  assertCatalogBundleInvariants(result);
  if (publishReadyCount !== 0) {
    throw new Error(
      "Fail-closed publication gate violated: expected zero publish-ready candidates",
    );
  }
  if (options.writeOutputs) {
    await writeDeterministicOutputs(outputDirectory, result);
    await assertDeterministicOutputFiles(outputDirectory, result);
  }
  return result;
}

export function catalogOutputDirectory(
  outputRoot: string,
  contentHash: string,
): string {
  return path.resolve(outputRoot, contentHash);
}

function buildSourceRecords(
  rawRecords: RawProductRecord[],
  runId: string,
): SourceRecord[] {
  return rawRecords.map((raw) => {
    const candidateKey = stableCandidateKey(raw);
    return {
      id: `src-${sha256(candidateKey).slice(0, 20)}`,
      importRunId: runId,
      sourceKind: raw.sourceKind,
      sourceFileName: raw.sourceFileName,
      sourceFileHash: raw.sourceFileHash,
      sheetName: raw.sheetName,
      rowNumber: raw.rowNumber,
      candidateKey,
      rawTitle: raw.rawTitle,
      explicitModelRaw: raw.explicitModelRaw,
      strictModelCandidate: raw.strictModelCandidate,
      sourceSection: raw.sourceSection,
      sourceCategory: raw.sourceCategory,
      sourceCells: raw.sourceCells,
      rawFlags: raw.rawFlags,
    };
  });
}

function buildCandidate(
  raw: RawProductRecord,
  sourceRecordIdByKey: Map<string, string>,
): CatalogCandidate {
  const candidateKey = stableCandidateKey(raw);
  const classification = classifyRecord(raw);
  const sourceRecordId = sourceRecordIdByKey.get(candidateKey);
  if (!sourceRecordId) {
    throw new Error(`Missing source record for candidate key: ${candidateKey}`);
  }
  const brand = brandCandidate(raw);
  const hasStrictIdentity = Boolean(raw.strictModelCandidate);
  return {
    id: `cand-${sha256(candidateKey).slice(0, 20)}`,
    candidateKey,
    rawTitle: raw.rawTitle,
    brandCandidate: brand,
    strictModelCandidate: raw.strictModelCandidate,
    manufacturerSkuCandidate: manufacturerSkuCandidate(raw),
    identityReviewStatus: hasStrictIdentity
      ? IDENTITY_REVIEW_STATUS.CANDIDATE
      : IDENTITY_REVIEW_STATUS.UNRESOLVED,
    approvedCanonicalModel: null,
    approvedManufacturerSku: null,
    approvedBrandName: null,
    brandApproved: false,
    departmentId: classification.departmentId,
    categoryId: classification.categoryId,
    approvedCategoryId: null,
    categoryApproved: false,
    productTypeId: classification.productTypeId,
    nameRuDraft:
      raw.sourceKind === "samsung"
        ? `${brand} ${raw.rawTitle}`
        : raw.rawTitle,
    nameUzLatnDraft: null,
    descriptionRuDraft: raw.descriptionRu,
    sourceImageUrlInternal: raw.sourceImageUrl,
    mediaRightsStatus: RIGHTS_STATUS.UNKNOWN,
    approvedMediaObjectKey: null,
    approvedMediaChecksum: null,
    sourcePriceRawInternal: raw.rawPrice,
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
    sourceRecordIds: [sourceRecordId],
    selectionScore:
      (raw.descriptionRu ? 20 : 0) +
      (raw.sourceImageUrl ? 20 : 0) +
      (hasStrictIdentity ? 15 : 0),
    pilot: false,
  };
}

function compareRawRecords(
  left: RawProductRecord,
  right: RawProductRecord,
): number {
  return (
    left.sourceKind.localeCompare(right.sourceKind) ||
    left.sourceFileName.localeCompare(right.sourceFileName) ||
    left.sheetName.localeCompare(right.sheetName) ||
    left.rowNumber - right.rowNumber ||
    (left.sourceCells[0]?.cell ?? "").localeCompare(
      right.sourceCells[0]?.cell ?? "",
    )
  );
}
