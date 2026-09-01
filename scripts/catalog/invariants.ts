import { outputBundleSchema } from "../../lib/catalog-domain/schemas";
import {
  ISSUE_SCOPE,
  type CatalogCandidate,
} from "../../lib/catalog-domain/types";
import {
  CATALOG_OUTPUT_FILE,
  type CatalogOutputBundle,
} from "./io";
import { assertSafePreview, canPublishCandidate } from "./publication";

export function assertCatalogBundleInvariants(
  bundle: CatalogOutputBundle,
): void {
  outputBundleSchema.parse(bundle);
  assertUnique(bundle.candidates.map((candidate) => candidate.id), "candidate ID");
  assertUnique(
    bundle.sourceRecords.map((sourceRecord) => sourceRecord.id),
    "source-record ID",
  );
  assertUnique(bundle.issues.map((issue) => issue.id), "issue ID");
  assertUnique(
    bundle.matchSuggestions.map((cluster) => cluster.id),
    "match-cluster ID",
  );

  const candidateById = new Map(
    bundle.candidates.map((candidate) => [candidate.id, candidate]),
  );
  const sourceRecordById = new Map(
    bundle.sourceRecords.map((sourceRecord) => [sourceRecord.id, sourceRecord]),
  );
  const pilotIds = new Set(
    bundle.candidates
      .filter((candidate) => candidate.pilot)
      .map((candidate) => candidate.id),
  );

  if (bundle.pilotCandidates.length !== 75 || pilotIds.size !== 75) {
    throw new Error("Catalog pilot must contain exactly 75 candidates");
  }
  assertUnique(
    bundle.pilotCandidates.map((candidate) => candidate.id),
    "pilot candidate ID",
  );
  for (const pilot of bundle.pilotCandidates) {
    const staged = candidateById.get(pilot.id);
    if (!staged || !staged.pilot || !pilotIds.has(pilot.id)) {
      throw new Error(`Pilot candidate does not resolve to staged bundle: ${pilot.id}`);
    }
  }

  for (const candidate of bundle.candidates) {
    assertUnique(candidate.sourceRecordIds, `source record on ${candidate.id}`);
    for (const sourceRecordId of candidate.sourceRecordIds) {
      const sourceRecord = sourceRecordById.get(sourceRecordId);
      if (!sourceRecord) {
        throw new Error(
          `Candidate ${candidate.id} references missing source record ${sourceRecordId}`,
        );
      }
      if (sourceRecord.candidateKey !== candidate.candidateKey) {
        throw new Error(`Candidate/source key mismatch for ${candidate.id}`);
      }
    }
  }

  for (const issue of bundle.issues) {
    assertUnique(issue.affectedCandidateIds, `affected candidate on ${issue.id}`);
    assertSorted(issue.affectedCandidateIds, `affected candidate on ${issue.id}`);
    for (const candidateId of issue.affectedCandidateIds) {
      if (!candidateById.has(candidateId)) {
        throw new Error(`Issue ${issue.id} references missing candidate ${candidateId}`);
      }
    }
    if (issue.candidateId) {
      if (!candidateById.has(issue.candidateId)) {
        throw new Error(
          `Issue ${issue.id} has missing primary candidate ${issue.candidateId}`,
        );
      }
      if (!issue.affectedCandidateIds.includes(issue.candidateId)) {
        throw new Error(
          `Issue ${issue.id} primary candidate is absent from affected scope`,
        );
      }
    }
    if (issue.sourceRecordId && !sourceRecordById.has(issue.sourceRecordId)) {
      throw new Error(
        `Issue ${issue.id} references missing source record ${issue.sourceRecordId}`,
      );
    }
    if (
      issue.scope === ISSUE_SCOPE.CANDIDATE &&
      (issue.candidateId === null || issue.affectedCandidateIds.length !== 1)
    ) {
      throw new Error(`Candidate issue ${issue.id} has invalid scope`);
    }
  }

  for (const cluster of bundle.matchSuggestions) {
    assertUnique(cluster.candidateIds, `candidate on ${cluster.id}`);
    assertUnique(cluster.sourceRecordIds, `source record on ${cluster.id}`);
    assertSorted(cluster.candidateIds, `candidate on ${cluster.id}`);
    assertSorted(cluster.sourceRecordIds, `source record on ${cluster.id}`);
    for (const candidateId of cluster.candidateIds) {
      if (!candidateById.has(candidateId)) {
        throw new Error(
          `Match cluster ${cluster.id} references missing candidate ${candidateId}`,
        );
      }
    }
    for (const sourceRecordId of cluster.sourceRecordIds) {
      if (!sourceRecordById.has(sourceRecordId)) {
        throw new Error(
          `Match cluster ${cluster.id} references missing source record ${sourceRecordId}`,
        );
      }
    }
  }

  assertSafePreview(bundle.preview);
  assertUnique(bundle.preview.map((preview) => preview.id), "preview ID");
  const previewIds = new Set(bundle.preview.map((preview) => preview.id));
  if (previewIds.size !== pilotIds.size) {
    throw new Error("Preview and pilot candidate counts differ");
  }
  for (const pilotId of pilotIds) {
    if (!previewIds.has(pilotId)) {
      throw new Error(`Pilot candidate missing from preview: ${pilotId}`);
    }
  }

  const publishReadyCount = bundle.candidates.filter((candidate) =>
    canPublishCandidate(candidate, bundle.issues),
  ).length;
  if (publishReadyCount !== bundle.summary.publishReadyCount) {
    throw new Error("Summary publish-ready count differs from staged candidates");
  }
  if (
    bundle.summary.stagedCandidateCount !== bundle.candidates.length ||
    bundle.summary.pilotCandidateCount !== bundle.pilotCandidates.length
  ) {
    throw new Error("Summary staged/pilot counts differ from bundle contents");
  }
  if (
    bundle.summary.matchSuggestionCount !== bundle.matchSuggestions.length ||
    bundle.summary.crossSourceSuggestionCount !==
      bundle.matchSuggestions.filter((cluster) => cluster.crossSource).length
  ) {
    throw new Error("Summary match-suggestion counts differ from bundle contents");
  }
  assertCountsEqual(
    bundle.summary.sourceRecordCounts,
    countBy(bundle.sourceRecords.map((sourceRecord) => sourceRecord.sourceKind)),
    "source records",
  );
  assertCountsEqual(
    bundle.summary.issueCountsByCode,
    countBy(bundle.issues.map((issue) => issue.code)),
    "issue codes",
  );
  assertCountsEqual(
    bundle.summary.issueCountsBySeverity,
    countBy(bundle.issues.map((issue) => issue.severity)),
    "issue severities",
  );
  assertCountsEqual(
    bundle.summary.pilotCategoryMix,
    countBy(bundle.pilotCandidates.map((candidate) => candidate.categoryId)),
    "pilot categories",
  );
  assertCountsEqual(
    bundle.summary.pilotSourceMix,
    countBy(
      bundle.pilotCandidates.map((candidate) => {
        const sourceRecordId = candidate.sourceRecordIds[0];
        return sourceRecordById.get(sourceRecordId)?.sourceKind ?? "unknown";
      }),
    ),
    "pilot sources",
  );
  const expectedFiles = Object.values(CATALOG_OUTPUT_FILE).sort();
  if (
    bundle.summary.outputFileCount !== expectedFiles.length ||
    bundle.summary.outputFiles.join("|") !== expectedFiles.join("|")
  ) {
    throw new Error("Summary output-file manifest differs from canonical bundle");
  }
}

function assertUnique(values: string[], label: string): void {
  if (new Set(values).size !== values.length) {
    throw new Error(`Duplicate ${label}`);
  }
}

function assertSorted(values: string[], label: string): void {
  if (values.join("|") !== [...values].sort().join("|")) {
    throw new Error(`Non-deterministic ordering for ${label}`);
  }
}

function countBy(values: string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const value of [...values].sort()) {
    counts[value] = (counts[value] ?? 0) + 1;
  }
  return counts;
}

function assertCountsEqual(
  actual: Record<string, number>,
  expected: Record<string, number>,
  label: string,
): void {
  const actualEntries = Object.entries(actual).sort();
  const expectedEntries = Object.entries(expected).sort();
  if (JSON.stringify(actualEntries) !== JSON.stringify(expectedEntries)) {
    throw new Error(`Summary ${label} counts differ from bundle contents`);
  }
}

export function pilotCandidatesFromBundle(
  candidates: CatalogCandidate[],
): CatalogCandidate[] {
  return candidates
    .filter((candidate) => candidate.pilot)
    .sort((left, right) => left.id.localeCompare(right.id));
}
