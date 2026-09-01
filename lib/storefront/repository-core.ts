import {
  categories,
  departments,
} from "../catalog-domain/taxonomy";
import type {
  Category,
  Department,
  SafeStorefrontPreview,
} from "../catalog-domain/types";
import { parseStorefrontSnapshot } from "./snapshot";
import {
  STOREFRONT_PAGE_SIZE,
  STOREFRONT_QUANTITY_LIMIT,
  type StorefrontAppliedFiltersDto,
  type StorefrontFacetOptionDto,
  type StorefrontLineInput,
  type StorefrontLineResolutionDto,
  type StorefrontProductDto,
  type StorefrontQueryInput,
  type StorefrontQueryResultDto,
  type StorefrontRepository,
} from "./types";

const DEFAULT_FEATURED_LIMIT = 8;
const DEFAULT_RELATED_LIMIT = 4;
const MAX_LIST_LIMIT = 24;

interface ResolvedFilters {
  output: StorefrontAppliedFiltersDto;
  qSearch: string | null;
  departmentId: string | null;
  categoryId: string | null;
  brandSearch: string | null;
}

interface FacetContext {
  products: StorefrontProductDto[];
  filters: ResolvedFilters;
}

export function createStorefrontRepository(
  snapshotValue: unknown,
): StorefrontRepository {
  const preview = parseStorefrontSnapshot(snapshotValue);
  const products = preview
    .map(joinTaxonomy)
    .sort(compareStorefrontProducts);
  const productsById = new Map(products.map((product) => [product.id, product]));
  const productsBySlug = new Map(
    products.map((product) => [product.slug, product]),
  );

  return {
    list: () => cloneProducts(products),
    query: (input = {}) => queryProducts(products, input),
    getBySlug: (slug) => {
      const product = productsBySlug.get(slug.trim());
      return product ? cloneProduct(product) : null;
    },
    featured: (limit = DEFAULT_FEATURED_LIMIT) =>
      featuredProducts(products, normalizeLimit(limit, DEFAULT_FEATURED_LIMIT)),
    related: (slug, limit = DEFAULT_RELATED_LIMIT) =>
      relatedProducts(
        products,
        productsBySlug.get(slug.trim()) ?? null,
        normalizeLimit(limit, DEFAULT_RELATED_LIMIT),
      ),
    resolveLines: (lines) => resolveLines(productsById, lines),
  };
}

function queryProducts(
  products: StorefrontProductDto[],
  input: StorefrontQueryInput,
): StorefrontQueryResultDto {
  const filters = resolveFilters(input, products);
  const filtered = products.filter((product) =>
    matchesFilters(product, filters),
  );
  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / STOREFRONT_PAGE_SIZE);
  const requestedPage = normalizePage(input.page);
  const page = totalPages === 0 ? 1 : Math.min(requestedPage, totalPages);
  const start = (page - 1) * STOREFRONT_PAGE_SIZE;

  return {
    items: cloneProducts(filtered.slice(start, start + STOREFRONT_PAGE_SIZE)),
    facets: buildFacets({ products, filters }),
    filters: { ...filters.output },
    page,
    pageSize: STOREFRONT_PAGE_SIZE,
    totalItems,
    totalPages,
  };
}

function buildFacets(context: FacetContext) {
  const departmentPool = context.products.filter((product) =>
    matchesFilters(product, context.filters, "department"),
  );
  const categoryPool = context.products.filter((product) =>
    matchesFilters(product, context.filters, "category"),
  );
  const brandPool = context.products.filter((product) =>
    matchesFilters(product, context.filters, "brand"),
  );

  return {
    departments: departments
      .filter((department) => department.active)
      .sort(compareTaxonomyEntries)
      .map((department) =>
        taxonomyFacet(
          department.slug,
          department.label.ru,
          department.label.uzLatn,
          countBy(departmentPool, "departmentId", department.id),
        ),
      )
      .filter(hasFacetCount),
    categories: categories
      .filter((category) => category.active)
      .sort(compareTaxonomyEntries)
      .map((category) =>
        taxonomyFacet(
          category.slug,
          category.label.ru,
          category.label.uzLatn,
          countBy(categoryPool, "categoryId", category.id),
        ),
      )
      .filter(hasFacetCount),
    brands: [...new Set(brandPool.map((product) => product.brand))]
      .sort((left, right) => left.localeCompare(right, "ru"))
      .map((brand) =>
        taxonomyFacet(
          brand,
          brand,
          brand,
          countBy(brandPool, "brand", brand),
        ),
      ),
  };
}

