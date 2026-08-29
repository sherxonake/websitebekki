import Image from "next/image";
import { localeCode, type Locale } from "@/i18n/config";
import type { Product } from "@/lib/products";

const productMediaVariant = {
  card: "card",
  hero: "hero",
  thumbnail: "thumbnail",
} as const;

type ProductMediaVariant =
  (typeof productMediaVariant)[keyof typeof productMediaVariant];

interface ProductMediaProps {
  product: Product;
  locale: Locale;
  variant?: ProductMediaVariant;
  eager?: boolean;
  className?: string;
}

const variantClassNames: Record<ProductMediaVariant, string> = {
  card: "aspect-[4/3] min-h-0",
  hero: "h-[310px] sm:h-[500px] lg:h-full lg:min-h-[610px]",
  thumbnail: "aspect-square min-h-0",
};

const imageClassNames: Record<ProductMediaVariant, string> = {
  card: "p-2 sm:p-4",
  hero: "p-3 sm:p-7 lg:p-10",
  thumbnail: "p-1.5",
};

const imageSizes: Record<ProductMediaVariant, string> = {
  card: "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw",
  hero: "(min-width: 1024px) 54vw, 100vw",
  thumbnail: "170px",
};

const productScaleClassNames: Record<string, string> = {
  "zt-run-pro": "scale-[1.04] sm:scale-[1.07]",
  "zt-ellipse-e8": "scale-[1.08] sm:scale-[1.1]",
  "zt-station-x5": "scale-[1.1] sm:scale-[1.13]",
};

const equipmentLabel = {
  [localeCode.ru]: "ZETA · Оборудование",
  [localeCode.uz]: "ZETA · Uskunalar",
} as const satisfies Record<Locale, string>;

export function ProductMedia({
  product,
  locale,
  variant = productMediaVariant.card,
  eager = false,
  className = "",
}: ProductMediaProps) {
  const showTechnicalDetails = variant !== productMediaVariant.thumbnail;
  const scaleClassName = productScaleClassNames[product.id] ?? "scale-100";

  return (
    <div
      className={`group/media relative isolate overflow-hidden bg-[radial-gradient(circle_at_52%_38%,#fff_0%,#f2efe7_48%,#ddd8ce_100%)] ${variantClassNames[variant]} ${className}`}
    >
      <div className="site-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute inset-x-[8%] bottom-[12%] h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-[52%] size-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45 blur-3xl"
        aria-hidden="true"
      />

      {showTechnicalDetails ? (
        <>
          <span className="absolute left-3 top-3 z-20 inline-flex min-h-7 items-center gap-2 border border-ink/15 bg-paper/90 px-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.09em] backdrop-blur sm:left-5 sm:top-5">
            <span className="size-1.5 rounded-full bg-green-600" aria-hidden="true" />
            {product.badge}
          </span>
          <span className="absolute right-3 top-3 z-20 border border-ink/10 bg-paper/75 px-2 py-1 font-mono text-[0.66rem] font-bold uppercase tracking-[0.08em] text-steel backdrop-blur sm:right-5 sm:top-5">
            {product.sku}
          </span>
          <span className="absolute bottom-3 left-3 z-20 border-l-2 border-orange bg-ink/90 px-3 py-2 font-mono text-[0.62rem] font-bold uppercase tracking-[0.15em] text-cream backdrop-blur sm:bottom-5 sm:left-5">
            {equipmentLabel[locale]}
          </span>
        </>
      ) : null}

      <Image
        src={product.image}
        alt={product.imageAlt}
        fill
        loading={eager ? "eager" : "lazy"}
        sizes={imageSizes[variant]}
        className={`relative z-10 object-contain drop-shadow-[0_16px_18px_rgba(22,26,28,0.14)] transition-transform duration-500 group-hover/media:-translate-y-1 ${imageClassNames[variant]} ${scaleClassName}`}
      />
    </div>
  );
}
