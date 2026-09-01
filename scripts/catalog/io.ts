import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

import type {
  CatalogCandidate,
  ImportIssue,
  ImportSummary,
  MatchSuggestionCluster,
  RawProductRecord,
  SafeStorefrontPreview,
  SourceRecord,
  TaxonomySnapshot,
} from "../../lib/catalog-domain/types";
import { stableJson } from "./normalize";

export interface CatalogOutputBundle {
  summary: ImportSummary;
  taxonomy: TaxonomySnapshot;
  candidates: CatalogCandidate[];
  pilotCandidates: CatalogCandidate[];
  sourceRecords: SourceRecord[];
  issues: ImportIssue[];
  matchSuggestions: MatchSuggestionCluster[];
  preview: SafeStorefrontPreview[];
}

export interface BuildSummaryInput {
  runId: string;
  contentHash: string;
  pipelineVersion: string;
  taxonomy: TaxonomySnapshot;
  rawRecords: RawProductRecord[];
  sourceRecords: SourceRecord[];
  allCandidates: CatalogCandidate[];
  pilotCandidates: CatalogCandidate[];
  issues: ImportIssue[];
  matchSuggestions: MatchSuggestionCluster[];
  publishReadyCount: number;
}

export interface PortableOutputKeyInput {
  contentHash: string;
  outputRoot: string;
}

export const CATALOG_OUTPUT_FILE = {
  CANDIDATES: "candidates.json",
  ISSUES: "issues.json",
  MATCH_SUGGESTIONS: "match-suggestions.json",
  PILOT_CANDIDATES: "pilot-candidates.json",
  SOURCE_RECORDS: "source-records.json",
  STOREFRONT_PREVIEW: "storefront-preview.json",
  SUMMARY: "summary.json",
  TAXONOMY: "taxonomy.json",
} as const;

export type CatalogOutputFile =
  (typeof CATALOG_OUTPUT_FILE)[keyof typeof CATALOG_OUTPUT_FILE];

interface CatalogOutputEntry {
  fileName: CatalogOutputFile;
  value: unknown;
}

export function buildSummary(input: BuildSummaryInput): ImportSummary {
  const sourceById = new Map(
    input.sourceRecords.map((source) => [source.id, source]),
  );
  const pilotSourceKinds = input.pilotCandidates.map((candidate) => {
    const sourceId = candidate.sourceRecordIds[0];
    return sourceById.get(sourceId)?.sourceKind ?? "unknown";
  });

  return {
    runId: input.runId,
    contentHash: input.contentHash,
    pipelineVersion: input.pipelineVersion,
    taxonomyVersion: input.taxonomy.version,
    sourceRecordCounts: countBy(
      input.rawRecords.map((record) => record.sourceKind),
    ),
    stagedCandidateCount: input.allCandidates.length,
    pilotCandidateCount: input.pilotCandidates.length,
    publishReadyCount: input.publishReadyCount,
    matchSuggestionCount: input.matchSuggestions.length,
    crossSourceSuggestionCount: input.matchSuggestions.filter(
      (cluster) => cluster.crossSource,
    ).length,
    pilotSourceMix: countBy(pilotSourceKinds),
    pilotCategoryMix: countBy(
      input.pilotCandidates.map((candidate) => candidate.categoryId),
    ),
    issueCountsByCode: countBy(input.issues.map((issue) => issue.code)),
    issueCountsBySeverity: countBy(
      input.issues.map((issue) => issue.severity),
    ),
    outputFileCount: Object.keys(CATALOG_OUTPUT_FILE).length,
    outputFiles: Object.values(CATALOG_OUTPUT_FILE).sort(),
    outputKey: portableOutputKey({
      contentHash: input.contentHash,
      outputRoot: "intentionally-not-serialized",
    }),
    notice:
      "INTERNAL DRAFT: 75 reversible engineering candidates; zero are approved for publication, price display or stock claims.",
  };
}

export function portableOutputKey(input: PortableOutputKeyInput): string {
  void input.outputRoot;
  return `catalog-imports/${input.contentHash}`;
}

export async function writeDeterministicOutputs(
  outputDirectory: string,
  result: CatalogOutputBundle,
): Promise<void> {
  await mkdir(outputDirectory, { recursive: true });
  await Promise.all(
    catalogOutputEntries(result).map((entry) =>
      writeJson(outputDirectory, entry.fileName, entry.value),
    ),
  );
}

export async function assertDeterministicOutputFiles(
  outputDirectory: string,
  result: CatalogOutputBundle,
): Promise<void> {
  const entries = catalogOutputEntries(result);
  const expectedNames = entries.map((entry) => entry.fileName).sort();
  const actualNames = (await readdir(outputDirectory))
    .filter((fileName) => fileName.endsWith(".json"))
    .sort();
  if (actualNames.join("|") !== expectedNames.join("|")) {
    throw new Error(
      `Catalog output file set differs: expected ${expectedNames.join(", ")}; received ${actualNames.join(", ")}`,
    );
  }
  for (const entry of entries) {
    const actual = await readFile(path.join(outputDirectory, entry.fileName), "utf8");
    const expected = stableJson(entry.value);
    if (actual !== expected) {
      throw new Error(`Catalog output is not deterministic: ${entry.fileName}`);
    }
  }
}

export function catalogOutputEntries(
  result: CatalogOutputBundle,
): CatalogOutputEntry[] {
  return [
    { fileName: CATALOG_OUTPUT_FILE.SUMMARY, value: result.summary },
    { fileName: CATALOG_OUTPUT_FILE.TAXONOMY, value: result.taxonomy },
    { fileName: CATALOG_OUTPUT_FILE.CANDIDATES, value: result.candidates },
    {
      fileName: CATALOG_OUTPUT_FILE.PILOT_CANDIDATES,
      value: result.pilotCandidates,
    },
    {
      fileName: CATALOG_OUTPUT_FILE.SOURCE_RECORDS,
      value: result.sourceRecords,
    },
    { fileName: CATALOG_OUTPUT_FILE.ISSUES, value: result.issues },
    {
      fileName: CATALOG_OUTPUT_FILE.MATCH_SUGGESTIONS,
      value: result.matchSuggestions,
    },
    {
      fileName: CATALOG_OUTPUT_FILE.STOREFRONT_PREVIEW,
      value: result.preview,
    },
  ].sort((left, right) => left.fileName.localeCompare(right.fileName));
}

function countBy(values: string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const value of [...values].sort()) {
    counts[value] = (counts[value] ?? 0) + 1;
  }
  return counts;
}

async function writeJson(
  outputDirectory: string,
  fileName: string,
  value: unknown,
): Promise<void> {
  await writeFile(
    path.join(outputDirectory, fileName),
    stableJson(value),
    "utf8",
  );
}