function resolveFilters(
  input: StorefrontQueryInput,
  products: StorefrontProductDto[],
): ResolvedFilters {
  const q = normalizeOptional(input.q);
  const departmentInput = normalizeOptional(input.department);
  const categoryInput = normalizeOptional(input.category);
  const brandInput = normalizeOptional(input.brand);
  const department = findDepartment(departmentInput);
  const category = findCategory(categoryInput);
  const brand = products.find(
    (product) =>
      brandInput !== null &&
      normalizeSearchText(product.brand) === normalizeSearchText(brandInput),
  )?.brand;

  return {
    output: {
      q,
      department: department?.slug ?? departmentInput,
      category: category?.slug ?? categoryInput,
      brand: brand ?? brandInput,
    },
    qSearch: q ? normalizeSearchText(q) : null,
    departmentId: department?.id ?? departmentInput,
    categoryId: category?.id ?? categoryInput,
    brandSearch: brandInput ? normalizeSearchText(brandInput) : null,
  };
}

function matchesFilters(
  product: StorefrontProductDto,
  filters: ResolvedFilters,
  omittedFacet?: keyof Pick<
    StorefrontAppliedFiltersDto,
    "department" | "category" | "brand"
  >,
): boolean {
  if (filters.qSearch && !productSearchText(product).includes(filters.qSearch)) {
    return false;
  }
  if (
    omittedFacet !== "department" &&
    filters.departmentId &&
    product.departmentId !== filters.departmentId
  ) {
    return false;
  }
  if (
    omittedFacet !== "category" &&
    filters.categoryId &&
    product.categoryId !== filters.categoryId
  ) {
    return false;
  }
  if (
    omittedFacet !== "brand" &&
    filters.brandSearch &&
    normalizeSearchText(product.brand) !== filters.brandSearch
  ) {
    return false;
  }
  return true;
}

function featuredProducts(
  products: StorefrontProductDto[],
  limit: number,
): StorefrontProductDto[] {
  if (limit === 0) return [];
  const selected: StorefrontProductDto[] = [];
  const selectedIds = new Set<string>();
  const seenCategories = new Set<string>();

  for (const product of products) {
    if (seenCategories.has(product.categoryId)) continue;
    selected.push(product);
    selectedIds.add(product.id);
    seenCategories.add(product.categoryId);
    if (selected.length === limit) return cloneProducts(selected);
  }

  for (const product of products) {
    if (selectedIds.has(product.id)) continue;
    selected.push(product);
    if (selected.length === limit) break;
  }
  return cloneProducts(selected);
}

function relatedProducts(
  products: StorefrontProductDto[],
  current: StorefrontProductDto | null,
  limit: number,
): StorefrontProductDto[] {
  if (!current || limit === 0) return [];
  const related = products
    .filter((product) => product.id !== current.id)
    .sort(
      (left, right) =>
        relatedRank(left, current) - relatedRank(right, current) ||
        compareStorefrontProducts(left, right),
    )
    .slice(0, limit);
  return cloneProducts(related);
}

function resolveLines(
  productsById: Map<string, StorefrontProductDto>,
  lines: readonly StorefrontLineInput[],
): StorefrontLineResolutionDto {
  const quantities = new Map<string, number>();
  const order: string[] = [];
  const missingIds = new Set<string>();
  const invalidQuantityIds = new Set<string>();

  for (const line of lines) {
    const id = line.id.trim();
    if (
      !id ||
      !Number.isSafeInteger(line.quantity) ||
      line.quantity < STOREFRONT_QUANTITY_LIMIT.MIN ||
      line.quantity > STOREFRONT_QUANTITY_LIMIT.MAX
    ) {
      invalidQuantityIds.add(id || "(empty-id)");
      continue;
    }
    if (!productsById.has(id)) {
      missingIds.add(id);
      continue;
    }
    const quantity = (quantities.get(id) ?? 0) + line.quantity;
    if (quantity > STOREFRONT_QUANTITY_LIMIT.MAX) {
      quantities.delete(id);
      invalidQuantityIds.add(id);
      continue;
    }
    if (!quantities.has(id)) order.push(id);
    quantities.set(id, quantity);
  }

  return {
    lines: order.flatMap((id) => {
      const product = productsById.get(id);
      const quantity = quantities.get(id);
      if (!product || quantity === undefined || invalidQuantityIds.has(id)) {
        return [];
      }
      return [{ product: cloneProduct(product), quantity }];
    }),
    missingIds: [...missingIds],
    invalidQuantityIds: [...invalidQuantityIds],
  };
}

