import {
  ISSUE_SCOPE,
  ISSUE_SEVERITY,
  ISSUE_STATUS,
  SOURCE_KIND,
  type CatalogCandidate,
  type ImportIssue,
  type MatchSuggestionCluster,
  type RawProductRecord,
  type SourceKind,
  type SourceRecord,
} from "../../lib/catalog-domain/types";
import { stableCandidateKey } from "./identity";
import { sha256 } from "./normalize";

export interface BuildIssuesInput {
  runId: string;
  rawRecords: RawProductRecord[];
  sourceRecords: SourceRecord[];
  allCandidates: CatalogCandidate[];
  matchSuggestions: MatchSuggestionCluster[];
}

interface AddIssueInput {
  runId: string;
  scope: ImportIssue["scope"];
  affectedCandidateIds: string[];
  candidateId: string | null;
  sourceRecordId: string | null;
  code: string;
  severity: ImportIssue["severity"];
  field: string | null;
  message: string;
  sourceValue: string | null;
}

export function selectPilotIds(
  candidates: CatalogCandidate[],
  rawRecords: RawProductRecord[],
  matchSuggestions: MatchSuggestionCluster[],
): Set<string> {
  const candidateByKey = new Map(
    candidates.map((candidate) => [candidate.candidateKey, candidate]),
  );
  const preferredSamsung = preferredCandidates(
    rawRecords,
    candidateByKey,
    SOURCE_KIND.SAMSUNG,
    "Лист2",
    PREFERRED_SAMSUNG_ROWS,
  );
  const preferredCleaning = preferredCandidates(
    rawRecords,
    candidateByKey,
    SOURCE_KIND.CLEANED_PRODUCTS,
    "Sheet1",
    PREFERRED_CLEANED_ROWS,
  );

  const samsungSelection = completeBalancedSelection(
    preferredSamsung,
    candidates.filter(
      (candidate) => candidate.departmentId === "dept-appliances",
    ),
    30,
    matchSuggestions,
  );
  const cleaningSelection = completeBalancedSelection(
    preferredCleaning,
    candidates.filter(
      (candidate) => candidate.departmentId === "dept-cleaning-care",
    ),
    45,
    matchSuggestions,
  );

  return new Set(
    [...samsungSelection, ...cleaningSelection].map((candidate) => candidate.id),
  );
}

export function completeBalancedSelection(
  preferred: CatalogCandidate[],
  pool: CatalogCandidate[],
  targetCount: number,
  matchSuggestions: MatchSuggestionCluster[] = [],
): CatalogCandidate[] {
  const clustersByCandidate = matchClustersByCandidate(matchSuggestions);
  const selected = new Map<string, CatalogCandidate>();
  const occupiedClusterIds = new Set<string>();
  for (const candidate of preferred) {
    addIfNotMatched(candidate, selected, occupiedClusterIds, clustersByCandidate);
    if (selected.size === targetCount) break;
  }

  const groups = new Map<string, CatalogCandidate[]>();
  for (const candidate of pool) {
    if (selected.has(candidate.id)) continue;
    const group = groups.get(candidate.categoryId) ?? [];
    group.push(candidate);
    groups.set(candidate.categoryId, group);
  }
  for (const group of groups.values()) {
    group.sort(
      (left, right) =>
        right.selectionScore - left.selectionScore ||
        left.id.localeCompare(right.id),
    );
  }

  const categoryIds = [...groups.keys()].sort();
  while (selected.size < targetCount) {
    let added = false;
    for (const categoryId of categoryIds) {
      const group = groups.get(categoryId) ?? [];
      while (group.length > 0) {
        const candidate = group.shift();
        if (!candidate) break;
        if (
          addIfNotMatched(
            candidate,
            selected,
            occupiedClusterIds,
            clustersByCandidate,
          )
        ) {
          added = true;
          break;
        }
      }
      if (selected.size === targetCount) break;
    }
    if (!added) break;
  }

  if (selected.size !== targetCount) {
    throw new Error(
      `Unable to select ${targetCount} non-duplicated candidates; received ${selected.size}`,
    );
  }
  return [...selected.values()];
}

