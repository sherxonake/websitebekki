import { z } from "zod";

import {
  ATTRIBUTE_DATA_TYPE,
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
} from "./types";

const controlledObjectKeySchema = z
  .string()
  .min(3)
  .regex(/^[A-Za-z0-9][A-Za-z0-9._/-]*$/)
  .refine(
    (value) => !value.includes("..") && !value.includes("://"),
    "Controlled media key must be a relative object-store key",
  );

const sha256ChecksumSchema = z.string().regex(/^[a-f0-9]{64}$/i);

const localizedLabelSchema = z.object({
  ru: z.string().min(1),
  uzLatn: z.string().min(1),
});

const departmentSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  label: localizedLabelSchema,
  sortOrder: z.number().int(),
  active: z.boolean(),
});

const categorySchema = z.object({
  id: z.string().min(1),
  departmentId: z.string().min(1),
  parentCategoryId: z.string().nullable(),
  slug: z.string().min(1),
  label: localizedLabelSchema,
  sortOrder: z.number().int(),
  active: z.boolean(),
});

const productTypeSchema = z.object({
  id: z.string().min(1),
  categoryId: z.string().min(1),
  slug: z.string().min(1),
  label: localizedLabelSchema,
  attributeDefinitionIds: z.array(z.string()),
  facetDefinitionIds: z.array(z.string()),
});

const attributeDefinitionSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  label: localizedLabelSchema,
  dataType: z.enum(ATTRIBUTE_DATA_TYPE),
  unit: z.string().nullable(),
  requiredForPublish: z.boolean(),
  facetable: z.boolean(),
  allowedValues: z.array(z.string()),
});

export const taxonomySnapshotSchema = z.object({
  version: z.string().min(1),
  departments: z.array(departmentSchema),
  categories: z.array(categorySchema),
  productTypes: z.array(productTypeSchema),
  attributeDefinitions: z.array(attributeDefinitionSchema),
  sportPilotSkuCount: z.number().int().nonnegative(),
});

export const sourceCellSchema = z.object({
  field: z.string().min(1),
  cell: z.string().min(1),
  rawValue: z.string(),
  fillArgb: z.string().regex(/^[A-F0-9]{8}$/i).nullable(),
  fontArgb: z.string().regex(/^[A-F0-9]{8}$/i).nullable(),
});

export const sourceRecordSchema = z.object({
  id: z.string().min(1),
  importRunId: z.string().min(1),
  sourceKind: z.enum(SOURCE_KIND),
  sourceFileName: z.string().min(1),
  sourceFileHash: z.string().length(64),
  sheetName: z.string().min(1),
  rowNumber: z.number().int().positive(),
  candidateKey: z.string().min(1),
  rawTitle: z.string().min(1),
  explicitModelRaw: z.string().nullable(),
  strictModelCandidate: z.string().nullable(),
  sourceSection: z.string().nullable(),
  sourceCategory: z.string().nullable(),
  sourceCells: z.array(sourceCellSchema),
  rawFlags: z.array(z.string()),
});

export const importIssueSchema = z.object({
  id: z.string().min(1),
  importRunId: z.string().min(1),
  scope: z.enum(ISSUE_SCOPE),
  affectedCandidateIds: z.array(z.string().min(1)).min(1),
  candidateId: z.string().nullable(),
  sourceRecordId: z.string().nullable(),
  code: z.string().min(1),
  severity: z.enum(ISSUE_SEVERITY),
  status: z.enum(ISSUE_STATUS),
  field: z.string().nullable(),
  message: z.string().min(1),
  sourceValue: z.string().nullable(),
});

