"use client";

import { ArrowLeft, ArrowRight, Minus, PackageOpen, Plus, Trash2, Truck } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { ProductMedia } from "@/components/product-media";
import { localePath, type Locale } from "@/i18n/config";
import { formatPrice, getProductById, type Product } from "@/lib/products";

interface CartPageClientProps {
  locale: Locale;
}

interface ResolvedCartLine {
  product: Product;
  quantity: number;
}

interface CartPageClientCopy {
  loadingCart: string;
  emptyTitle: string;
  emptyText: string;
  goToCatalog: string;
  productsCount: (count: number) => string;
  clearCart: string;
  decreaseQuantity: (model: string) => string;
  quantity: (quantity: number) => string;
  increaseQuantity: (model: string) => string;
  removeFromCart: (model: string) => string;
  summaryAria: string;
  calculation: string;
  yourOrder: string;
  products: string;
  delivery: string;
  deliveryAfterAddress: string;
  total: string;
  checkoutDelivery: string;
  deliveryNote: string;
  continueShopping: string;
  checkout: string;
}

const cartPageClientCopy = {
  ru: {
    loadingCart: "Загрузка корзины",
    emptyTitle: "Корзина пуста",
    emptyText:
      "Добавьте тренажёр из каталога — здесь появятся количество, стоимость и переход к доставке.",
    goToCatalog: "Перейти в каталог",
    productsCount: (count: number) => `Товаров: ${count}`,
    clearCart: "Очистить корзину",
    decreaseQuantity: (model: string) => `Уменьшить количество ${model}`,
    quantity: (quantity: number) => `Количество: ${quantity}`,
    increaseQuantity: (model: string) => `Увеличить количество ${model}`,
    removeFromCart: (model: string) => `Удалить ${model} из корзины`,
    summaryAria: "Итого по корзине",
    calculation: "Расчёт",
    yourOrder: "Ваш заказ",
    products: "Товары",
    delivery: "Доставка",
    deliveryAfterAddress: "После уточнения адреса",
    total: "Итого",
    checkoutDelivery: "Оформить доставку",
    deliveryNote:
      "Доставляем по всему Узбекистану. Финальную стоимость подтвердит менеджер.",
    continueShopping: "Продолжить покупки",
    checkout: "Оформить",
  },
  uz: {
    loadingCart: "Savat yuklanmoqda",
    emptyTitle: "Savat boʻsh",
    emptyText:
      "Katalogdan trenajyor qoʻshing — bu yerda uning soni, narxi va yetkazib berishni rasmiylashtirish tugmasi paydo boʻladi.",
    goToCatalog: "Katalogga oʻtish",
    productsCount: (count: number) => `Mahsulotlar: ${count} ta`,
    clearCart: "Savatni tozalash",
    decreaseQuantity: (model: string) => `${model} sonini kamaytirish`,
    quantity: (quantity: number) => `Soni: ${quantity}`,
    increaseQuantity: (model: string) => `${model} sonini oshirish`,
    removeFromCart: (model: string) => `${model}ni savatdan olib tashlash`,
    summaryAria: "Savat boʻyicha jami",
    calculation: "Hisob-kitob",
    yourOrder: "Buyurtmangiz",
    products: "Mahsulotlar",
    delivery: "Yetkazib berish",
    deliveryAfterAddress: "Manzil aniqlangach",
    total: "Jami",
    checkoutDelivery: "Yetkazib berishni rasmiylashtirish",
    deliveryNote:
      "Butun Oʻzbekiston boʻylab yetkazib beramiz. Yakuniy narxni menejer tasdiqlaydi.",
    continueShopping: "Xaridni davom ettirish",
    checkout: "Rasmiylashtirish",
  },
} as const satisfies Record<Locale, CartPageClientCopy>;