export function buildIssues(input: BuildIssuesInput): ImportIssue[] {
  const issues: ImportIssue[] = [];
  const sourceByKey = new Map(
    input.sourceRecords.map((source) => [source.candidateKey, source]),
  );
  const candidateByKey = new Map(
    input.allCandidates.map((candidate) => [candidate.candidateKey, candidate]),
  );

  addGlobalSourceIssues(issues, input);

  for (const candidate of input.allCandidates) {
    addCandidateIssue(issues, input.runId, candidate.id, null, "IDENTITY_APPROVAL_MISSING", ISSUE_SEVERITY.SEVERITY_1, "identity", "A strict model candidate is not an approved manufacturer identity.", candidate.strictModelCandidate);
    addCandidateIssue(issues, input.runId, candidate.id, null, "BRAND_APPROVAL_MISSING", ISSUE_SEVERITY.SEVERITY_1, "brand", "Manufacturer brand candidate requires explicit approval.", candidate.brandCandidate);
    addCandidateIssue(issues, input.runId, candidate.id, null, "CATEGORY_APPROVAL_MISSING", ISSUE_SEVERITY.SEVERITY_1, "category", "Draft category mapping requires explicit approval.", candidate.categoryId);
    addCandidateIssue(issues, input.runId, candidate.id, null, "CURRENCY_MISSING", ISSUE_SEVERITY.SEVERITY_1, "approvedCurrency", "ISO currency is not approved; raw commercial values are internal evidence only.", candidate.sourcePriceRawInternal);
    addCandidateIssue(issues, input.runId, candidate.id, null, "PRICE_UNCONFIRMED", ISSUE_SEVERITY.SEVERITY_1, "priceEvidence", "Approved price source, amount and effective dates are missing.", candidate.sourcePriceRawInternal);
    addCandidateIssue(issues, input.runId, candidate.id, null, "STOCK_UNCONFIRMED", ISSUE_SEVERITY.SEVERITY_1, "inventoryEvidence", "Approved warehouse source, stock and timestamp are missing.", null);
    addCandidateIssue(issues, input.runId, candidate.id, null, "TERMS_UNCONFIRMED", ISSUE_SEVERITY.SEVERITY_1, "terms", "Sales, delivery, warranty and tax terms are not approved.", null);
    addCandidateIssue(issues, input.runId, candidate.id, null, "RU_CONTENT_REVIEW_PENDING", ISSUE_SEVERITY.SEVERITY_2, "translation.ru", "Russian catalog copy is not reviewed.", null);
    addCandidateIssue(issues, input.runId, candidate.id, null, "UZ_TRANSLATION_PENDING", ISSUE_SEVERITY.SEVERITY_2, "translation.uzLatn", "Uzbek Latin catalog copy is not reviewed.", null);

    if (!candidate.strictModelCandidate) {
      addCandidateIssue(issues, input.runId, candidate.id, null, "IDENTITY_UNRESOLVED", ISSUE_SEVERITY.SEVERITY_1, "strictModelCandidate", "No strict manufacturer model could be isolated; record identity remains source-derived.", candidate.rawTitle);
    }
    if (candidate.sourceImageUrlInternal) {
      addCandidateIssue(issues, input.runId, candidate.id, null, "MEDIA_RIGHTS_UNCONFIRMED", ISSUE_SEVERITY.SEVERITY_1, "media", "External image URL is retained internally; rights, controlled object key and checksum are unconfirmed.", candidate.sourceImageUrlInternal);
    } else {
      addCandidateIssue(issues, input.runId, candidate.id, null, "MEDIA_MISSING", ISSUE_SEVERITY.SEVERITY_2, "media", "No product image is available in the preferred source surface.", null);
    }
    if (!candidate.descriptionRuDraft) {
      addCandidateIssue(issues, input.runId, candidate.id, null, "DESCRIPTION_MISSING", ISSUE_SEVERITY.SEVERITY_2, "description.ru", "Russian product description is missing.", null);
    }
  }

  for (const raw of input.rawRecords) {
    const candidate = candidateByKey.get(stableCandidateKey(raw));
    const source = sourceByKey.get(stableCandidateKey(raw));
    if (!candidate || !source) continue;
    if (raw.sourceKind === SOURCE_KIND.CLEANED_PRODUCTS) {
      addCandidateIssue(issues, input.runId, candidate.id, source.id, "BRAND_UNCONFIRMED", ISSUE_SEVERITY.SEVERITY_1, "brand", "Kärcher is a source mapping hint, not an explicit manufacturer field in this workbook.", raw.brandRaw);
    }
    for (const flag of raw.rawFlags) {
      addCandidateIssue(issues, input.runId, candidate.id, source.id, "LEGEND_MISSING", ISSUE_SEVERITY.SEVERITY_1, "sourceLegend", `Source marker requires a supplier legend: ${flag}.`, flag);
    }
  }

  for (const cluster of input.matchSuggestions) {
    addClusterIssue(issues, input.runId, cluster, "MATCH_SUGGESTION_REVIEW", ISSUE_SEVERITY.SEVERITY_2, "identityMatch", "Records share a normalized identity hint but remain separate until human approval.", cluster.suggestedLabel);
    if (cluster.sourceKinds.length === 1) {
      addClusterIssue(issues, input.runId, cluster, "DUPLICATE_SOURCE_KEY", ISSUE_SEVERITY.SEVERITY_2, "identityMatch", `The same source contains ${cluster.candidateIds.length} suggested matches; no candidate was merged.`, cluster.suggestedLabel);
    }
    if (cluster.crossSource) {
      addClusterIssue(issues, input.runId, cluster, "CROSS_SOURCE_MATCH_REVIEW", ISSUE_SEVERITY.SEVERITY_2, "identityMatch", "Cross-source normalized match requires explicit approval; candidates remain separate.", cluster.sourceKinds.join(" | "));
    }
    if (cluster.commercialConflict) {
      addClusterIssue(issues, input.runId, cluster, "SOURCE_CONFLICT", ISSUE_SEVERITY.SEVERITY_1, "rawPrice", "Suggested-match records contain different raw commercial values; no value was selected.", cluster.rawCommercialValues.join(" | "));
    }
  }

  return issues.sort((left, right) => left.id.localeCompare(right.id));
}

