import "server-only";

import {
  getFeaturedStorefrontProducts,
  queryStorefrontProducts,
  type StorefrontProductDto,
} from "@/lib/storefront/repository";
import { localeCode, type Locale } from "@/i18n/config";
import type {
  MobileDemoWorkspaceDto,
  MobileSafeProductDto,
} from "@/lib/mobile-demo/types";

const MOBILE_DEMO_PRODUCT_LIMIT = 8 as const;

export function getMobileDemoWorkspace(
  locale: Locale,
): MobileDemoWorkspaceDto {
  const products = getFeaturedStorefrontProducts(MOBILE_DEMO_PRODUCT_LIMIT).map(
    (product) => Object.freeze(toMobileSafeProduct(product, locale)),
  );

  if (products.length !== MOBILE_DEMO_PRODUCT_LIMIT) {
    throw new Error("Mobile demo requires exactly eight safe catalog products.");
  }

  return Object.freeze({
    products: Object.freeze(products),
    totalProducts: queryStorefrontProducts().totalItems,
  });
}

function toMobileSafeProduct(
  product: StorefrontProductDto,
  locale: Locale,
): MobileSafeProductDto {
  return {
    id: product.id,
    brand: product.brand,
    model: product.model,
    categoryId: product.categoryId,
    categoryName:
      locale === localeCode.ru
        ? product.categoryNameRu
        : product.categoryNameUzLatn,
  };
}
