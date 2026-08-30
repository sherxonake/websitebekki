import { z } from "zod";

import { safeStorefrontPreviewSchema } from "../catalog-domain/schemas";
import type { SafeStorefrontPreview } from "../catalog-domain/types";

export const STOREFRONT_SNAPSHOT_COUNT = 75 as const;

export const STOREFRONT_SNAPSHOT_FIELDS = [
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

const storefrontSnapshotSchema = z
  .array(safeStorefrontPreviewSchema)
  .length(STOREFRONT_SNAPSHOT_COUNT);

const storefrontSlugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const FORBIDDEN_PORTABLE_MARKERS = [
  ".local-data/",
  "/Users/",
  "/home/",
  "file://",
  "http://",
  "https://",
] as const;

export function parseStorefrontSnapshot(
  value: unknown,
): SafeStorefrontPreview[] {
  const parsed = storefrontSnapshotSchema.parse(value);
  const ids = new Set<string>();
  const slugs = new Set<string>();

  for (const product of parsed) {
    storefrontSlugSchema.parse(product.slug);
    assertUnique(ids, product.id, "id");
    assertUnique(slugs, product.slug, "slug");
    assertPortableStrings(product);
  }

  return parsed
    .map((product) => ({ ...product }))
    .sort(compareStorefrontSnapshotRows);
}

function compareStorefrontSnapshotRows(
  left: SafeStorefrontPreview,
  right: SafeStorefrontPreview,
): number {
  return left.id.localeCompare(right.id) || left.slug.localeCompare(right.slug);
}

function assertUnique(
  values: Set<string>,
  value: string,
  field: string,
): void {
  if (values.has(value)) {
    throw new Error(`Storefront snapshot contains duplicate ${field}: ${value}`);
  }
  values.add(value);
}

function assertPortableStrings(product: SafeStorefrontPreview): void {
  for (const [field, value] of Object.entries(product)) {
    if (typeof value !== "string") continue;
    const marker = FORBIDDEN_PORTABLE_MARKERS.find((candidate) =>
      value.includes(candidate),
    );
    if (marker) {
      throw new Error(
        `Storefront snapshot field ${field} contains forbidden marker ${marker}`,
      );
    }
  }
}
