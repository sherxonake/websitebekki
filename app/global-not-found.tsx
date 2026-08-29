import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Manrope, Oswald } from "next/font/google";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-manrope",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["cyrillic", "latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Страница не найдена · ZETA.UZ",
  description: "Запрошенная страница ZETA.UZ не найдена.",
};

export default function GlobalNotFound() {
  return (
    <html lang="ru" className={`${manrope.variable} ${oswald.variable}`}>
      <body>
        <main className="site-grid grid min-h-screen place-items-center bg-cream px-4 py-16">
          <div className="w-full max-w-2xl border border-line bg-paper p-8 sm:p-12">
            <BrandMark />
            <p className="mt-16 font-mono text-xs font-semibold tracking-[0.16em] text-orange">404 · ROUTE NOT FOUND</p>
            <h1 className="mt-5 font-display text-6xl uppercase leading-none sm:text-8xl">Страница не найдена</h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-steel">Такого адреса нет. Вернитесь на главную страницу ZETA.UZ или откройте каталог.</p>
            <Link href="/" className="button-primary mt-8 px-6">
              <ArrowLeft size={16} />
              На главную
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
