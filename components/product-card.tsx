import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductStage } from "@/components/product-stage";
import { localeCode, localePath, type Locale } from "@/i18n/config";
import type { StorefrontProductDto } from "@/lib/storefront/repository";

interface ProductCardProps {
  product: StorefrontProductDto;
  locale: Locale;
  index?: number;
}

interface ProductCardCopy {
  preview: string;
  status: string;
  details: string;
}

const productCardCopy = {
  [localeCode.ru]: {
    preview: "Предпросмотр",
    status: "Цена и наличие уточняются",
    details: "Подробнее",
  },
  [localeCode.uz]: {
    preview: "Ko‘rib chiqish",
    status: "Narx va mavjudlik aniqlanmoqda",
    details: "Batafsil",
  },
} as const satisfies Record<Locale, ProductCardCopy>;

export function ProductCard({ product, locale, index = 0 }: ProductCardProps) {
  const copy = productCardCopy[locale];
  const productHref = localePath(locale, `/catalog/${product.slug}`);
  const categoryName = locale === localeCode.ru
    ? product.categoryNameRu
    : product.categoryNameUzLatn;

  return (
    <article className="group relative flex min-w-0 flex-col border border-line bg-paper transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[18px_22px_0_rgba(30,35,38,.08)]">
      <div className="absolute -left-px -top-6 z-20 font-mono text-[0.58rem] font-bold tracking-[0.12em] text-steel">
        {String(index + 1).padStart(2, "0")} / {product.brand.toUpperCase()}
      </div>
      <Link href={productHref} className="block border-b border-line" aria-label={`${product.brand} ${product.model}`}>
        <ProductStage
          brand={product.brand}
          model={product.model}
          categoryId={product.categoryId}
          categoryName={categoryName}
          compact
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.6rem] font-bold uppercase tracking-[0.12em] text-steel">
          <span>{categoryName}</span>
          <span className="border border-orange/35 px-2 py-1 text-orange">{copy.preview}</span>
        </div>
        <h3 className="mt-5 font-display text-[2rem] font-semibold uppercase leading-[0.94] tracking-[-0.035em] sm:text-[2.35rem]">
          <span className="block text-[0.72em] text-steel">{product.brand}</span>
          <span className="mt-1 block break-words">{product.model}</span>
        </h3>
        <p className="mt-5 border-l-2 border-orange pl-3 text-xs font-semibold leading-5 text-steel">
          {copy.status}
        </p>
        <div className="mt-auto grid gap-2 pt-6 min-[420px]:grid-cols-[1fr_auto]">
          <Link href={productHref} className="button-secondary min-h-12 px-4">
            {copy.details}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <AddToCartButton
            productId={product.id}
            productName={`${product.brand} ${product.model}`}
            locale={locale}
            compact
            className="min-h-12 w-full"
          />
        </div>
      </div>
    </article>
  );
}
