"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Info, MapPin, PackageOpen, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { ProductMedia } from "@/components/product-media";
import { formatPrice, getProductById, type Product } from "@/lib/products";

const regions = [
  "Ташкент",
  "Ташкентская область",
  "Андижанская область",
  "Бухарская область",
  "Джизакская область",
  "Кашкадарьинская область",
  "Навоийская область",
  "Наманганская область",
  "Самаркандская область",
  "Сурхандарьинская область",
  "Сырдарьинская область",
  "Ферганская область",
  "Хорезмская область",
  "Республика Каракалпакстан",
] as const;

interface CheckoutLine {
  product: Product;
  quantity: number;
}

function createDemoOrderId(): string {
  const randomValue = new Uint32Array(1);
  window.crypto.getRandomValues(randomValue);
  const randomCode = String((randomValue[0] ?? 0) % 10_000).padStart(4, "0");
  return `ZT-${Date.now().toString().slice(-6)}-${randomCode}`;
}

const fieldClassName =
  "mt-2 min-h-12 w-full border border-line bg-cream px-3 text-sm outline-none transition-colors placeholder:text-steel/65 focus:border-orange";
const fieldLabelClassName =
  "font-mono text-[0.7rem] font-bold uppercase tracking-[0.08em] text-steel";

export function CheckoutForm() {
  const router = useRouter();
  const { items, isReady, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const checkoutLines = items.flatMap<CheckoutLine>((item) => {
    const product = getProductById(item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const total = checkoutLines.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting || checkoutLines.length === 0) {
      return;
    }

    setIsSubmitting(true);
    const orderId = createDemoOrderId();
    clearCart();
    router.push(`/order/success?id=${encodeURIComponent(orderId)}`);
  }

  if (!isReady) {
    return <div className="min-h-[520px] animate-pulse border border-line bg-paper" aria-label="Загрузка оформления заказа" />;
  }

  if (checkoutLines.length === 0) {
    return (
      <div className="grid min-h-[420px] place-items-center border border-line bg-paper p-7 text-center">
        <div>
          <PackageOpen className="mx-auto text-orange" size={46} strokeWidth={1.3} aria-hidden="true" />
          <h2 className="mt-5 font-display text-4xl uppercase">Сначала выберите товар</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-steel">
            Для оформления доставки в корзине должна быть хотя бы одна модель.
          </p>
          <Link href="/catalog" className="button-primary mt-6 px-7">
            Открыть каталог <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 pb-24 lg:grid-cols-[1fr_390px] lg:items-start lg:pb-0">
      <div className="space-y-5">
        <div className="flex gap-3 border border-orange/50 bg-orange/5 p-4 text-sm leading-6">
          <Info size={19} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
          <p>
            <strong>Демонстрационный режим.</strong>
            <span className="hidden sm:inline"> Форма показывает весь путь заказа, но данные ещё не передаются в CRM и колл-центр.</span>
          </p>
        </div>

        <details className="group border border-line bg-paper lg:hidden">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block font-mono text-[0.68rem] font-bold uppercase tracking-[0.09em] text-steel">Ваш заказ</span>
              <strong className="mt-1 block font-display text-xl uppercase text-orange">{formatPrice(total)}</strong>
            </span>
            <span className="font-mono text-xl text-orange transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <ul className="divide-y divide-line border-t border-line">
            {checkoutLines.map(({ product, quantity }) => (
              <li key={product.id} className="grid grid-cols-[64px_1fr] items-center gap-3 p-3">
                <div className="overflow-hidden border border-line">
                  <ProductMedia product={product} variant="thumbnail" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base uppercase leading-tight">{product.model}</h3>
                  <p className="mt-1 text-xs text-steel">{quantity} × {formatPrice(product.price)}</p>
                </div>
              </li>
            ))}
          </ul>
        </details>

        <section className="border border-line bg-paper" aria-labelledby="contact-heading">
          <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7">
            <span className="grid size-8 place-items-center bg-ink font-mono text-xs font-bold text-cream">01</span>
            <h2 id="contact-heading" className="font-display text-2xl uppercase">Контактные данные</h2>
          </div>
          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <div>
              <label htmlFor="customer-name" className={fieldLabelClassName}>Имя и фамилия *</label>
              <input id="customer-name" name="name" type="text" required autoComplete="name" maxLength={80} placeholder="Как к вам обращаться" className={fieldClassName} />
            </div>
            <div>
              <label htmlFor="customer-phone" className={fieldLabelClassName}>Телефон *</label>
              <input id="customer-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" minLength={7} maxLength={20} placeholder="+998 90 123 45 67" className={fieldClassName} />
            </div>
          </div>
        </section>

        <section className="border border-line bg-paper" aria-labelledby="delivery-heading">
          <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7">
            <span className="grid size-8 place-items-center bg-orange font-mono text-xs font-bold text-white">02</span>
            <h2 id="delivery-heading" className="font-display text-2xl uppercase">Адрес доставки</h2>
          </div>
          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <div>
              <label htmlFor="region" className={fieldLabelClassName}>Регион *</label>
              <select id="region" name="region" required defaultValue="" className={fieldClassName}>
                <option value="" disabled>Выберите регион</option>
                {regions.map((region) => <option key={region} value={region}>{region}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="city" className={fieldLabelClassName}>Город или район *</label>
              <input id="city" name="city" type="text" required autoComplete="address-level2" maxLength={80} placeholder="Например, Самарканд" className={fieldClassName} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className={fieldLabelClassName}>Адрес *</label>
              <input id="address" name="address" type="text" required autoComplete="street-address" maxLength={140} placeholder="Улица, дом, ориентир" className={fieldClassName} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="delivery-note" className={fieldLabelClassName}>Комментарий</label>
              <textarea id="delivery-note" name="note" rows={4} maxLength={400} placeholder="Этаж, время связи или пожелания к монтажу" className={`${fieldClassName} resize-y py-3`} />
            </div>
          </div>
        </section>

        <section className="border border-line bg-paper" aria-labelledby="payment-heading">
          <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7">
            <span className="grid size-8 place-items-center bg-ink font-mono text-xs font-bold text-cream">03</span>
            <h2 id="payment-heading" className="font-display text-2xl uppercase">Подтверждение</h2>
          </div>
          <div className="p-5 sm:p-7">
            <label className="flex cursor-pointer gap-4 border border-ink bg-cream p-4">
              <input type="radio" name="payment" value="manager-confirmation" defaultChecked className="mt-1 accent-orange" />
              <span>
                <strong className="block text-sm uppercase">После звонка менеджера</strong>
                <span className="mt-1 block text-xs leading-5 text-steel">Менеджер проверит остаток, доставку и согласует способ оплаты.</span>
              </span>
            </label>
          </div>
        </section>
      </div>

      <aside className="hidden border border-line bg-paper lg:sticky lg:top-28 lg:block" aria-label="Состав заказа">
        <div className="border-b border-line p-5 sm:p-6">
          <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.13em] text-orange">Ваш заказ</span>
          <h2 className="mt-2 font-display text-3xl uppercase">К доставке</h2>
        </div>
        <ul className="divide-y divide-line">
          {checkoutLines.map(({ product, quantity }) => (
            <li key={product.id} className="grid grid-cols-[76px_1fr] gap-3 p-4 sm:p-5">
              <div className="overflow-hidden border border-line">
                <ProductMedia product={product} variant="thumbnail" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg uppercase leading-tight">{product.model}</h3>
                <p className="mt-1 text-[0.65rem] text-steel">Количество: {quantity}</p>
                <p className="mt-2 text-sm font-bold">{formatPrice(product.price * quantity)}</p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="grid gap-3 border-t border-line p-5 text-sm sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-steel">Товары</dt>
            <dd className="font-bold">{formatPrice(total)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-steel">Доставка</dt>
            <dd className="text-xs font-semibold">Рассчитает менеджер</dd>
          </div>
        </dl>
        <div className="border-y border-line bg-cream p-5 sm:p-6">
          <dl className="flex items-end justify-between gap-4">
            <dt className="font-display text-xl uppercase">Итого</dt>
            <dd className="text-right font-display text-2xl font-semibold uppercase text-orange">{formatPrice(total)}</dd>
          </dl>
        </div>
        <div className="p-5 sm:p-6">
          <button type="submit" disabled={isSubmitting} className="button-primary min-h-14 w-full px-5 text-sm disabled:cursor-wait disabled:opacity-65">
            {isSubmitting ? "Формируем…" : "Сформировать демо-заказ"}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <div className="mt-5 grid gap-3 text-[0.65rem] leading-5 text-steel">
            <p className="flex gap-2"><Truck size={15} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" /> Доставка по всей территории Узбекистана.</p>
            <p className="flex gap-2"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" /> В демо-режиме контактные данные никуда не отправляются.</p>
            <p className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" /> Отгрузка планируется со склада в Ташкенте.</p>
          </div>
          <Link href="/cart" className="mt-5 inline-flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.1em] hover:text-orange">
            <ArrowLeft size={14} aria-hidden="true" /> Вернуться в корзину
          </Link>
        </div>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink/15 bg-paper/95 px-3 pt-3 shadow-[0_-16px_45px_rgba(30,35,38,0.14)] backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-[1fr_auto] items-center gap-3">
          <div>
            <span className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.08em] text-steel">Итого</span>
            <strong className="mt-1 block whitespace-nowrap font-display text-base uppercase text-orange min-[380px]:text-lg">{formatPrice(total)}</strong>
          </div>
          <button type="submit" disabled={isSubmitting} className="button-primary min-h-12 whitespace-nowrap px-4 disabled:cursor-wait disabled:opacity-65">
            {isSubmitting ? "Формируем…" : "Подтвердить"}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
