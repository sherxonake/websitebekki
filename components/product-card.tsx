import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatPrice, type Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  return (
    <article className="group flex min-w-0 flex-col border border-line bg-paper transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-ink hover:shadow-[0_18px_50px_rgba(30,35,38,0.10)]">
      <Link
        href={`/catalog/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden border-b border-line bg-[#ebe8df]"
        aria-label={`${product.name} ${product.model}`}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.035] sm:p-7"
        />
        <span className="absolute left-3 top-3 border border-ink/15 bg-paper/95 px-2.5 py-1 font-mono text-[0.56rem] font-bold uppercase tracking-[0.12em] backdrop-blur">
          {product.badge}
        </span>
        <span className="absolute bottom-3 right-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel">
          {product.sku}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[0.58rem] uppercase tracking-[0.13em] text-steel">
          <span>{product.categoryLabel}</span>
          <span className="flex items-center gap-1.5 text-ink">
            <MapPin size={12} className="text-orange" aria-hidden="true" />
            Ташкент
          </span>
        </div>

        <Link href={`/catalog/${product.slug}`} className="mt-5 block">
          <h3 className="font-display text-2xl uppercase leading-[1.02] tracking-[-0.025em] sm:text-[1.7rem]">
            {product.name}
            <span className="mt-1 block text-orange">{product.model}</span>
          </h3>
        </Link>
        <p className="mt-4 text-sm leading-6 text-steel">{product.summary}</p>

        <div className="mt-auto pt-7">
          <p className="font-display text-2xl font-semibold uppercase tracking-[-0.02em]">
            {formatPrice(product.price)}
          </p>
          <p className="mt-2 flex items-center gap-2 text-[0.66rem] font-semibold text-steel">
            <span className="size-2 rounded-full bg-green-600" aria-hidden="true" />
            {product.stockLabel}
          </p>

          <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto]">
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
