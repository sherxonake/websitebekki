"use client";

import { Plus } from "lucide-react";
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
    add: "Добавить в подбор",
    compactAdd: "В подбор",
    inCart: "В подборе",
    ariaLabel: (productName: string) => `Добавить ${productName} в подбор техники`,
    liveMessage: (productName: string, quantity: number) =>
      `${productName}: в подборе ${quantity}`,
  },
  [localeCode.uz]: {
    add: "Tanlovga qo‘shish",
    compactAdd: "Tanlovga",
    inCart: "Tanlovda",
    ariaLabel: (productName: string) => `${productName} mahsulotini texnika tanloviga qo‘shish`,
    liveMessage: (productName: string, quantity: number) =>
      `${productName}: tanlovda ${quantity} ta`,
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
  const quantity = items.find((item) => item.id === productId)?.quantity ?? 0;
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
        <Plus size={16} aria-hidden="true" />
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
