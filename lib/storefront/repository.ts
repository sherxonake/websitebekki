import "server-only";

import snapshot from "../../data/catalog/storefront-preview.json";
import { createStorefrontRepository } from "./repository-core";
import type {
  StorefrontLineInput,
  StorefrontLineResolutionDto,
  StorefrontProductDto,
  StorefrontQueryInput,
  StorefrontQueryResultDto,
} from "./types";

const repository = createStorefrontRepository(snapshot);

export function listStorefrontProducts(): StorefrontProductDto[] {
  return repository.list();
}

export function queryStorefrontProducts(
  input: StorefrontQueryInput = {},
): StorefrontQueryResultDto {
  return repository.query(input);
}

export function getStorefrontProductBySlug(
  slug: string,
): StorefrontProductDto | null {
  return repository.getBySlug(slug);
}

export function getFeaturedStorefrontProducts(
  limit?: number,
): StorefrontProductDto[] {
  return repository.featured(limit);
}

export function getRelatedStorefrontProducts(
  slug: string,
  limit?: number,
): StorefrontProductDto[] {
  return repository.related(slug, limit);
}

export function resolveStorefrontLines(
  lines: readonly StorefrontLineInput[],
): StorefrontLineResolutionDto {
  return repository.resolveLines(lines);
}

export type {
  StorefrontAppliedFiltersDto,
  StorefrontFacetOptionDto,
  StorefrontFacetsDto,
  StorefrontLineInput,
  StorefrontLineResolutionDto,
  StorefrontProductDto,
  StorefrontQueryInput,
  StorefrontQueryResultDto,
  StorefrontResolvedLineDto,
} from "./types";
