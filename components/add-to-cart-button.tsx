"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart-provider";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  className?: string;
  compact?: boolean;
  announce?: boolean;
}

export function AddToCartButton({
  productId,
  productName,
  className = "",
  compact = false,
  announce = true,
}: AddToCartButtonProps) {
  const { addItem, items } = useCart();
  const quantity = items.find((item) => item.productId === productId)?.quantity ?? 0;
  const buttonLabel = quantity > 0
    ? compact ? `В корзине ${quantity}` : `В корзине · ${quantity}`
    : "В корзину";

  return (
    <>
      <button
        type="button"
        onClick={() => addItem(productId)}
        aria-label={`Добавить ${productName} в корзину`}
        className={`button-primary whitespace-nowrap ${compact ? "px-4" : "px-6"} ${className}`}
      >
        <ShoppingCart size={16} aria-hidden="true" />
        {buttonLabel}
      </button>
      {announce ? (
        <span className="sr-only" aria-live="polite">
          {quantity > 0 ? `${productName}: в корзине ${quantity}` : ""}
        </span>
      ) : null}
    </>
  );
}
