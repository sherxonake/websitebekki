import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-ink text-cream">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] lg:px-10 lg:py-16">
        <div>
          <BrandMark inverse />
          <p className="mt-5 max-w-sm text-sm leading-6 text-cream/60">
            Фитнес-оборудование для дома, бизнеса и профессиональных залов с доставкой по всему Узбекистану.
          </p>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cream/55">Навигация</p>
          <div className="mt-4 grid gap-3 text-sm">
            <Link className="w-fit hover:text-orange-bright" href="/catalog">Каталог</Link>
            <Link className="w-fit hover:text-orange-bright" href="/#business">Для бизнеса</Link>
            <Link className="w-fit hover:text-orange-bright" href="/#delivery">Доставка</Link>
            <Link className="w-fit hover:text-orange-bright" href="/#service">Сервис</Link>
          </div>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cream/55">Следующий шаг</p>
          <Link href="/catalog" className="mt-4 flex items-center justify-between border-b border-cream/30 pb-3 font-display text-xl uppercase hover:border-orange-bright hover:text-orange-bright">
            Подобрать оборудование
            <ArrowUpRight size={18} />
          </Link>
          <p className="mt-5 font-mono text-[0.62rem] uppercase leading-5 tracking-[0.12em] text-cream/55">
            41.2995° N · 69.2401° E<br />Ташкент · Узбекистан
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-4 font-mono text-[0.58rem] uppercase tracking-[0.13em] text-cream/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <span>© {new Date().getFullYear()} ZETA.UZ</span>
          <span>Ташкент · Работаем по всей стране</span>
        </div>
      </div>
    </footer>
  );
}