function preferredCandidates(
  rawRecords: RawProductRecord[],
  candidateByKey: Map<string, CatalogCandidate>,
  sourceKind: SourceKind,
  sheetName: string,
  rowNumbers: readonly number[],
): CatalogCandidate[] {
  const rowSet = new Set(rowNumbers);
  return rawRecords
    .filter(
      (record) =>
        record.sourceKind === sourceKind &&
        record.sheetName === sheetName &&
        rowSet.has(record.rowNumber),
    )
    .map((record) => candidateByKey.get(stableCandidateKey(record)))
    .filter((candidate): candidate is CatalogCandidate => Boolean(candidate));
}

function matchClustersByCandidate(
  matchSuggestions: MatchSuggestionCluster[],
): Map<string, string[]> {
  const result = new Map<string, string[]>();
  for (const cluster of matchSuggestions) {
    for (const candidateId of cluster.candidateIds) {
      const ids = result.get(candidateId) ?? [];
      ids.push(cluster.id);
      result.set(candidateId, ids);
    }
  }
  return result;
}

function addIfNotMatched(
  candidate: CatalogCandidate,
  selected: Map<string, CatalogCandidate>,
  occupiedClusterIds: Set<string>,
  clustersByCandidate: Map<string, string[]>,
): boolean {
  const clusterIds = clustersByCandidate.get(candidate.id) ?? [];
  if (clusterIds.some((clusterId) => occupiedClusterIds.has(clusterId))) {
    return false;
  }
  selected.set(candidate.id, candidate);
  for (const clusterId of clusterIds) occupiedClusterIds.add(clusterId);
  return true;
}

function addGlobalSourceIssues(
  issues: ImportIssue[],
  input: BuildIssuesInput,
): void {
  const samsungIds = candidateIdsForSource(input, SOURCE_KIND.SAMSUNG);
  const karcherIds = candidateIdsForSource(input, SOURCE_KIND.KARCHER);
  const cleanedIds = candidateIdsForSource(input, SOURCE_KIND.CLEANED_PRODUCTS);
  addSourceIssue(issues, input.runId, samsungIds, "LEGEND_MISSING", ISSUE_SEVERITY.SEVERITY_1, "sourceLegend", "Samsung workbook markers and captured fill/font ARGB values are retained as raw evidence and not interpreted.", "Samsung 250826.xlsx");
  addSourceIssue(issues, input.runId, karcherIds, "LEGEND_MISSING", ISSUE_SEVERITY.SEVERITY_1, "sourceLegend", "Kärcher workbook promo/formula, gift and captured fill/font ARGB values are retained as raw evidence and not interpreted.", "KARCHER 23082026.xlsx");
  addSourceIssue(issues, input.runId, cleanedIds, "LEGEND_MISSING", ISSUE_SEVERITY.SEVERITY_1, "sourceLegend", "Cleaned content prices have no approved currency/unit legend; captured styles are raw evidence only.", "Cleaned_Products.xlsx");
  addSourceIssue(issues, input.runId, samsungIds, "SOURCE_SHEET_UNCONFIRMED", ISSUE_SEVERITY.SEVERITY_1, "sourceSheet", "The preferred Samsung sheet is an engineering assumption until the data owner confirms it.", "Лист2!B2:D97");
  addSourceIssue(issues, input.runId, karcherIds, "SOURCE_SHEET_UNCONFIRMED", ISSUE_SEVERITY.SEVERITY_1, "sourceSheet", "The preferred Kärcher surface is an engineering assumption until the data owner confirms it.", "Лист2 B:E/G:J");
  addSourceIssue(issues, input.runId, samsungIds, "AUXILIARY_FIELD_UNMAPPED", ISSUE_SEVERITY.SEVERITY_2, "sourceFields", "Samsung alternate-sheet columns remain provenance evidence and are not mapped into product facts.", "alternate sheets");
  addSourceIssue(issues, input.runId, karcherIds, "AUXILIARY_FIELD_UNMAPPED", ISSUE_SEVERITY.SEVERITY_2, "sourceFields", "Kärcher gift/promo columns M:U remain unmapped until a supplier legend is provided.", "Лист1/Лист2 M:U");
}

