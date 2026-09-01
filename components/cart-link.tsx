"use client";

import { PanelsTopLeft } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { defaultLocale, localeCode, localePath, type Locale } from "@/i18n/config";

interface CartLinkProps {
  mobile?: boolean;
  locale?: Locale;
  label?: string;
  onNavigate?: () => void;
}

interface CartLinkCopy {
  label: string;
  ariaLabel: (itemCount: number) => string;
}

const cartLinkCopy = {
  [localeCode.ru]: {
    label: "Подбор",
    ariaLabel: (itemCount: number) => `Подбор техники, позиций: ${itemCount}`,
  },
  [localeCode.uz]: {
    label: "Tanlov",
    ariaLabel: (itemCount: number) => `Texnika tanlovi, pozitsiyalar: ${itemCount}`,
  },
} satisfies Record<Locale, CartLinkCopy>;

export function CartLink({
  mobile = false,
  locale = defaultLocale,
  label,
  onNavigate,
}: CartLinkProps) {
  const { itemCount } = useCart();
  const cartHref = localePath(locale, "/cart");
  const copy = cartLinkCopy[locale];
  const visibleLabel = label ?? copy.label;

  if (mobile) {
    return (
      <Link
        href={cartHref}
        onClick={onNavigate}
        className="mt-5 flex min-h-12 items-center justify-between border border-ink px-4 font-display text-lg uppercase"
      >
        {visibleLabel}
        <span className="flex items-center gap-2 font-mono text-xs">
          <PanelsTopLeft size={17} aria-hidden="true" />
          {itemCount}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={cartHref}
      onClick={onNavigate}
      aria-label={copy.ariaLabel(itemCount)}
      className="relative grid size-11 place-items-center border border-line bg-paper transition-colors hover:border-ink hover:bg-white"
    >
      <PanelsTopLeft size={18} strokeWidth={1.8} aria-hidden="true" />
      {itemCount > 0 ? (
        <span className="absolute -right-2 -top-2 grid min-h-5 min-w-5 place-items-center rounded-full bg-orange px-1 font-mono text-[0.58rem] font-bold text-white">
          {itemCount}
        </span>
      ) : null}
    </Link>
  );
}
