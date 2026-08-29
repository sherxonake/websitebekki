"use client";

import { ArrowLeft, ArrowRight, Minus, PackageOpen, Plus, Trash2, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatPrice, getProductById, type Product } from "@/lib/products";

interface ResolvedCartLine {
  product: Product;
  quantity: number;
}

export function CartPageClient() {
  const { items, isReady, setQuantity, removeItem, clearCart } = useCart();
  const resolvedItems = items.flatMap<ResolvedCartLine>((item) => {
    const product = getProductById(item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const total = resolvedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  if (!isReady) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_380px]" aria-label="Загрузка корзины">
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
          <h2 className="mt-6 font-display text-[clamp(2.7rem,7vw,5rem)] uppercase leading-none">Корзина пуста</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-steel">
            Добавьте тренажёр из каталога — здесь появятся количество, стоимость и переход к доставке.
          </p>
          <Link href="/catalog" className="button-primary mt-7 px-7">
            Перейти в каталог <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="border border-line bg-paper">
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
          <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.13em] text-steel">
            Товаров: {resolvedItems.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
          <button
            type="button"
            onClick={clearCart}
            className="text-[0.6rem] font-bold uppercase tracking-[0.1em] text-steel underline underline-offset-4 hover:text-orange"
          >
            Очистить корзину
          </button>
        </div>

        <ul className="divide-y divide-line">
          {resolvedItems.map(({ product, quantity }) => (
            <li key={product.id} className="grid gap-5 p-4 sm:grid-cols-[150px_1fr] sm:p-6 xl:grid-cols-[170px_1fr_auto] xl:items-center">
              <Link href={`/catalog/${product.slug}`} className="relative aspect-[4/3] overflow-hidden border border-line bg-[#ebe8df]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="170px"
                  className="object-contain p-3"
                />
              </Link>

              <div className="min-w-0">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel">{product.sku}</span>
                <Link href={`/catalog/${product.slug}`} className="mt-2 block hover:text-orange">
                  <h2 className="font-display text-2xl uppercase leading-none">
                    {product.name} <span className="block text-orange">{product.model}</span>
                  </h2>
                </Link>
                <p className="mt-3 font-display text-xl font-semibold uppercase">{formatPrice(product.price)}</p>
                <p className="mt-2 flex items-center gap-2 text-[0.65rem] text-steel">
                  <span className="size-2 rounded-full bg-green-600" aria-hidden="true" />
                  {product.stockLabel}
                </p>
              </div>

              <div className="flex items-center justify-between gap-5 border-t border-line pt-4 sm:col-span-2 xl:col-span-1 xl:block xl:border-t-0 xl:pt-0">
                <div className="inline-flex h-11 items-center border border-line bg-cream">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    aria-label={`Уменьшить количество ${product.model}`}
                    className="grid size-10 place-items-center transition-colors hover:bg-white hover:text-orange"
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <span className="grid h-full min-w-10 place-items-center border-x border-line font-mono text-xs font-bold" aria-label={`Количество: ${quantity}`}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    aria-label={`Увеличить количество ${product.model}`}
                    className="grid size-10 place-items-center transition-colors hover:bg-white hover:text-orange"
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  aria-label={`Удалить ${product.model} из корзины`}
                  className="grid size-10 place-items-center text-steel transition-colors hover:bg-orange hover:text-white xl:mx-auto xl:mt-3"
                >
                  <Trash2 size={17} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="border border-line bg-paper lg:sticky lg:top-5" aria-label="Итого по корзине">
        <div className="border-b border-line p-5 sm:p-6">
          <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.13em] text-orange">Расчёт</span>
          <h2 className="mt-2 font-display text-3xl uppercase">Ваш заказ</h2>
        </div>
        <dl className="grid gap-4 p-5 text-sm sm:p-6">
          <div className="flex items-center justify-between gap-5">
            <dt className="text-steel">Товары</dt>
            <dd className="font-bold">{formatPrice(total)}</dd>
          </div>
          <div className="flex items-center justify-between gap-5">
            <dt className="text-steel">Доставка</dt>
            <dd className="text-right text-xs font-semibold">После уточнения адреса</dd>
          </div>
        </dl>
        <div className="border-y border-line bg-cream p-5 sm:p-6">
          <div className="flex items-end justify-between gap-4">
            <span className="font-display text-xl uppercase">Итого</span>
            <strong className="text-right font-display text-2xl uppercase text-orange">{formatPrice(total)}</strong>
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <Link href="/checkout" className="button-primary min-h-14 w-full px-5 text-sm">
            Оформить доставку <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <p className="mt-4 flex gap-2 text-[0.66rem] leading-5 text-steel">
            <Truck size={15} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
            Доставляем по всему Узбекистану. Финальную стоимость подтвердит менеджер.
          </p>
          <Link href="/catalog" className="mt-5 inline-flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.1em] hover:text-orange">
            <ArrowLeft size={14} aria-hidden="true" /> Продолжить покупки
          </Link>
        </div>
      </aside>
    </div>
  );
}