function candidateIdsForSource(
  input: BuildIssuesInput,
  sourceKind: SourceKind,
): string[] {
  const sourceKindById = new Map(
    input.sourceRecords.map((source) => [source.id, source.sourceKind]),
  );
  return input.allCandidates
    .filter((candidate) =>
      candidate.sourceRecordIds.some(
        (sourceRecordId) => sourceKindById.get(sourceRecordId) === sourceKind,
      ),
    )
    .map((candidate) => candidate.id)
    .sort();
}

function addCandidateIssue(
  issues: ImportIssue[],
  runId: string,
  candidateId: string,
  sourceRecordId: string | null,
  code: string,
  severity: ImportIssue["severity"],
  field: string | null,
  message: string,
  sourceValue: string | null,
): void {
  addIssue(issues, {
    runId,
    scope: ISSUE_SCOPE.CANDIDATE,
    affectedCandidateIds: [candidateId],
    candidateId,
    sourceRecordId,
    code,
    severity,
    field,
    message,
    sourceValue,
  });
}

function addClusterIssue(
  issues: ImportIssue[],
  runId: string,
  cluster: MatchSuggestionCluster,
  code: string,
  severity: ImportIssue["severity"],
  field: string | null,
  message: string,
  sourceValue: string | null,
): void {
  addIssue(issues, {
    runId,
    scope: ISSUE_SCOPE.MATCH_CLUSTER,
    affectedCandidateIds: [...cluster.candidateIds].sort(),
    candidateId: null,
    sourceRecordId: null,
    code,
    severity,
    field,
    message,
    sourceValue,
  });
}

function addSourceIssue(
  issues: ImportIssue[],
  runId: string,
  affectedCandidateIds: string[],
  code: string,
  severity: ImportIssue["severity"],
  field: string | null,
  message: string,
  sourceValue: string | null,
): void {
  if (affectedCandidateIds.length === 0) return;
  addIssue(issues, {
    runId,
    scope: ISSUE_SCOPE.SOURCE,
    affectedCandidateIds,
    candidateId: null,
    sourceRecordId: null,
    code,
    severity,
    field,
    message,
    sourceValue,
  });
}

function addIssue(issues: ImportIssue[], input: AddIssueInput): void {
  const affectedCandidateIds = [...new Set(input.affectedCandidateIds)].sort();
  const identity = [
    input.runId,
    input.scope,
    affectedCandidateIds.join(","),
    input.candidateId ?? "",
    input.sourceRecordId ?? "",
    input.code,
    input.field ?? "",
    input.sourceValue ?? "",
  ].join("|");
  issues.push({
    id: `issue-${sha256(identity).slice(0, 20)}`,
    importRunId: input.runId,
    scope: input.scope,
    affectedCandidateIds,
    candidateId: input.candidateId,
    sourceRecordId: input.sourceRecordId,
    code: input.code,
    severity: input.severity,
    status: ISSUE_STATUS.OPEN,
    field: input.field,
    message: input.message,
    sourceValue: input.sourceValue,
  });
}

const PREFERRED_SAMSUNG_ROWS = [
  3, 7, 9, 16, 18, 21, 26, 29, 32, 34, 39, 42, 46, 48, 50, 53, 55, 58, 60,
  63, 64, 66, 69, 71, 72, 75, 77, 84, 90, 96,
] as const;

const PREFERRED_CLEANED_ROWS = [
  5, 6, 76, 79, 81, 4, 16, 132, 133, 180, 181, 346, 422, 238, 239, 240, 126,
  127, 37, 39, 41, 42, 44, 18, 20, 23, 25, 2, 3, 17, 141, 165, 166, 53, 232,
  454, 455, 610, 667, 9, 10, 96, 7, 13, 176,
] as const;
