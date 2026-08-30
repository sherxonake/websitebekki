import "server-only";

import {
  resolveStorefrontLines,
  type StorefrontProductDto,
} from "@/lib/storefront/repository";
import {
  SALES_DEMO_PRODUCT_IDS,
  SALES_DEMO_PRODUCT_INPUTS,
  salesDemoCases,
} from "@/lib/backoffice/sales-demo-data";
import type {
  SalesSafeProductDto,
  SalesWorkspaceDto,
} from "@/lib/backoffice/sales-types";

export function getSalesDemoWorkspace(): SalesWorkspaceDto {
  const resolution = resolveStorefrontLines(
    SALES_DEMO_PRODUCT_INPUTS.map((line) => ({
      id: line.productId,
      quantity: line.quantity,
    })),
  );

  if (
    resolution.missingIds.length > 0 ||
    resolution.invalidQuantityIds.length > 0 ||
    resolution.lines.length !== SALES_DEMO_PRODUCT_IDS.length
  ) {
    throw new Error("Sales demo products failed the safe catalog boundary.");
  }

  const products = resolution.lines.map((line) =>
    Object.freeze(toSalesSafeProduct(line.product)),
  );
  const resolvedIds = new Set(products.map((product) => product.id));

  if (SALES_DEMO_PRODUCT_IDS.some((id) => !resolvedIds.has(id))) {
    throw new Error("Sales demo product allowlist is incomplete.");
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
