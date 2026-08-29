import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CartPageClient } from "@/components/cart-page-client";
import { SectionMarker } from "@/components/section-marker";

export const metadata: Metadata = {
  title: "Корзина",
  description: "Корзина товаров ZETA.UZ.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartPage() {
  return (
    <div className="site-grid min-h-[70vh] border-b border-line py-7 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <Link href="/catalog" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-steel hover:text-orange">
          <ArrowLeft size={15} aria-hidden="true" /> Каталог
        </Link>
        <div className="mt-5 border-b border-line pb-5 sm:mt-8 sm:pb-8">
          <SectionMarker index="03" label="Путь заказа" />
          <h1 className="mt-4 break-words font-display text-[clamp(3rem,9vw,8rem)] font-semibold uppercase leading-[0.86] tracking-[-0.055em] sm:mt-5">
            Корзина
          </h1>
        </div>
        <div className="mt-5 sm:mt-8">
          <CartPageClient />
        </div>
      </div>
    </div>
  );
}
