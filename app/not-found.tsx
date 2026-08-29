import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export default function NotFound() {
  return (
    <div className="site-grid grid min-h-[70vh] place-items-center bg-cream px-4 py-16">
      <div className="w-full max-w-2xl border border-line bg-paper p-8 sm:p-12">
        <BrandMark />
        <p className="mt-16 font-mono text-xs font-semibold tracking-[0.16em] text-orange">404 · ROUTE NOT FOUND</p>
        <h1 className="mt-5 font-display text-6xl uppercase leading-none sm:text-8xl">Страница ещё не собрана</h1>
        <p className="mt-6 max-w-lg text-sm leading-7 text-steel">Мы постепенно разворачиваем каталог и сервисы ZETA.UZ. Вернитесь на главную страницу.</p>
        <Link href="/" className="button-primary mt-8 px-6">
          <ArrowLeft size={16} />
          На главную
        </Link>
      </div>
    </div>
  );
}
