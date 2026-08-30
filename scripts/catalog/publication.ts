import {
  IDENTITY_REVIEW_STATUS,
  ISSUE_SEVERITY,
  ISSUE_STATUS,
  PUBLISH_STATUS,
  RIGHTS_STATUS,
  type CatalogCandidate,
  type ImportIssue,
  type SafeStorefrontPreview,
} from "../../lib/catalog-domain/types";
import {
  catalogCandidateSchema,
  safeStorefrontPreviewSchema,
} from "../../lib/catalog-domain/schemas";
import { candidateSlug } from "./identity";

export const SAFE_PREVIEW_KEYS = [
  "brand",
  "categoryId",
  "departmentId",
  "id",
  "labelRuDraft",
  "labelUzLatnDraft",
  "model",
  "publishStatus",
  "slug",
] as const;

export function canPublishCandidate(
  candidate: CatalogCandidate,
  issues: ImportIssue[],
): boolean {
  if (!catalogCandidateSchema.safeParse(candidate).success) return false;
  const hasBlockingIssue = issues.some(
    (issue) =>
      issue.affectedCandidateIds.includes(candidate.id) &&
      issue.status === ISSUE_STATUS.OPEN &&
      issue.severity === ISSUE_SEVERITY.SEVERITY_1,
  );
  const identityApproved =
    candidate.identityReviewStatus === IDENTITY_REVIEW_STATUS.APPROVED &&
    Boolean(candidate.approvedCanonicalModel) &&
    Boolean(candidate.approvedManufacturerSku);
  const classificationApproved =
    candidate.brandApproved &&
    Boolean(candidate.approvedBrandName) &&
    candidate.categoryApproved &&
    candidate.approvedCategoryId === candidate.categoryId;
  const priceApproved =
    Boolean(candidate.approvedPriceSourceId) &&
    candidate.approvedPriceAmountMinor !== null &&
    candidate.approvedPriceAmountMinor > 0 &&
    Boolean(candidate.approvedCurrency) &&
    candidate.priceEffectiveFrom !== null &&
    candidate.priceEffectiveTo !== null &&
    candidate.priceEffectiveFrom <= candidate.priceEffectiveTo;
  const inventoryApproved =
    Boolean(candidate.approvedInventorySourceId) &&
    candidate.approvedStockAvailable !== null &&
    Number.isInteger(candidate.approvedStockAvailable) &&
    candidate.approvedStockAvailable >= 0 &&
    Boolean(candidate.inventoryAsOf);
  const termsApproved =
    candidate.salesTermsApproved &&
    candidate.deliveryTermsApproved &&
    candidate.warrantyTermsApproved &&
    candidate.taxTermsApproved;
  const contentApproved =
    candidate.ruContentReviewed && candidate.uzLatnContentReviewed;

  return (
    candidate.publishStatus === PUBLISH_STATUS.READY &&
    identityApproved &&
    classificationApproved &&
    priceApproved &&
    inventoryApproved &&
    termsApproved &&
    candidate.mediaRightsStatus === RIGHTS_STATUS.CONFIRMED &&
    Boolean(candidate.approvedMediaObjectKey) &&
    Boolean(candidate.approvedMediaChecksum) &&
    contentApproved &&
    Boolean(candidate.publicationReviewId) &&
    !hasBlockingIssue
  );
}

export function toSafePreview(
  candidate: CatalogCandidate,
): SafeStorefrontPreview {
  return {
    id: candidate.id,
    slug: candidateSlug(candidate),
    brand: candidate.brandCandidate,
    model:
      candidate.strictModelCandidate ??
      `IDENTITY-PENDING-${candidate.id.slice(-8).toUpperCase()}`,
    departmentId: candidate.departmentId,
    categoryId: candidate.categoryId,
    labelRuDraft: candidate.nameRuDraft,
    labelUzLatnDraft: candidate.nameUzLatnDraft,
    publishStatus: PUBLISH_STATUS.BLOCKED,
  };
}

export function assertSafePreview(preview: SafeStorefrontPreview[]): void {
  const allowedKeys = [...SAFE_PREVIEW_KEYS].sort();
  for (const item of preview) {
    safeStorefrontPreviewSchema.parse(item);
    const actualKeys = Object.keys(item).sort();
    if (actualKeys.join("|") !== allowedKeys.join("|")) {
      throw new Error(
        `Safe preview keys differ from the allowlist for ${item.id}`,
      );
    }
    if (item.publishStatus !== PUBLISH_STATUS.BLOCKED) {
      throw new Error(`Safe preview is not blocked: ${item.id}`);
    }
  }
}
