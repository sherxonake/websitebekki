import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";
import { SectionMarker } from "@/components/section-marker";

export const metadata: Metadata = {
  title: "Оформление доставки",
  description: "Оформление доставки оборудования ZETA.UZ по Узбекистану.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <div className="site-grid min-h-[70vh] border-b border-line py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <Link href="/cart" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-steel hover:text-orange">
          <ArrowLeft size={15} aria-hidden="true" /> Корзина
        </Link>
        <div className="mt-8 border-b border-line pb-8">
          <SectionMarker index="04" label="Доставка по Узбекистану" />
          <h1 className="mt-5 break-words font-display text-[clamp(3.2rem,8vw,7.2rem)] font-semibold uppercase leading-[0.86] tracking-[-0.06em]">
            Оформление
            <span className="block text-orange">доставки</span>
          </h1>
        </div>
        <div className="mt-8">
          <CheckoutForm />
        </div>
      </div>
    </div>
  );
}
