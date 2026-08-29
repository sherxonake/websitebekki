"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { localeCode, type Locale } from "@/i18n/config";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  locale: Locale;
  className?: string;
  compact?: boolean;
  announce?: boolean;
}

interface AddToCartCopy {
  add: string;
  compactAdd: string;
  inCart: string;
  ariaLabel: (productName: string) => string;
  liveMessage: (productName: string, quantity: number) => string;
}

const addToCartCopy = {
  [localeCode.ru]: {
    add: "В корзину",
    compactAdd: "В корзину",
    inCart: "В корзине",
    ariaLabel: (productName: string) => `Добавить ${productName} в корзину`,
    liveMessage: (productName: string, quantity: number) =>
      `${productName}: в корзине ${quantity}`,
  },
  [localeCode.uz]: {
    add: "Savatga qoʻshish",
    compactAdd: "Savatga",
    inCart: "Savatda",
    ariaLabel: (productName: string) => `${productName} mahsulotini savatga qoʻshish`,
    liveMessage: (productName: string, quantity: number) =>
      `${productName}: savatda ${quantity} ta`,
  },
} satisfies Record<Locale, AddToCartCopy>;

export function AddToCartButton({
  productId,
  productName,
  locale,
  className = "",
  compact = false,
  announce = true,
}: AddToCartButtonProps) {
  const { addItem, items } = useCart();
  const quantity = items.find((item) => item.productId === productId)?.quantity ?? 0;
  const copy = addToCartCopy[locale];
  const buttonLabel = quantity > 0
    ? compact ? `${copy.inCart} ${quantity}` : `${copy.inCart} · ${quantity}`
    : compact ? copy.compactAdd : copy.add;

  return (
    <>
      <button
        type="button"
        onClick={() => addItem(productId)}
        aria-label={copy.ariaLabel(productName)}
        className={`button-primary whitespace-nowrap ${compact ? "px-4" : "px-6"} ${className}`}
      >
        <ShoppingCart size={16} aria-hidden="true" />
        {buttonLabel}
      </button>
      {announce ? (
        <span className="sr-only" aria-live="polite">
          {quantity > 0 ? copy.liveMessage(productName, quantity) : ""}
        </span>
      ) : null}
    </>
  );
}
