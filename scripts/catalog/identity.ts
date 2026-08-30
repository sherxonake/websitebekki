import {
  MATCH_REVIEW_STATUS,
  SOURCE_KIND,
  type CatalogCandidate,
  type MatchSuggestionCluster,
  type RawProductRecord,
  type SourceKind,
  type SourceRecord,
} from "../../lib/catalog-domain/types";
import {
  classifyRecord,
  normalizeModel,
  normalizeWhitespace,
  sha256,
  slugify,
} from "./normalize";

export interface StrictModelExtractionInput {
  sourceKind: SourceKind;
  rawTitle: string;
  explicitModelRaw: string | null;
}

export interface MatchSuggestionInput {
  rawRecords: RawProductRecord[];
  candidates: CatalogCandidate[];
  sourceRecords: SourceRecord[];
}

export function extractStrictModelCandidate(
  input: StrictModelExtractionInput,
): string | null {
  const withoutMarketAnnotations = normalizeWhitespace(
    input.explicitModelRaw ?? input.rawTitle,
  ).replace(/\*(?:EU|KAP)\b/gi, " ");
  const source = normalizeModel(withoutMarketAnnotations);
  if (input.sourceKind === SOURCE_KIND.SAMSUNG) {
    const samsungCode = source.match(
      /\b[A-Z]{1,5}-?\d[A-Z0-9]*(?:[-/][A-Z0-9]+)*\b/,
    )?.[0];
    return samsungCode ?? null;
  }

  for (const pattern of KARCHER_MODEL_PATTERNS) {
    const model = source.match(pattern)?.[0];
    if (model) return normalizeModel(model);
  }
  return null;
}

export function stableCandidateKey(record: RawProductRecord): string {
  const classification = classifyRecord(record);
  const firstCell = record.sourceCells[0]?.cell ?? "unknown-cell";
  const sourceRecordIdentity = [
    record.sourceFileHash,
    record.sheetName,
    String(record.rowNumber),
    firstCell,
  ].join("|");

  return [
    record.sourceKind,
    `record:${sha256(sourceRecordIdentity).slice(0, 24)}`,
    `type:${classification.productTypeId}`,
  ].join("|");
}

export function normalizedMatchKey(record: RawProductRecord): string {
  if (record.strictModelCandidate) {
    return `model:${normalizeModel(record.strictModelCandidate)}`;
  }

  const title = normalizeWhitespace(record.rawTitle)
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toUpperCase()
    .replace(/\b(?:KARCHER|SAMSUNG|TOSHIBA)\b/g, " ")
    .replace(/\*(?:EU|KAP)\b/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return `title:${title || sha256(record.rawTitle).slice(0, 20)}`;
}

export function buildMatchSuggestionClusters(
  input: MatchSuggestionInput,
): MatchSuggestionCluster[] {
  const candidateByKey = new Map(
    input.candidates.map((candidate) => [candidate.candidateKey, candidate]),
  );
  const sourceByKey = new Map(
    input.sourceRecords.map((source) => [source.candidateKey, source]),
  );
  const grouped = new Map<string, RawProductRecord[]>();
  for (const record of input.rawRecords) {
    const key = normalizedMatchKey(record);
    const group = grouped.get(key) ?? [];
    group.push(record);
    grouped.set(key, group);
  }

  return [...grouped.entries()]
    .filter(([, records]) => records.length > 1)
    .map(([matchKey, records]) => {
      const candidateIds = records
        .map((record) => candidateByKey.get(stableCandidateKey(record))?.id)
        .filter((id): id is string => Boolean(id));
      const sourceRecordIds = records
        .map((record) => sourceByKey.get(stableCandidateKey(record))?.id)
        .filter((id): id is string => Boolean(id));
      const sourceKinds = [
        ...new Set(records.map((record) => record.sourceKind)),
      ].sort();
      const rawCommercialValues = [
        ...new Set(
          records
            .map((record) => normalizeWhitespace(record.rawPrice ?? ""))
            .filter(Boolean),
        ),
      ].sort();
      return {
        id: `match-${sha256(matchKey).slice(0, 20)}`,
        normalizedMatchKey: matchKey,
        suggestedLabel:
          records.find((record) => record.strictModelCandidate)
            ?.strictModelCandidate ?? records[0].rawTitle,
        candidateIds: [...new Set(candidateIds)].sort(),
        sourceRecordIds: [...new Set(sourceRecordIds)].sort(),
        sourceKinds,
        reviewStatus: MATCH_REVIEW_STATUS.SUGGESTED,
        rawCommercialValues,
        crossSource: sourceKinds.length > 1,
        commercialConflict: rawCommercialValues.length > 1,
      } satisfies MatchSuggestionCluster;
    })
    .filter(
      (cluster) =>
        cluster.candidateIds.length > 1 && cluster.sourceRecordIds.length > 1,
    )
    .sort((left, right) => left.id.localeCompare(right.id));
}

export function manufacturerSkuCandidate(record: RawProductRecord): string | null {
  if (record.sourceKind !== SOURCE_KIND.SAMSUNG) return null;
  return record.strictModelCandidate;
}

export function brandCandidate(record: RawProductRecord): string {
  const normalized = normalizeWhitespace(record.brandRaw).toUpperCase();
  if (normalized.includes("TOSHIBA")) return "Toshiba";
  if (normalized.includes("SAMSUNG")) return "Samsung";
  if (normalized.includes("KARCHER") || normalized.includes("KÄRCHER")) {
    return "Kärcher";
  }
  if (record.sourceKind === SOURCE_KIND.SAMSUNG) return "Samsung";
  if (
    record.sourceKind === SOURCE_KIND.KARCHER ||
    record.sourceKind === SOURCE_KIND.CLEANED_PRODUCTS
  ) {
    return "Kärcher";
  }
  return record.brandRaw || "Unknown";
}

export function candidateSlug(candidate: CatalogCandidate): string {
  return slugify(
    `${candidate.brandCandidate}-${candidate.strictModelCandidate ?? candidate.id}`,
  );
}

const KARCHER_MODEL_PATTERNS: RegExp[] = [
  /\b(?:KWD|WD)\s+\d+(?:\s+(?:PLUS|P|S)){0,3}(?:\s+V-\d+\/\d+\/\d+(?:\/T)?)?/,
  /\bPUZZI\s+\d+(?:\/\d+)?(?:\s+ADV)?/,
  /\b(?:NT|CV|FC|SC|SE|AF|RCV|SG|BR|BDS|HD|HDS|VC|WV)\s*\d+(?:[-/]\d+)*(?:[A-Z])?(?:\s+(?:AP|ADV|TE|ME|CLASSIC|DELUXE|CORDLESS|PLUS)){0,3}/,
  /\bT\s+\d+(?:\/\d+)?(?:\s+L)?(?:\s+CLASSIC)?/,
  /\bRM\s+\d+\b/,
  /\bK\s+\d+(?:\s+(?:CLASSIC|PREMIUM|POWER CONTROL|WCM|SPECIAL|COMFORT)){0,3}/,
  /\bS\s+\d+(?:\s+TWIN)?(?:\s+2IN1)?/,
];
