"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";

interface CartLinkProps {
  mobile?: boolean;
}

export function CartLink({ mobile = false }: CartLinkProps) {
  const { itemCount } = useCart();

  if (mobile) {
    return (
      <Link
        href="/cart"
        className="mt-5 flex min-h-12 items-center justify-between border border-ink px-4 font-display text-lg uppercase"
      >
        Корзина
        <span className="flex items-center gap-2 font-mono text-xs">
          <ShoppingCart size={17} aria-hidden="true" />
          {itemCount}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href="/cart"
      aria-label={`Корзина, товаров: ${itemCount}`}
      className="relative grid size-11 place-items-center border border-line bg-paper transition-colors hover:border-ink hover:bg-white"
    >
      <ShoppingCart size={18} strokeWidth={1.8} aria-hidden="true" />
      {itemCount > 0 ? (
        <span className="absolute -right-2 -top-2 grid min-h-5 min-w-5 place-items-center rounded-full bg-orange px-1 font-mono text-[0.58rem] font-bold text-white">
          {itemCount}
        </span>
      ) : null}
    </Link>
  );
}
