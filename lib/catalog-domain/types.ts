export const PUBLISH_STATUS = {
  BLOCKED: "blocked_from_publish",
  DRAFT: "draft",
  REVIEW: "review",
  READY: "ready",
  PUBLISHED: "published",
} as const;

export type PublishStatus =
  (typeof PUBLISH_STATUS)[keyof typeof PUBLISH_STATUS];

export const SELL_MODE = {
  DIRECT_SALE: "direct_sale",
  CONFIRM_BEFORE_SALE: "confirm_before_sale",
  PREORDER: "preorder",
  QUOTE_ONLY: "quote_only",
} as const;

export type SellMode = (typeof SELL_MODE)[keyof typeof SELL_MODE];

export const TRANSLATION_STATUS = {
  DRAFT: "draft",
  REVIEWED: "reviewed",
  PUBLISHED: "published",
} as const;

export type TranslationStatus =
  (typeof TRANSLATION_STATUS)[keyof typeof TRANSLATION_STATUS];

export const RIGHTS_STATUS = {
  UNKNOWN: "unknown",
  CONFIRMED: "confirmed",
  RESTRICTED: "restricted",
} as const;

export type RightsStatus =
  (typeof RIGHTS_STATUS)[keyof typeof RIGHTS_STATUS];

export const SUPPORTED_CURRENCY = {
  UZS: "UZS",
  USD: "USD",
} as const;

export type SupportedCurrency =
  (typeof SUPPORTED_CURRENCY)[keyof typeof SUPPORTED_CURRENCY];

export const ISSUE_SEVERITY = {
  SEVERITY_1: "severity_1",
  SEVERITY_2: "severity_2",
  SEVERITY_3: "severity_3",
} as const;

export type IssueSeverity =
  (typeof ISSUE_SEVERITY)[keyof typeof ISSUE_SEVERITY];

export const ISSUE_STATUS = {
  OPEN: "open",
  RESOLVED: "resolved",
  WAIVED: "waived",
} as const;

export type IssueStatus =
  (typeof ISSUE_STATUS)[keyof typeof ISSUE_STATUS];

export const ISSUE_SCOPE = {
  CANDIDATE: "candidate",
  MATCH_CLUSTER: "match_cluster",
  SOURCE: "source",
} as const;

export type IssueScope = (typeof ISSUE_SCOPE)[keyof typeof ISSUE_SCOPE];

export const SOURCE_KIND = {
  CLEANED_PRODUCTS: "cleaned_products",
  SAMSUNG: "samsung",
  KARCHER: "karcher",
} as const;

export type SourceKind = (typeof SOURCE_KIND)[keyof typeof SOURCE_KIND];

export const IDENTITY_REVIEW_STATUS = {
  UNRESOLVED: "unresolved",
  CANDIDATE: "candidate",
  APPROVED: "approved",
} as const;

export type IdentityReviewStatus =
  (typeof IDENTITY_REVIEW_STATUS)[keyof typeof IDENTITY_REVIEW_STATUS];

export const MATCH_REVIEW_STATUS = {
  SUGGESTED: "suggested",
  APPROVED: "approved",
  REJECTED: "rejected",
} as const;

export type MatchReviewStatus =
  (typeof MATCH_REVIEW_STATUS)[keyof typeof MATCH_REVIEW_STATUS];

export const ATTRIBUTE_DATA_TYPE = {
  TEXT: "text",
  NUMBER: "number",
  BOOLEAN: "boolean",
  ENUM: "enum",
} as const;

export type AttributeDataType =
  (typeof ATTRIBUTE_DATA_TYPE)[keyof typeof ATTRIBUTE_DATA_TYPE];

export interface LocalizedLabel {
  ru: string;
  uzLatn: string;
}

export interface Department {
  id: string;
  slug: string;
  label: LocalizedLabel;
  sortOrder: number;
  active: boolean;
}

export interface Category {
  id: string;
  departmentId: string;
  parentCategoryId: string | null;
  slug: string;
  label: LocalizedLabel;
  sortOrder: number;
  active: boolean;
}

export interface ProductType {
  id: string;
  categoryId: string;
  slug: string;
  label: LocalizedLabel;
  attributeDefinitionIds: string[];
  facetDefinitionIds: string[];
}

export interface AttributeDefinition {
  id: string;
  slug: string;
  label: LocalizedLabel;
  dataType: AttributeDataType;
  unit: string | null;
  requiredForPublish: boolean;
  facetable: boolean;
  allowedValues: string[];
}

export interface Brand {
  id: string;
  canonicalName: string;
  slug: string;
  countryCode: string | null;
  logoRightsStatus: RightsStatus;
  warrantySummary: string | null;
}

export interface Product {
  id: string;
  brandId: string;
  canonicalModel: string;
  manufacturerSku: string | null;
  productTypeId: string;
  lifecycle: string;
  publishStatus: PublishStatus;
}

export interface Variant {
  id: string;
  productId: string;
  variantSku: string | null;
  regionCode: string | null;
  colorCode: string | null;
  attributes: Record<string, string | number | boolean>;
}

export interface ProductTranslation {
  id: string;
  productId: string;
  locale: string;
  name: string;
  summary: string | null;
  description: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  status: TranslationStatus;
}

export interface MediaAsset {
  id: string;
  productId: string;
  sourceUrl: string | null;
  controlledObjectKey: string | null;
  sourceName: string;
  rightsStatus: RightsStatus;
  checksum: string | null;
  sortOrder: number;
  altRu: string | null;
  altUzLatn: string | null;
}

