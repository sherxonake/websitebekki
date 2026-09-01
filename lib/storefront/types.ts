import type { PUBLISH_STATUS } from "../catalog-domain/types";

export const STOREFRONT_PAGE_SIZE = 12 as const;

export const STOREFRONT_QUANTITY_LIMIT = {
  MIN: 1,
  MAX: 99,
} as const;

export interface StorefrontProductDto {
  id: string;
  slug: string;
  brand: string;
  model: string;
  nameRu: string;
  nameUzLatn: string | null;
  departmentId: string;
  departmentSlug: string;
  departmentNameRu: string;
  departmentNameUzLatn: string;
  categoryId: string;
  categorySlug: string;
  categoryNameRu: string;
  categoryNameUzLatn: string;
  publishStatus: typeof PUBLISH_STATUS.BLOCKED;
}

export interface StorefrontFacetOptionDto {
  value: string;
  labelRu: string;
  labelUzLatn: string | null;
  count: number;
}

export interface StorefrontFacetsDto {
  departments: StorefrontFacetOptionDto[];
  categories: StorefrontFacetOptionDto[];
  brands: StorefrontFacetOptionDto[];
}

export interface StorefrontQueryInput {
  q?: string | null;
  department?: string | null;
  category?: string | null;
  brand?: string | null;
  page?: number | null;
}

export interface StorefrontAppliedFiltersDto {
  q: string | null;
  department: string | null;
  category: string | null;
  brand: string | null;
}

export interface StorefrontQueryResultDto {
  items: StorefrontProductDto[];
  facets: StorefrontFacetsDto;
  filters: StorefrontAppliedFiltersDto;
  page: number;
  pageSize: typeof STOREFRONT_PAGE_SIZE;
  totalItems: number;
  totalPages: number;
}

export interface StorefrontLineInput {
  id: string;
  quantity: number;
}

export interface StorefrontResolvedLineDto {
  product: StorefrontProductDto;
  quantity: number;
}

export interface StorefrontLineResolutionDto {
  lines: StorefrontResolvedLineDto[];
  missingIds: string[];
  invalidQuantityIds: string[];
}

export interface StorefrontRepository {
  list: () => StorefrontProductDto[];
  query: (input?: StorefrontQueryInput) => StorefrontQueryResultDto;
  getBySlug: (slug: string) => StorefrontProductDto | null;
  featured: (limit?: number) => StorefrontProductDto[];
  related: (slug: string, limit?: number) => StorefrontProductDto[];
  resolveLines: (
    lines: readonly StorefrontLineInput[],
  ) => StorefrontLineResolutionDto;
}