export const catalogCandidateSchema = z.object({
  id: z.string().min(1),
  candidateKey: z.string().min(1),
  rawTitle: z.string().min(1),
  brandCandidate: z.string().min(1),
  strictModelCandidate: z.string().nullable(),
  manufacturerSkuCandidate: z.string().nullable(),
  identityReviewStatus: z.enum(IDENTITY_REVIEW_STATUS),
  approvedCanonicalModel: z.string().nullable(),
  approvedManufacturerSku: z.string().nullable(),
  approvedBrandName: z.string().nullable(),
  brandApproved: z.boolean(),
  departmentId: z.string().min(1),
  categoryId: z.string().min(1),
  approvedCategoryId: z.string().nullable(),
  categoryApproved: z.boolean(),
  productTypeId: z.string().min(1),
  nameRuDraft: z.string().min(1),
  nameUzLatnDraft: z.string().nullable(),
  descriptionRuDraft: z.string().nullable(),
  sourceImageUrlInternal: z.string().nullable(),
  mediaRightsStatus: z.enum(RIGHTS_STATUS),
  approvedMediaObjectKey: controlledObjectKeySchema.nullable(),
  approvedMediaChecksum: sha256ChecksumSchema.nullable(),
  sourcePriceRawInternal: z.string().nullable(),
  approvedPriceSourceId: z.string().nullable(),
  approvedPriceAmountMinor: z.number().finite().int().positive().nullable(),
  approvedCurrency: z.enum(SUPPORTED_CURRENCY).nullable(),
  priceEffectiveFrom: z.iso.date().nullable(),
  priceEffectiveTo: z.iso.date().nullable(),
  approvedInventorySourceId: z.string().nullable(),
  approvedStockAvailable: z.number().int().nonnegative().nullable(),
  inventoryAsOf: z.iso.datetime({ offset: true }).nullable(),
  salesTermsApproved: z.boolean(),
  deliveryTermsApproved: z.boolean(),
  warrantyTermsApproved: z.boolean(),
  taxTermsApproved: z.boolean(),
  ruContentReviewed: z.boolean(),
  uzLatnContentReviewed: z.boolean(),
  publicationReviewId: z.string().nullable(),
  sellMode: z.enum(SELL_MODE),
  publishStatus: z.enum(PUBLISH_STATUS),
  sourceRecordIds: z.array(z.string()),
  selectionScore: z.number(),
  pilot: z.boolean(),
}).superRefine((candidate, context) => {
  if (
    candidate.priceEffectiveFrom &&
    candidate.priceEffectiveTo &&
    candidate.priceEffectiveFrom > candidate.priceEffectiveTo
  ) {
    context.addIssue({
      code: "custom",
      path: ["priceEffectiveTo"],
      message: "Price effective-to date must be on or after effective-from date",
    });
  }
});

export const matchSuggestionClusterSchema = z.object({
  id: z.string().min(1),
  normalizedMatchKey: z.string().min(1),
  suggestedLabel: z.string().min(1),
  candidateIds: z.array(z.string()).min(2),
  sourceRecordIds: z.array(z.string()).min(2),
  sourceKinds: z.array(z.enum(SOURCE_KIND)).min(1),
  reviewStatus: z.enum(MATCH_REVIEW_STATUS),
  rawCommercialValues: z.array(z.string()),
  crossSource: z.boolean(),
  commercialConflict: z.boolean(),
});

export const safeStorefrontPreviewSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  brand: z.string().min(1),
  model: z.string().min(1),
  departmentId: z.string().min(1),
  categoryId: z.string().min(1),
  labelRuDraft: z.string().min(1),
  labelUzLatnDraft: z.string().nullable(),
  publishStatus: z.literal(PUBLISH_STATUS.BLOCKED),
}).strict();

export const importSummarySchema = z.object({
  runId: z.string().min(1),
  contentHash: z.string().length(64),
  pipelineVersion: z.string().min(1),
  taxonomyVersion: z.string().min(1),
  sourceRecordCounts: z.record(z.string(), z.number().int().nonnegative()),
  stagedCandidateCount: z.number().int().nonnegative(),
  pilotCandidateCount: z.number().int().nonnegative(),
  publishReadyCount: z.number().int().nonnegative(),
  matchSuggestionCount: z.number().int().nonnegative(),
  crossSourceSuggestionCount: z.number().int().nonnegative(),
  pilotSourceMix: z.record(z.string(), z.number().int().nonnegative()),
  pilotCategoryMix: z.record(z.string(), z.number().int().nonnegative()),
  issueCountsByCode: z.record(z.string(), z.number().int().nonnegative()),
  issueCountsBySeverity: z.record(z.string(), z.number().int().nonnegative()),
  outputFileCount: z.number().int().positive(),
  outputFiles: z.array(z.string().min(1)),
  outputKey: z.string().min(1),
  notice: z.string().min(1),
});

export const outputBundleSchema = z.object({
  summary: importSummarySchema,
  taxonomy: taxonomySnapshotSchema,
  candidates: z.array(catalogCandidateSchema),
  pilotCandidates: z.array(catalogCandidateSchema),
  sourceRecords: z.array(sourceRecordSchema),
  issues: z.array(importIssueSchema),
  matchSuggestions: z.array(matchSuggestionClusterSchema),
  preview: z.array(safeStorefrontPreviewSchema),
});
