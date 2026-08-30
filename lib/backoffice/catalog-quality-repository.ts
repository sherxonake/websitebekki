import "server-only";

import { PUBLISH_STATUS } from "@/lib/catalog-domain/types";
import {
  listStorefrontProducts,
  type StorefrontProductDto,
} from "@/lib/storefront/repository";

export const CATALOG_QUALITY_GATE_STATUS = {
  BLOCKED: "blocked",
  REVIEW_REQUIRED: "review-required",
} as const;

export type CatalogQualityGateStatus =
  (typeof CATALOG_QUALITY_GATE_STATUS)[keyof typeof CATALOG_QUALITY_GATE_STATUS];

export const CATALOG_QUALITY_REFERENCE_FIELDS = [
  "brand",
  "categoryId",
  "categoryNameRu",
  "categoryNameUzLatn",
  "departmentId",
  "departmentNameRu",
  "departmentNameUzLatn",
  "id",
  "model",
  "publishStatus",
] as const;

export interface CatalogQualityManufacturerDto {
  readonly id: string;
  readonly label: string;
  readonly count: number;
  readonly blockedCount: number;
}

export interface CatalogQualityDepartmentDto {
  readonly id: string;
  readonly labelRu: string;
  readonly labelUzLatn: string;
  readonly count: number;
  readonly blockedCount: number;
}

export interface CatalogQualityCategoryDto {
  readonly id: string;
  readonly labelRu: string;
  readonly labelUzLatn: string;
  readonly departmentId: string;
  readonly departmentNameRu: string;
  readonly departmentNameUzLatn: string;
  readonly count: number;
  readonly blockedCount: number;
}

export interface CatalogQualityReferenceDto {
  readonly brand: string;
  readonly categoryId: string;
  readonly categoryNameRu: string;
  readonly categoryNameUzLatn: string;
  readonly departmentId: string;
  readonly departmentNameRu: string;
  readonly departmentNameUzLatn: string;
  readonly id: string;
  readonly model: string;
  readonly publishStatus: typeof PUBLISH_STATUS.BLOCKED;
}

export interface CatalogQualitySnapshotDto {
  readonly snapshotKey: string;
  readonly totalRows: number;
  readonly blockedRows: number;
  readonly publishableRows: number;
  readonly allBlocked: boolean;
  readonly gateStatus: CatalogQualityGateStatus;
  readonly manufacturerCount: number;
  readonly departmentCount: number;
  readonly categoryCount: number;
  readonly manufacturers: readonly Readonly<CatalogQualityManufacturerDto>[];
  readonly departments: readonly Readonly<CatalogQualityDepartmentDto>[];
  readonly categories: readonly Readonly<CatalogQualityCategoryDto>[];
  readonly references: readonly Readonly<CatalogQualityReferenceDto>[];
}

interface MutableManufacturerAggregate {
  id: string;
  label: string;
  count: number;
  blockedCount: number;
}

interface MutableDepartmentAggregate {
  id: string;
  labelRu: string;
  labelUzLatn: string;
  count: number;
  blockedCount: number;
}

interface MutableCategoryAggregate {
  id: string;
  labelRu: string;
  labelUzLatn: string;
  departmentId: string;
  departmentNameRu: string;
  departmentNameUzLatn: string;
  count: number;
  blockedCount: number;
}

const SNAPSHOT_KEY = "STOREFRONT-PREVIEW";
const REFERENCE_LIMIT = 8;

export function getCatalogQualitySnapshot(): CatalogQualitySnapshotDto {
  return buildCatalogQualitySnapshot(listStorefrontProducts());
}

