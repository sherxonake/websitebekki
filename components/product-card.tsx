import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductMedia } from "@/components/product-media";
import { formatPrice, type Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden border border-line bg-paper shadow-[0_1px_0_rgba(30,35,38,0.04)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-ink/70 hover:shadow-[0_22px_60px_rgba(30,35,38,0.12)]">
      <Link
        href={`/catalog/${product.slug}`}
        className="block border-b border-line"
        aria-label={`${product.name} ${product.model}`}
      >
        <ProductMedia product={product} eager={eager} />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-steel">
          <span>{product.categoryLabel}</span>
          <span className="flex items-center gap-1.5 text-ink">
            <MapPin size={12} className="text-orange" aria-hidden="true" />
            Ташкент
          </span>
        </div>

        <div className="mt-4">
          <h3 className="font-display text-[1.75rem] uppercase leading-[0.98] tracking-[-0.03em] sm:text-[2rem]">
            {product.name}
            <span className="mt-1.5 block text-orange">{product.model}</span>
          </h3>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-steel">{product.summary}</p>

        <div className="mt-auto pt-5">
          <p className="font-display text-[1.65rem] font-semibold uppercase tracking-[-0.025em] sm:text-3xl">
            {formatPrice(product.price)}
          </p>
          <p className="mt-2 flex items-center gap-2 text-[0.72rem] font-semibold text-steel">
            <span className="size-2 rounded-full bg-green-600" aria-hidden="true" />
            {product.stockLabel}
          </p>

          <div className="mt-4 grid gap-2 min-[380px]:grid-cols-[1fr_auto]">
            <Link href={`/catalog/${product.slug}`} className="button-secondary px-4">
              Подробнее
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <AddToCartButton
              productId={product.id}
              productName={`${product.name} ${product.model}`}
              compact
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