function joinTaxonomy(preview: SafeStorefrontPreview): StorefrontProductDto {
  const department = departments.find((entry) => entry.id === preview.departmentId);
  const category = categories.find((entry) => entry.id === preview.categoryId);
  if (!department) {
    throw new Error(`Unknown storefront department: ${preview.departmentId}`);
  }
  if (!category) {
    throw new Error(`Unknown storefront category: ${preview.categoryId}`);
  }
  if (category.departmentId !== department.id) {
    throw new Error(
      `Storefront category ${category.id} does not belong to ${department.id}`,
    );
  }

  return {
    id: preview.id,
    slug: preview.slug,
    brand: preview.brand,
    model: preview.model,
    nameRu: preview.labelRuDraft,
    nameUzLatn: preview.labelUzLatnDraft,
    departmentId: department.id,
    departmentSlug: department.slug,
    departmentNameRu: department.label.ru,
    departmentNameUzLatn: department.label.uzLatn,
    categoryId: category.id,
    categorySlug: category.slug,
    categoryNameRu: category.label.ru,
    categoryNameUzLatn: category.label.uzLatn,
    publishStatus: preview.publishStatus,
  };
}

function relatedRank(
  candidate: StorefrontProductDto,
  current: StorefrontProductDto,
): number {
  if (candidate.categoryId === current.categoryId) return 0;
  if (
    candidate.departmentId === current.departmentId &&
    candidate.brand === current.brand
  ) {
    return 1;
  }
  if (candidate.departmentId === current.departmentId) return 2;
  if (candidate.brand === current.brand) return 3;
  return 4;
}

function compareStorefrontProducts(
  left: StorefrontProductDto,
  right: StorefrontProductDto,
): number {
  return (
    taxonomySortOrder(departments, left.departmentId) -
      taxonomySortOrder(departments, right.departmentId) ||
    taxonomySortOrder(categories, left.categoryId) -
      taxonomySortOrder(categories, right.categoryId) ||
    left.brand.localeCompare(right.brand, "ru") ||
    left.nameRu.localeCompare(right.nameRu, "ru") ||
    left.id.localeCompare(right.id)
  );
}

function taxonomySortOrder<T extends Department | Category>(
  entries: T[],
  id: string,
): number {
  return entries.find((entry) => entry.id === id)?.sortOrder ?? Number.MAX_SAFE_INTEGER;
}

function compareTaxonomyEntries<T extends Department | Category>(
  left: T,
  right: T,
): number {
  return left.sortOrder - right.sortOrder || left.id.localeCompare(right.id);
}

function findDepartment(value: string | null): Department | null {
  if (!value) return null;
  const search = normalizeSearchText(value);
  return (
    departments.find(
      (entry) =>
        normalizeSearchText(entry.id) === search ||
        normalizeSearchText(entry.slug) === search,
    ) ?? null
  );
}

function findCategory(value: string | null): Category | null {
  if (!value) return null;
  const search = normalizeSearchText(value);
  return (
    categories.find(
      (entry) =>
        normalizeSearchText(entry.id) === search ||
        normalizeSearchText(entry.slug) === search,
    ) ?? null
  );
}

function productSearchText(product: StorefrontProductDto): string {
  return normalizeSearchText(
    [
      product.brand,
      product.model,
      product.nameRu,
      product.nameUzLatn ?? "",
      product.departmentNameRu,
      product.departmentNameUzLatn,
      product.categoryNameRu,
      product.categoryNameUzLatn,
    ].join(" "),
  );
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase("ru");
}

function normalizeOptional(value: string | null | undefined): string | null {
  const normalized = value?.normalize("NFKC").replace(/\s+/g, " ").trim();
  return normalized ? normalized : null;
}

function normalizePage(value: number | null | undefined): number {
  return Number.isSafeInteger(value) && (value ?? 0) > 0 ? (value as number) : 1;
}

function normalizeLimit(value: number, fallback: number): number {
  if (!Number.isSafeInteger(value)) return fallback;
  return Math.min(Math.max(value, 0), MAX_LIST_LIMIT);
}

function taxonomyFacet(
  value: string,
  labelRu: string,
  labelUzLatn: string | null,
  count: number,
): StorefrontFacetOptionDto {
  return { value, labelRu, labelUzLatn, count };
}

function hasFacetCount(option: StorefrontFacetOptionDto): boolean {
  return option.count > 0;
}

function countBy(
  products: StorefrontProductDto[],
  field: "departmentId" | "categoryId" | "brand",
  value: string,
): number {
  return products.reduce(
    (count, product) => count + (product[field] === value ? 1 : 0),
    0,
  );
}

function cloneProduct(product: StorefrontProductDto): StorefrontProductDto {
  return { ...product };
}

function cloneProducts(products: StorefrontProductDto[]): StorefrontProductDto[] {
  return products.map(cloneProduct);
}
