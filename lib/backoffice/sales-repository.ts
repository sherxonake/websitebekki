import "server-only";

import {
  listStorefrontProducts,
  type StorefrontProductDto,
} from "@/lib/storefront/repository";
import {
  salesDemoCases,
} from "@/lib/backoffice/sales-demo-data";
import type {
  SalesSafeProductDto,
  SalesWorkspaceDto,
} from "@/lib/backoffice/sales-types";

export function getSalesDemoWorkspace(): SalesWorkspaceDto {
  const products = listStorefrontProducts().map((product) =>
    Object.freeze(toSalesSafeProduct(product)),
  );
  const resolvedIds = new Set(products.map((product) => product.id));

  if (
    products.length !== 75 ||
    salesDemoCases.some((demoCase) =>
      demoCase.productLines.some((line) => !resolvedIds.has(line.productId)),
    )
  ) {
    throw new Error("Sales demo safe catalog boundary is incomplete.");
  }

  return Object.freeze({
    cases: salesDemoCases,
    products: Object.freeze(products),
  });
}

function toSalesSafeProduct(
  product: StorefrontProductDto,
): SalesSafeProductDto {
  return {
    id: product.id,
    brand: product.brand,
    model: product.model,
    categoryId: product.categoryId,
    categoryNameRu: product.categoryNameRu,
    categoryNameUzLatn: product.categoryNameUzLatn,
  };
}