export function CartPageClient({ locale }: CartPageClientProps) {
  const copy = cartPageClientCopy[locale];
  const { items, isReady, setQuantity, removeItem, clearCart } = useCart();
  const resolvedItems = items.flatMap<ResolvedCartLine>((item) => {
    const product = getProductById(item.productId, locale);
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const total = resolvedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  if (!isReady) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_380px]" aria-label={copy.loadingCart}>
        <div className="min-h-80 animate-pulse border border-line bg-paper" />
        <div className="min-h-64 animate-pulse border border-line bg-paper" />
      </div>
    );
  }

  if (resolvedItems.length === 0) {
    return (
      <div className="grid min-h-[440px] place-items-center border border-line bg-paper p-7 text-center sm:p-10">
        <div>
          <PackageOpen className="mx-auto text-orange" size={48} strokeWidth={1.25} aria-hidden="true" />
          <h2 className="mt-6 font-display text-[clamp(2.7rem,7vw,5rem)] uppercase leading-none">{copy.emptyTitle}</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-steel">
            {copy.emptyText}
          </p>
          <Link href={localePath(locale, "/catalog")} className="button-primary mt-7 px-7">
            {copy.goToCatalog} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 lg:pb-0">
      <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="border border-line bg-paper">
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
          <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.13em] text-steel">
            {copy.productsCount(resolvedItems.reduce((sum, item) => sum + item.quantity, 0))}
          </span>
          <button
            type="button"
            onClick={clearCart}
            className="text-[0.6rem] font-bold uppercase tracking-[0.1em] text-steel underline underline-offset-4 hover:text-orange"
          >
            {copy.clearCart}
          </button>
        </div>

        <ul className="divide-y divide-line">
          {resolvedItems.map(({ product, quantity }) => (
            <li key={product.id} className="grid grid-cols-[104px_1fr] gap-4 p-4 sm:grid-cols-[150px_1fr] sm:gap-5 sm:p-6 xl:grid-cols-[170px_1fr_auto] xl:items-center">
              <Link href={localePath(locale, `/catalog/${product.slug}`)} className="self-start overflow-hidden border border-line">
                <ProductMedia product={product} variant="thumbnail" locale={locale} />
              </Link>

              <div className="min-w-0">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel">{product.sku}</span>
                <Link href={localePath(locale, `/catalog/${product.slug}`)} className="mt-2 block hover:text-orange">
                  <h2 className="font-display text-xl uppercase leading-[0.95] sm:text-2xl">
                    {product.name} <span className="block text-orange">{product.model}</span>
                  </h2>
                </Link>
                <p className="mt-3 font-display text-lg font-semibold uppercase sm:text-xl">{formatPrice(product.price, locale)}</p>
                <p className="mt-2 hidden items-center gap-2 text-[0.72rem] text-steel min-[390px]:flex">
                  <span className="size-2 rounded-full bg-green-600" aria-hidden="true" />
                  {product.stockLabel}
                </p>
              </div>

              <div className="col-span-2 flex items-center justify-between gap-5 border-t border-line pt-4 xl:col-span-1 xl:block xl:border-t-0 xl:pt-0">
                <div className="inline-flex h-11 items-center border border-line bg-cream">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    aria-label={copy.decreaseQuantity(product.model)}
                    className="grid size-11 place-items-center transition-colors hover:bg-white hover:text-orange"
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <span className="grid h-full min-w-11 place-items-center border-x border-line font-mono text-xs font-bold" aria-label={copy.quantity(quantity)}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    aria-label={copy.increaseQuantity(product.model)}
                    className="grid size-11 place-items-center transition-colors hover:bg-white hover:text-orange"
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  aria-label={copy.removeFromCart(product.model)}
                  className="grid size-11 place-items-center text-steel transition-colors hover:bg-orange hover:text-white xl:mx-auto xl:mt-3"
                >
                  <Trash2 size={17} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

        <aside className="hidden border border-line bg-paper lg:sticky lg:top-28 lg:block" aria-label={copy.summaryAria}>
        <div className="border-b border-line p-5 sm:p-6">
          <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.13em] text-orange">{copy.calculation}</span>
          <h2 className="mt-2 font-display text-3xl uppercase">{copy.yourOrder}</h2>
        </div>
        <dl className="grid gap-4 p-5 text-sm sm:p-6">
          <div className="flex items-center justify-between gap-5">
            <dt className="text-steel">{copy.products}</dt>
            <dd className="font-bold">{formatPrice(total, locale)}</dd>
          </div>
          <div className="flex items-center justify-between gap-5">
            <dt className="text-steel">{copy.delivery}</dt>
            <dd className="text-right text-xs font-semibold">{copy.deliveryAfterAddress}</dd>
          </div>
        </dl>
        <div className="border-y border-line bg-cream p-5 sm:p-6">
          <div className="flex items-end justify-between gap-4">
            <span className="font-display text-xl uppercase">{copy.total}</span>
            <strong className="text-right font-display text-2xl uppercase text-orange">{formatPrice(total, locale)}</strong>
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <Link href={localePath(locale, "/checkout")} className="button-primary min-h-14 w-full px-5 text-sm">
            {copy.checkoutDelivery} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <p className="mt-4 flex gap-2 text-[0.66rem] leading-5 text-steel">
            <Truck size={15} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
            {copy.deliveryNote}
          </p>
          <Link href={localePath(locale, "/catalog")} className="mt-5 inline-flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.1em] hover:text-orange">
            <ArrowLeft size={14} aria-hidden="true" /> {copy.continueShopping}
          </Link>
        </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink/15 bg-paper/95 px-3 pt-3 shadow-[0_-16px_45px_rgba(30,35,38,0.14)] backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-[1fr_auto] items-center gap-3">
          <div>
            <span className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.08em] text-steel">{copy.total}</span>
            <strong className="mt-1 block whitespace-nowrap font-display text-base uppercase text-orange min-[380px]:text-lg">{formatPrice(total, locale)}</strong>
          </div>
          <Link href={localePath(locale, "/checkout")} className="button-primary min-h-12 whitespace-nowrap px-4">
            {copy.checkout} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
