import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { ProductMedia } from "@/components/product-media";
import { isLocale, localeCode, localePath } from "@/i18n/config";
import { getPageCopy } from "@/i18n/page-copy";
import { formatPrice, getProductBySlug, getProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";

interface ProductPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getProducts(localeCode.ru).map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const product = getProductBySlug(slug, locale);
  if (!product) {
    return {};
  }

  const title = `${product.name} ${product.model}`;
  return {
    title,
    description: product.summary,
    alternates: {
      canonical: localePath(locale, `/catalog/${product.slug}`),
      languages: {
        "ru-UZ": localePath(localeCode.ru, `/catalog/${product.slug}`),
        "uz-Latn-UZ": localePath(localeCode.uz, `/catalog/${product.slug}`),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === localeCode.uz ? "uz_UZ" : "ru_UZ",
      siteName: siteConfig.name,
      url: localePath(locale, `/catalog/${product.slug}`),
      title: `${title} · ZETA.UZ`,
      description: product.summary,
      images: [siteConfig.socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ZETA.UZ`,
      description: product.summary,
      images: [siteConfig.socialImage.url],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : localeCode.ru;
  const copy = getPageCopy(locale).product;
  const product = getProductBySlug(slug, locale);
  if (!product) {
    notFound();
  }

  const relatedProducts = getProducts(locale).filter((item) => item.id !== product.id).slice(0, 2);

  return (
    <div className="overflow-x-clip pb-24 md:pb-0">
      <section className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-2 px-4 py-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-steel sm:px-6 sm:py-4 lg:px-10">
          <Link href={localePath(locale, "/catalog")} className="inline-flex items-center gap-2 hover:text-orange">
            <ArrowLeft size={14} aria-hidden="true" /> {copy.catalog}
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span>{product.categoryLabel}</span>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="font-bold text-ink">{product.model}</span>
        </div>
      </section>

      <section className="site-grid border-b border-line">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="border-line lg:border-r">
            <ProductMedia product={product} locale={locale} variant="hero" eager />
          </div>

          <div className="flex flex-col justify-center px-4 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-14 xl:px-14">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.11em] text-orange">
                {product.categoryLabel}
              </span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-steel">{copy.demo}</span>
            </div>

            <h1 className="mt-5 break-words font-display text-[clamp(2.75rem,6vw,6.6rem)] font-semibold uppercase leading-[0.88] tracking-[-0.05em]">
              {product.name}
              <span className="mt-2 block text-orange">{product.model}</span>
            </h1>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-7 text-steel sm:text-base">{product.summary}</p>

            <div className="mt-6 border-y border-line py-5 sm:mt-8 sm:py-6">
              <p className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-semibold uppercase leading-none tracking-[-0.035em]">
                {formatPrice(product.price, locale)}
              </p>
              <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-steel">
                <span className="size-2.5 rounded-full bg-green-600" aria-hidden="true" />
                {product.stockLabel}
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-2 border-l border-t border-line">
              {product.specs.map((spec) => (
                <div key={spec.label} className="min-w-0 border-b border-r border-line bg-paper p-4">
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-steel">{spec.label}</dt>
                  <dd className="mt-2 break-words text-xs font-extrabold uppercase leading-5">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
              <AddToCartButton
                productId={product.id}
                productName={`${product.name} ${product.model}`}
                locale={locale}
                className="min-h-14 w-full text-sm"
              />
              <Link href={localePath(locale, "/cart")} className="button-secondary min-h-14 px-6">
                {copy.cart} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-4 text-[0.68rem] leading-5 text-steel">
              {copy.syncNote}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-ink text-cream">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-3">
          {[
            { icon: MapPin, ...copy.benefits[0] },
            { icon: Truck, ...copy.benefits[1] },
            { icon: ShieldCheck, ...copy.benefits[2] },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="flex gap-4 border-b border-white/15 p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 lg:p-8">
                <Icon size={24} strokeWidth={1.4} className="shrink-0 text-orange-bright" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-xl uppercase">{item.title}</h2>
                  <p className="mt-2 text-xs leading-5 text-cream/60">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div>
            <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange">{copy.about}</span>
            <h2 className="mt-4 font-display text-[clamp(2.7rem,5vw,5.1rem)] font-semibold uppercase leading-[0.92] tracking-[-0.045em]">
              {copy.readyTitle}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-steel">{product.description}</p>
          </div>
          <div className="border border-line bg-paper">
            <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7">
              <PackageCheck size={20} className="text-orange" aria-hidden="true" />
              <h3 className="font-display text-xl uppercase">{copy.supportTitle}</h3>
            </div>
            <ul className="divide-y divide-line">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-3 px-5 py-4 text-sm leading-6 sm:px-7">
                  <Check size={17} className="mt-1 shrink-0 text-orange" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="site-grid border-t border-line py-14 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange">{copy.moreMarker}</span>
              <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">{copy.otherModels}</h2>
            </div>
            <Link href={localePath(locale, "/catalog")} className="hidden text-xs font-bold uppercase tracking-[0.1em] hover:text-orange sm:inline-flex sm:items-center sm:gap-2">
              {copy.allProducts} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink/15 bg-paper/95 px-3 pt-3 shadow-[0_-16px_45px_rgba(30,35,38,0.14)] backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-[1fr_auto] items-center gap-3">
          <div className="min-w-0">
            <span className="block font-mono text-[0.64rem] font-bold uppercase tracking-[0.1em] text-steel">
              {product.model}
            </span>
            <strong className="mt-1 block whitespace-nowrap font-display text-base uppercase text-orange min-[380px]:text-lg">
              {formatPrice(product.price, locale)}
            </strong>
          </div>
          <AddToCartButton
            productId={product.id}
            productName={`${product.name} ${product.model}`}
            locale={locale}
            compact
            announce={false}
            className="min-h-12 whitespace-nowrap"
          />
        </div>
      </div>
    </div>
  );
}
