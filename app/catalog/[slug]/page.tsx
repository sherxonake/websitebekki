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
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { formatPrice, getProductBySlug, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {};
  }

  const title = `${product.name} ${product.model}`;
  return {
    title,
    description: product.summary,
    alternates: {
      canonical: `/catalog/${product.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "ru_UZ",
      siteName: siteConfig.name,
      url: `/catalog/${product.slug}`,
      title: `${title} · ZETA.UZ`,
      description: product.summary,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 2);

  return (
    <div className="overflow-x-clip">
      <section className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-2 px-4 py-4 font-mono text-[0.58rem] uppercase tracking-[0.11em] text-steel sm:px-6 lg:px-10">
          <Link href="/catalog" className="inline-flex items-center gap-2 hover:text-orange">
            <ArrowLeft size={14} aria-hidden="true" /> Каталог
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span>{product.categoryLabel}</span>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="font-bold text-ink">{product.model}</span>
        </div>
      </section>

      <section className="site-grid border-b border-line">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative min-h-[390px] overflow-hidden border-line bg-[#ebe8df] sm:min-h-[560px] lg:border-r">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-contain p-7 sm:p-12 lg:p-16"
            />
            <span className="absolute left-4 top-4 border border-ink bg-paper px-3 py-1.5 font-mono text-[0.58rem] font-bold uppercase tracking-[0.13em] sm:left-7 sm:top-7">
              {product.badge}
            </span>
            <span className="absolute bottom-4 right-4 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-steel sm:bottom-7 sm:right-7">
              {product.sku}
            </span>
          </div>

          <div className="flex flex-col justify-center px-4 py-10 sm:px-8 sm:py-14 lg:px-10 xl:px-14">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange">
                {product.categoryLabel}
              </span>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-steel">Демо-позиция</span>
            </div>

            <h1 className="mt-6 break-words font-display text-[clamp(3.2rem,6vw,6.6rem)] font-semibold uppercase leading-[0.86] tracking-[-0.055em]">
              {product.name}
              <span className="mt-2 block text-orange">{product.model}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-steel">{product.summary}</p>

            <div className="mt-8 border-y border-line py-6">
              <p className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold uppercase leading-none tracking-[-0.035em]">
                {formatPrice(product.price)}
              </p>
              <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-steel">
                <span className="size-2.5 rounded-full bg-green-600" aria-hidden="true" />
                {product.stockLabel}
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-2 border-l border-t border-line">
              {product.specs.map((spec) => (
                <div key={spec.label} className="min-w-0 border-b border-r border-line bg-paper p-4">
                  <dt className="font-mono text-[0.54rem] uppercase tracking-[0.11em] text-steel">{spec.label}</dt>
                  <dd className="mt-2 break-words text-xs font-extrabold uppercase leading-5">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
              <AddToCartButton
                productId={product.id}
                productName={`${product.name} ${product.model}`}
                className="min-h-14 w-full text-sm"
              />
              <Link href="/cart" className="button-secondary min-h-14 px-6">
                Корзина <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-4 text-[0.68rem] leading-5 text-steel">
              Цена и фактический остаток будут синхронизированы с CRM/ERP после подключения товарной базы.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-ink text-cream">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-3">
          {[
            { icon: MapPin, title: "Склад в Ташкенте", text: "Проверяем наличие перед подтверждением" },
            { icon: Truck, title: "По Узбекистану", text: "Доставляем в 14 регионов страны" },
            { icon: ShieldCheck, title: "Монтаж и сервис", text: "Сопровождаем после установки" },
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
            <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange">О модели</span>
            <h2 className="mt-4 font-display text-[clamp(2.7rem,5vw,5.1rem)] font-semibold uppercase leading-[0.92] tracking-[-0.045em]">
              Готова к вашей задаче
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-steel">{product.description}</p>
          </div>
          <div className="border border-line bg-paper">
            <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7">
              <PackageCheck size={20} className="text-orange" aria-hidden="true" />
              <h3 className="font-display text-xl uppercase">Что входит в сопровождение</h3>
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
              <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange">Ещё в каталоге</span>
              <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Другие модели</h2>
            </div>
            <Link href="/catalog" className="hidden text-xs font-bold uppercase tracking-[0.1em] hover:text-orange sm:inline-flex sm:items-center sm:gap-2">
              Все товары <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
