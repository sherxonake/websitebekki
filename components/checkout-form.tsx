"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { localeCode, localePath, type Locale } from "@/i18n/config";
import type { DemoFlowCopy } from "@/i18n/page-copy";

interface CheckoutFormProps {
  locale: Locale;
  copy: DemoFlowCopy;
}

const fieldClassName = "mt-2 min-h-12 w-full border border-line bg-cream px-3 text-sm outline-none placeholder:text-steel/60 focus:border-orange";
const labelClassName = "font-mono text-[0.62rem] font-bold uppercase tracking-[0.11em] text-steel";

export function CheckoutForm({ locale, copy }: CheckoutFormProps) {
  const { items, isReady } = useCart();
  const router = useRouter();
  const [isMoving, setIsMoving] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isMoving || items.length === 0) return;
    setIsMoving(true);
    router.push(localePath(locale, "/order/success"));
  }

  if (!isReady) return <div className="min-h-[420px] animate-pulse border border-line bg-paper" />;

  if (items.length === 0) {
    return (
      <div className="border border-line bg-paper p-7 sm:p-12">
        <h2 className="font-display text-5xl uppercase">{locale === localeCode.ru ? "Сначала соберите подбор" : "Avval tanlov tuzing"}</h2>
        <Link href={localePath(locale, "/catalog")} className="button-primary mt-7 px-6">{locale === localeCode.ru ? "Открыть каталог" : "Katalogni ochish"}<ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
      <div className="border border-line bg-paper">
        <div className="flex gap-3 border-b border-orange/35 bg-orange/5 p-5 text-sm leading-6 sm:p-6">
          <Info size={20} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
          <div><strong className="block font-display text-xl uppercase text-orange">{copy.noticeTitle}</strong><p className="mt-2 text-steel">{copy.noticeText}</p></div>
        </div>
        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
          <label className={labelClassName}>{copy.contactLabel}<input name="demo-name" type="text" required maxLength={60} placeholder={copy.contactPlaceholder} className={fieldClassName} /></label>
          <label className={labelClassName}>{copy.regionLabel}<input name="demo-region" type="text" required maxLength={60} placeholder={copy.regionPlaceholder} className={fieldClassName} /></label>
          <label className={`${labelClassName} sm:col-span-2`}>{copy.commentLabel}<textarea name="demo-comment" rows={6} maxLength={300} placeholder={copy.commentPlaceholder} className={`${fieldClassName} resize-y py-3`} /></label>
        </div>
      </div>
      <aside className="border border-ink bg-ink p-6 text-cream lg:sticky lg:top-32 sm:p-8">
        <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange-bright">DEMO / NO SUBMIT</span>
        <strong className="mt-5 block font-display text-6xl font-semibold uppercase">{items.length}</strong>
        <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.12em] text-cream/55">{locale === localeCode.ru ? "позиций в подборе" : "tanlovdagi pozitsiya"}</span>
        <p className="mt-7 border-l-2 border-orange-bright pl-4 text-sm leading-7 text-cream/65">{copy.noticeText}</p>
        <button type="submit" disabled={isMoving} className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-orange px-5 text-xs font-extrabold uppercase tracking-[0.09em] text-white hover:bg-orange-dark disabled:opacity-60">{copy.submit}<ArrowRight size={16} aria-hidden="true" /></button>
        <Link href={localePath(locale, "/cart")} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/60 hover:text-white"><ArrowLeft size={14} aria-hidden="true" />{copy.back}</Link>
      </aside>
    </form>
  );
}
