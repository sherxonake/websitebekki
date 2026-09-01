"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertTriangle, ArrowLeft, ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { localeCode, localePath, type Locale } from "@/i18n/config";
import type { DemoFlowCopy } from "@/i18n/page-copy";
import { createDemoLead } from "@/lib/demo-leads/client-store";
import {
  DEMO_LEAD_AUDIENCE,
  DEMO_LEAD_CHANNEL,
  DEMO_LEAD_OWNER_TOKEN,
  DEMO_LEAD_STORAGE,
  DEMO_LEAD_USE_CASE,
  type DemoLeadAudience,
  type DemoLeadRegionCode,
  type DemoLeadUseCase,
} from "@/lib/demo-leads/types";
import type {
  StorefrontLineResolutionDto,
  StorefrontResolvedLineDto,
} from "@/lib/storefront/types";

interface CheckoutFormProps {
  locale: Locale;
  copy: DemoFlowCopy;
}

const fieldClassName = "mt-2 min-h-12 w-full border border-line bg-cream px-3 text-sm outline-none focus:border-orange";
const labelClassName = "font-mono text-[0.62rem] font-bold uppercase tracking-[0.11em] text-steel";

export function CheckoutForm({ locale, copy }: CheckoutFormProps) {
  const { items, isReady, clearCart } = useCart();
  const router = useRouter();
  const [audience, setAudience] = useState<DemoLeadAudience>(
    DEMO_LEAD_AUDIENCE.PRIVATE,
  );
  const [useCase, setUseCase] = useState<DemoLeadUseCase>(
    DEMO_LEAD_USE_CASE.HOME,
  );
  const [regionCode, setRegionCode] = useState<DemoLeadRegionCode | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const idempotencyKeyRef = useRef<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting || items.length === 0) return;
    if (items.length > DEMO_LEAD_STORAGE.MAX_PRODUCT_LINES) {
      setErrorMessage(copy.tooManyLinesError);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      let response: Response;
      let value: unknown;
      try {
        response = await fetch("/api/catalog/resolve", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lines: items }),
        });
        value = await response.json();
      } catch {
        setErrorMessage(copy.resolveError);
        return;
      }

      if (!response.ok || !isExactResolution(value, items)) {
        setErrorMessage(copy.resolveError);
        return;
      }

      const idempotencyKey = idempotencyKeyRef.current ?? createIdempotencyKey();
      idempotencyKeyRef.current = idempotencyKey;
      const result = createDemoLead({
        idempotencyKey,
        channel: DEMO_LEAD_CHANNEL.SITE,
        locale,
        audience,
        useCase,
        ...(regionCode ? { regionCode } : {}),
        ownerToken: DEMO_LEAD_OWNER_TOKEN.OPERATOR,
        productLines: value.lines.map((line) => ({
          productId: line.product.id,
          quantity: line.quantity,
        })),
      });

      clearCart();
      router.push(
        `${localePath(locale, "/order/success")}?request=${encodeURIComponent(result.lead.id)}`,
      );
    } catch {
      setErrorMessage(copy.createError);
    } finally {
      setIsSubmitting(false);
    }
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
        <div id="checkout-local-demo-note" className="flex gap-3 border-b border-orange/35 bg-orange/5 p-5 text-sm leading-6 sm:p-6">
          <Info size={20} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
          <div><strong className="block font-display text-xl uppercase text-orange">{copy.noticeTitle}</strong><p className="mt-2 text-steel">{copy.noticeText}</p></div>
        </div>
        <div className="grid gap-7 p-5 sm:p-7">
          <fieldset>
            <legend className={labelClassName}>{copy.audienceLabel}</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {copy.audienceOptions.map((option) => {
                const isSelected = audience === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex min-h-14 cursor-pointer items-center justify-between border px-4 text-sm font-bold transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-orange ${isSelected ? "border-ink bg-ink text-cream" : "border-line bg-cream text-ink hover:border-orange"}`}
                  >
                    <input
                      type="radio"
                      name="demo-audience"
                      value={option.value}
                      checked={isSelected}
                      onChange={() => setAudience(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                    <span className={`size-3 rounded-full border ${isSelected ? "border-orange-bright bg-orange-bright" : "border-steel"}`} aria-hidden="true" />
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className={labelClassName}>
              {copy.useCaseLabel}
              <select
                name="demo-use-case"
                value={useCase}
                onChange={(event) => setUseCase(event.target.value as DemoLeadUseCase)}
                className={fieldClassName}
              >
                {copy.useCaseOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <label className={labelClassName}>
              {copy.regionLabel}
              <select
                name="demo-region-code"
                value={regionCode}
                onChange={(event) => setRegionCode(event.target.value as DemoLeadRegionCode | "")}
                className={fieldClassName}
              >
                <option value="">{copy.regionPlaceholder}</option>
                {copy.regionOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>

          {errorMessage ? (
            <div className="flex gap-3 border border-orange/40 bg-orange/5 p-4 text-sm leading-6" role="alert">
              <AlertTriangle size={19} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
              <div>
                <strong className="block font-display text-lg uppercase text-orange">{copy.errorTitle}</strong>
                <p className="mt-1 text-steel">{errorMessage}</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <aside className="border border-ink bg-ink p-6 text-cream lg:sticky lg:top-32 sm:p-8">
        <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-orange-bright">DEMO / LOCAL BROWSER</span>
        <strong className="mt-5 block font-display text-6xl font-semibold uppercase">{items.length}</strong>
        <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.12em] text-cream/55">{locale === localeCode.ru ? "позиций в подборе" : "tanlovdagi pozitsiya"}</span>
        <p className="mt-7 border-l-2 border-orange-bright pl-4 text-sm leading-7 text-cream/65">{copy.noticeText}</p>
        <button type="submit" disabled={isSubmitting} aria-describedby="checkout-local-demo-note" className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-orange px-5 text-xs font-extrabold uppercase tracking-[0.09em] text-white hover:bg-orange-dark disabled:cursor-wait disabled:opacity-60">{copy.submit}<ArrowRight size={16} aria-hidden="true" /></button>
        <Link href={localePath(locale, "/cart")} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/60 hover:text-white"><ArrowLeft size={14} aria-hidden="true" />{copy.back}</Link>
      </aside>
    </form>
  );
}

function createIdempotencyKey(): string {
  const randomId = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
  return `site-demo:${randomId}`;
}

function isExactResolution(
  value: unknown,
  requestedLines: readonly { id: string; quantity: number }[],
): value is StorefrontLineResolutionDto {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  if (
    !Array.isArray(candidate.lines) ||
    !Array.isArray(candidate.missingIds) ||
    !Array.isArray(candidate.invalidQuantityIds) ||
    candidate.missingIds.length > 0 ||
    candidate.invalidQuantityIds.length > 0 ||
    candidate.lines.length !== requestedLines.length
  ) {
    return false;
  }

  const expectedQuantities = new Map(
    requestedLines.map((line) => [line.id, line.quantity]),
  );
  const resolvedIds = new Set<string>();

  return candidate.lines.every((line) => {
    if (!isResolvedLine(line)) return false;
    const productId = line.product.id;
    if (resolvedIds.has(productId)) return false;
    resolvedIds.add(productId);
    return expectedQuantities.get(productId) === line.quantity;
  });
}

function isResolvedLine(value: unknown): value is StorefrontResolvedLineDto {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  if (!Number.isInteger(line.quantity)) return false;
  if (!line.product || typeof line.product !== "object") return false;
  const product = line.product as Record<string, unknown>;
  return typeof product.id === "string" && product.id.length > 0;
}
