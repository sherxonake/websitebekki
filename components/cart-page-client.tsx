"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { ProductStage } from "@/components/product-stage";
import { localeCode, localePath, type Locale } from "@/i18n/config";
import type { SelectionCopy } from "@/i18n/page-copy";
import type {
  StorefrontLineResolutionDto,
  StorefrontResolvedLineDto,
} from "@/lib/storefront/types";

interface CartPageClientProps {
  locale: Locale;
  copy: SelectionCopy;
}

interface ResolutionSnapshot {
  signature: string;
  lines: StorefrontResolvedLineDto[];
  error: boolean;
}

export function CartPageClient({ locale, copy }: CartPageClientProps) {
  const { items, isReady, setQuantity, removeItem, clearCart } = useCart();
  const [resolution, setResolution] = useState<ResolutionSnapshot>({ signature: "", lines: [], error: false });
  const selectionSignature = items.map((item) => `${item.id}:${item.quantity}`).join("|");

  useEffect(() => {
    if (!isReady || items.length === 0) return;

    const controller = new AbortController();
    fetch("/api/catalog/resolve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines: items }),
      signal: controller.signal,
    })
      .then(async (response) => {
        const value: unknown = await response.json();
        if (!response.ok || !isLineResolution(value)) throw new Error("Invalid resolver response");
        return value;
      })
      .then((resolution) => {
        setResolution({ signature: selectionSignature, lines: resolution.lines, error: false });
        for (const id of [...resolution.missingIds, ...resolution.invalidQuantityIds]) removeItem(id);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setResolution({ signature: selectionSignature, lines: [], error: true });
      });

    return () => controller.abort();
  }, [isReady, items, removeItem, selectionSignature]);

  if (!isReady || (items.length > 0 && resolution.signature !== selectionSignature)) {
    return <SelectionShell><p className="font-display text-3xl uppercase text-steel">{copy.loading}</p></SelectionShell>;
  }

  if (resolution.error) {
    return <SelectionShell><p className="max-w-xl text-base leading-8 text-steel">{copy.resolveError}</p></SelectionShell>;
  }

  if (items.length === 0 || resolution.lines.length === 0) {
    return (
      <SelectionShell>
        <span className="technical-cross block size-12" aria-hidden="true" />
        <h2 className="mt-8 font-display text-5xl uppercase sm:text-7xl">{copy.emptyTitle}</h2>
        <p className="mt-5 max-w-xl text-base leading-8 text-steel">{copy.emptyText}</p>
        <Link href={localePath(locale, "/catalog")} className="button-primary mt-8 px-6">{copy.openCatalog}<ArrowRight size={16} aria-hidden="true" /></Link>
      </SelectionShell>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-10 lg:py-14">
      <div className="grid gap-5">
        {resolution.lines.map((line, index) => {
          const product = line.product;
          const categoryName = locale === localeCode.ru ? product.categoryNameRu : product.categoryNameUzLatn;
          return (
            <article key={product.id} className="grid overflow-hidden border border-line bg-paper md:grid-cols-[260px_minmax(0,1fr)]">
              <Link href={localePath(locale, `/catalog/${product.slug}`)} className="border-b border-line md:border-b-0 md:border-r">
                <ProductStage brand={product.brand} model={product.model} categoryId={product.categoryId} categoryName={categoryName} compact />
              </Link>
              <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4 font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] text-steel"><span>0{index + 1} / {categoryName}</span><span className="text-orange">ZETA</span></div>
                  <h2 className="mt-5 font-display text-4xl font-semibold uppercase leading-[0.9] sm:text-5xl"><span className="block text-[0.65em] text-steel">{product.brand}</span><span className="mt-1 block break-words">{product.model}</span></h2>
                  <p className="mt-5 border-l-2 border-orange pl-3 text-xs font-semibold leading-5 text-steel">{locale === localeCode.ru ? "Цена и наличие уточняются" : "Narx va mavjudlik aniqlanmoqda"}</p>
                </div>
                <div className="mt-7 flex flex-wrap items-end justify-between gap-5 border-t border-line pt-5">
                  <div>
                    <span className="block font-mono text-[0.58rem] font-bold uppercase tracking-[0.12em] text-steel">{copy.quantity}</span>
                    <div className="mt-2 inline-flex min-h-12 items-center border border-ink">
                      <button type="button" onClick={() => setQuantity(product.id, line.quantity - 1)} className="grid size-12 place-items-center hover:bg-ink hover:text-cream" aria-label={copy.decreaseQuantity}><Minus size={15} aria-hidden="true" /></button>
                      <span className="grid min-w-12 place-items-center border-x border-ink font-mono text-sm font-bold">{line.quantity}</span>
                      <button type="button" onClick={() => setQuantity(product.id, line.quantity + 1)} className="grid size-12 place-items-center hover:bg-ink hover:text-cream" aria-label={copy.increaseQuantity}><Plus size={15} aria-hidden="true" /></button>
                    </div>
                  </div>
                  <button type="button" onClick={() => removeItem(product.id)} className="inline-flex min-h-12 items-center gap-2 px-3 text-xs font-bold uppercase tracking-[0.08em] text-steel hover:text-orange"><Trash2 size={16} aria-hidden="true" />{copy.remove}</button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <aside className="h-fit border border-ink bg-ink p-6 text-cream lg:sticky lg:top-32 sm:p-8">
        <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange-bright">ZETA / REQUEST</span>
        <h2 className="mt-5 font-display text-4xl uppercase leading-[0.9]">{copy.summaryTitle}</h2>
        <p className="mt-6 text-sm leading-7 text-cream/65">{copy.summaryText}</p>
        <div className="mt-7 border-y border-white/20 py-5 font-mono text-[0.62rem] font-bold uppercase tracking-[0.12em]"><span className="text-cream/55">{locale === localeCode.ru ? "Позиций" : "Pozitsiyalar"}</span><strong className="float-right text-orange-bright">{resolution.lines.length}</strong></div>
        <Link href={localePath(locale, "/checkout")} className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-orange px-5 text-xs font-extrabold uppercase tracking-[0.09em] text-white hover:bg-orange-dark">{copy.continue}<ArrowRight size={16} aria-hidden="true" /></Link>
        <button type="button" onClick={clearCart} className="mt-3 min-h-12 w-full text-xs font-bold uppercase tracking-[0.08em] text-cream/55 hover:text-white">{copy.clear}</button>
      </aside>
    </div>
  );
}

function SelectionShell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto min-h-[420px] max-w-[1600px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"><div className="border border-line bg-paper p-7 sm:p-12">{children}</div></div>;
}

function isLineResolution(value: unknown): value is StorefrontLineResolutionDto {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return Array.isArray(candidate.lines) && Array.isArray(candidate.missingIds) && Array.isArray(candidate.invalidQuantityIds);
}