export interface Offer {
  id: string;
  productId: string;
  priceBookId: string | null;
  listAmountMinor: number | null;
  saleAmountMinor: number | null;
  currency: SupportedCurrency | null;
  taxIncluded: boolean | null;
  validFrom: string | null;
  validTo: string | null;
  sellMode: SellMode;
  sourcePriceRaw: string | null;
}

export interface Inventory {
  id: string;
  productId: string;
  warehouseId: string | null;
  onHand: number | null;
  reserved: number | null;
  available: number | null;
  incoming: number | null;
  damaged: number | null;
  quarantine: number | null;
  sourceTimestamp: string | null;
}

export interface ImportRun {
  id: string;
  pipelineVersion: string;
  contentHash: string;
  sourceFileHashes: Record<string, string>;
  candidateCount: number;
  publishReadyCount: number;
}

export interface SourceCell {
  field: string;
  cell: string;
  rawValue: string;
  fillArgb: string | null;
  fontArgb: string | null;
}

export interface SourceRecord {
  id: string;
  importRunId: string;
  sourceKind: SourceKind;
  sourceFileName: string;
  sourceFileHash: string;
  sheetName: string;
  rowNumber: number;
  candidateKey: string;
  rawTitle: string;
  explicitModelRaw: string | null;
  strictModelCandidate: string | null;
  sourceSection: string | null;
  sourceCategory: string | null;
  sourceCells: SourceCell[];
  rawFlags: string[];
}

export interface ImportIssue {
  id: string;
  importRunId: string;
  scope: IssueScope;
  affectedCandidateIds: string[];
  candidateId: string | null;
  sourceRecordId: string | null;
  code: string;
  severity: IssueSeverity;
  status: IssueStatus;
  field: string | null;
  message: string;
  sourceValue: string | null;
}

export interface RawProductRecord {
  sourceKind: SourceKind;
  sourceFileName: string;
  sourceFileHash: string;
  sheetName: string;
  rowNumber: number;
  brandRaw: string;
  rawTitle: string;
  explicitModelRaw: string | null;
  strictModelCandidate: string | null;
  sourceSection: string | null;
  sourceCategory: string | null;
  rawPrice: string | null;
  descriptionRu: string | null;
  sourceImageUrl: string | null;
  sourceCells: SourceCell[];
  rawFlags: string[];
}

export interface CatalogCandidate {
  id: string;
  candidateKey: string;
  rawTitle: string;
  brandCandidate: string;
  strictModelCandidate: string | null;
  manufacturerSkuCandidate: string | null;
  identityReviewStatus: IdentityReviewStatus;
  approvedCanonicalModel: string | null;
  approvedManufacturerSku: string | null;
  approvedBrandName: string | null;
  brandApproved: boolean;
  departmentId: string;
  categoryId: string;
  approvedCategoryId: string | null;
  categoryApproved: boolean;
  productTypeId: string;
  nameRuDraft: string;
  nameUzLatnDraft: string | null;
  descriptionRuDraft: string | null;
  sourceImageUrlInternal: string | null;
  mediaRightsStatus: RightsStatus;
  approvedMediaObjectKey: string | null;
  approvedMediaChecksum: string | null;
  sourcePriceRawInternal: string | null;
  approvedPriceSourceId: string | null;
  approvedPriceAmountMinor: number | null;
  approvedCurrency: SupportedCurrency | null;
  priceEffectiveFrom: string | null;
  priceEffectiveTo: string | null;
  approvedInventorySourceId: string | null;
  approvedStockAvailable: number | null;
  inventoryAsOf: string | null;
  salesTermsApproved: boolean;
  deliveryTermsApproved: boolean;
  warrantyTermsApproved: boolean;
  taxTermsApproved: boolean;
  ruContentReviewed: boolean;
  uzLatnContentReviewed: boolean;
  publicationReviewId: string | null;
  sellMode: SellMode;
  publishStatus: PublishStatus;
  sourceRecordIds: string[];
  selectionScore: number;
  pilot: boolean;
}

export interface SafeStorefrontPreview {
  id: string;
  slug: string;
  brand: string;
  model: string;
  departmentId: string;
  categoryId: string;
  labelRuDraft: string;
  labelUzLatnDraft: string | null;
  publishStatus: typeof PUBLISH_STATUS.BLOCKED;
}

export interface MatchSuggestionCluster {
  id: string;
  normalizedMatchKey: string;
  suggestedLabel: string;
  candidateIds: string[];
  sourceRecordIds: string[];
  sourceKinds: SourceKind[];
  reviewStatus: MatchReviewStatus;
  rawCommercialValues: string[];
  crossSource: boolean;
  commercialConflict: boolean;
}

export interface TaxonomySnapshot {
  version: string;
  departments: Department[];
  categories: Category[];
  productTypes: ProductType[];
  attributeDefinitions: AttributeDefinition[];
  sportPilotSkuCount: number;
}

export interface ImportSummary {
  runId: string;
  contentHash: string;
  pipelineVersion: string;
  taxonomyVersion: string;
  sourceRecordCounts: Record<string, number>;
  stagedCandidateCount: number;
  pilotCandidateCount: number;
  publishReadyCount: number;
  matchSuggestionCount: number;
  crossSourceSuggestionCount: number;
  pilotSourceMix: Record<string, number>;
  pilotCategoryMix: Record<string, number>;
  issueCountsByCode: Record<string, number>;
  issueCountsBySeverity: Record<string, number>;
  outputFileCount: number;
  outputFiles: string[];
  outputKey: string;
  notice: string;
}
