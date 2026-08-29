import { ArrowUpRight, LayoutGrid, Menu } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { CartLink } from "@/components/cart-link";

const navigation = [
  { href: "/catalog", label: "Каталог" },
  { href: "/#business", label: "Для бизнеса" },
  { href: "/#delivery", label: "Доставка" },
  { href: "/#service", label: "Сервис" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-[70] border-b border-line bg-cream/95 shadow-[0_1px_0_rgba(30,35,38,0.04)] backdrop-blur-xl">
      <div className="border-b border-line/80 bg-ink text-cream">
        <div className="mx-auto flex h-8 max-w-[1600px] items-center justify-center px-4 font-mono text-[0.66rem] uppercase tracking-[0.1em] sm:justify-between sm:px-6 lg:px-10">
          <span className="hidden sm:block">Склад · Ташкент</span>
          <span className="text-cream/80">Доставка по всему Узбекистану</span>
          <span className="hidden text-orange-bright sm:block">Онлайн-каталог · 24/7</span>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:px-10">
        <BrandMark />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link text-xs font-bold uppercase tracking-[0.08em] text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/catalog"
            aria-label="Открыть каталог"
            className="grid size-10 place-items-center border border-line transition-colors hover:border-ink hover:bg-white"
          >
            <LayoutGrid size={18} strokeWidth={1.8} />
          </Link>
          <CartLink />
          <span className="px-2 font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-steel">
            RU&nbsp; / &nbsp;UZ
          </span>
          <Link href="/catalog" className="button-primary h-10 px-5 text-[0.7rem]">
            Каталог
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <CartLink />
          <details className="group relative">
            <summary className="grid size-11 cursor-pointer list-none place-items-center border border-line bg-paper [&::-webkit-details-marker]:hidden">
              <Menu size={20} />
              <span className="sr-only">Открыть меню</span>
            </summary>
            <div className="absolute right-0 top-[3.25rem] w-[min(90vw,340px)] border border-line bg-cream p-5 shadow-[0_22px_70px_rgba(30,35,38,0.18)]">
              <nav className="flex flex-col" aria-label="Мобильная навигация">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-b border-line py-4 font-display text-xl uppercase"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link href="/catalog" className="button-primary mt-5 w-full">
                Открыть каталог
                <ArrowUpRight size={16} />
              </Link>
              <CartLink mobile />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