export function buildCatalogQualitySnapshot(
  products: readonly StorefrontProductDto[],
): CatalogQualitySnapshotDto {
  const manufacturers = new Map<string, MutableManufacturerAggregate>();
  const departments = new Map<string, MutableDepartmentAggregate>();
  const categories = new Map<string, MutableCategoryAggregate>();
  let blockedRows = 0;

  for (const product of products) {
    const isBlocked = product.publishStatus === PUBLISH_STATUS.BLOCKED;
    if (isBlocked) blockedRows += 1;

    incrementManufacturer(manufacturers, product, isBlocked);
    incrementDepartment(departments, product, isBlocked);
    incrementCategory(categories, product, isBlocked);
  }

  const totalRows = products.length;
  const publishableRows = totalRows - blockedRows;
  const allBlocked = totalRows > 0 && publishableRows === 0;
  const manufacturerRows = freezeRows(
    [...manufacturers.values()].sort((left, right) =>
      left.label.localeCompare(right.label, "ru"),
    ),
  );
  const departmentRows = freezeRows([...departments.values()]);
  const categoryRows = freezeRows([...categories.values()]);

  return Object.freeze({
    snapshotKey: SNAPSHOT_KEY,
    totalRows,
    blockedRows,
    publishableRows,
    allBlocked,
    gateStatus: allBlocked
      ? CATALOG_QUALITY_GATE_STATUS.BLOCKED
      : CATALOG_QUALITY_GATE_STATUS.REVIEW_REQUIRED,
    manufacturerCount: manufacturerRows.length,
    departmentCount: departmentRows.length,
    categoryCount: categoryRows.length,
    manufacturers: manufacturerRows,
    departments: departmentRows,
    categories: categoryRows,
    references: selectRepresentativeReferences(products, REFERENCE_LIMIT),
  });
}

function incrementManufacturer(
  aggregates: Map<string, MutableManufacturerAggregate>,
  product: StorefrontProductDto,
  isBlocked: boolean,
): void {
  const current = aggregates.get(product.brand);
  if (current) {
    current.count += 1;
    current.blockedCount += isBlocked ? 1 : 0;
    return;
  }

  aggregates.set(product.brand, {
    id: product.brand,
    label: product.brand,
    count: 1,
    blockedCount: isBlocked ? 1 : 0,
  });
}

function incrementDepartment(
  aggregates: Map<string, MutableDepartmentAggregate>,
  product: StorefrontProductDto,
  isBlocked: boolean,
): void {
  const current = aggregates.get(product.departmentId);
  if (current) {
    current.count += 1;
    current.blockedCount += isBlocked ? 1 : 0;
    return;
  }

  aggregates.set(product.departmentId, {
    id: product.departmentId,
    labelRu: product.departmentNameRu,
    labelUzLatn: product.departmentNameUzLatn,
    count: 1,
    blockedCount: isBlocked ? 1 : 0,
  });
}

function incrementCategory(
  aggregates: Map<string, MutableCategoryAggregate>,
  product: StorefrontProductDto,
  isBlocked: boolean,
): void {
  const current = aggregates.get(product.categoryId);
  if (current) {
    current.count += 1;
    current.blockedCount += isBlocked ? 1 : 0;
    return;
  }

  aggregates.set(product.categoryId, {
    id: product.categoryId,
    labelRu: product.categoryNameRu,
    labelUzLatn: product.categoryNameUzLatn,
    departmentId: product.departmentId,
    departmentNameRu: product.departmentNameRu,
    departmentNameUzLatn: product.departmentNameUzLatn,
    count: 1,
    blockedCount: isBlocked ? 1 : 0,
  });
}

function selectRepresentativeReferences(
  products: readonly StorefrontProductDto[],
  limit: number,
): readonly Readonly<CatalogQualityReferenceDto>[] {
  const selected: CatalogQualityReferenceDto[] = [];
  const selectedIds = new Set<string>();
  const selectedBrands = new Set<string>();
  const selectedCategories = new Set<string>();

  for (const product of products) {
    if (selectedBrands.has(product.brand)) continue;
    selected.push(toReference(product));
    selectedIds.add(product.id);
    selectedBrands.add(product.brand);
    selectedCategories.add(product.categoryId);
    if (selected.length === limit) return freezeRows(selected);
  }

  for (const product of products) {
    if (
      selectedIds.has(product.id) ||
      selectedCategories.has(product.categoryId)
    ) {
      continue;
    }
    selected.push(toReference(product));
    selectedIds.add(product.id);
    selectedCategories.add(product.categoryId);
    if (selected.length === limit) break;
  }

  return freezeRows(selected);
}

function toReference(product: StorefrontProductDto): CatalogQualityReferenceDto {
  return {
    brand: product.brand,
    categoryId: product.categoryId,
    categoryNameRu: product.categoryNameRu,
    categoryNameUzLatn: product.categoryNameUzLatn,
    departmentId: product.departmentId,
    departmentNameRu: product.departmentNameRu,
    departmentNameUzLatn: product.departmentNameUzLatn,
    id: product.id,
    model: product.model,
    publishStatus: product.publishStatus,
  };
}

function freezeRows<T extends object>(rows: readonly T[]): readonly Readonly<T>[] {
  return Object.freeze(rows.map((row) => Object.freeze({ ...row })));
}
