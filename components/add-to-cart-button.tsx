"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart-provider";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  className?: string;
  compact?: boolean;
}

export function AddToCartButton({
  productId,
  productName,
  className = "",
  compact = false,
}: AddToCartButtonProps) {
  const { addItem, items } = useCart();
  const quantity = items.find((item) => item.productId === productId)?.quantity ?? 0;

  return (
    <button
      type="button"
      onClick={() => addItem(productId)}
      aria-label={`Добавить ${productName} в корзину`}
      className={`button-primary ${compact ? "px-4" : "px-6"} ${className}`}
    >
      <ShoppingCart size={16} aria-hidden="true" />
      {quantity > 0 ? `В корзине · ${quantity}` : "В корзину"}
    </button>
  );
}
