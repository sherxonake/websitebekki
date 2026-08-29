import { ArrowUpRight, LayoutGrid, Menu } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { CartLink } from "@/components/cart-link";
import { LanguageSwitcher } from "@/components/language-switcher";
import type {
  CommonDictionary,
  HeaderDictionary,
} from "@/i18n/dictionary-types";
import { localePath, type Locale } from "@/i18n/config";

interface SiteHeaderProps {
  locale: Locale;
  dictionary: HeaderDictionary;
  common: CommonDictionary;
}

interface HeaderNavigationItem {
  href: string;
  label: string;
}

export function SiteHeader({ locale, dictionary, common }: SiteHeaderProps) {
  const navigation: readonly HeaderNavigationItem[] = [
    { href: localePath(locale, "/catalog"), label: dictionary.navigation.catalog },
    { href: localePath(locale, "/#business"), label: dictionary.navigation.business },
    { href: localePath(locale, "/#delivery"), label: dictionary.navigation.delivery },
    { href: localePath(locale, "/#service"), label: dictionary.navigation.service },
  ];
  const catalogHref = localePath(locale, "/catalog");

  return (
    <header className="sticky top-0 z-[70] border-b border-line bg-cream/95 shadow-[0_1px_0_rgba(30,35,38,0.04)] backdrop-blur-xl">
      <div className="border-b border-line/80 bg-ink text-cream">
        <div className="mx-auto flex h-8 max-w-[1600px] items-center justify-center px-4 font-mono text-[0.66rem] uppercase tracking-[0.1em] sm:justify-between sm:px-6 lg:px-10">
          <span className="hidden sm:block">{dictionary.warehouse}</span>
          <span className="text-cream/80">{dictionary.nationwideDelivery}</span>
          <span className="hidden text-orange-bright sm:block">{dictionary.onlineCatalog}</span>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:px-10">
        <BrandMark locale={locale} homeLabel={common.homeAriaLabel} />

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={dictionary.primaryNavigationLabel}
        >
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
            href={catalogHref}
            aria-label={dictionary.openCatalogLabel}
            className="grid size-10 place-items-center border border-line transition-colors hover:border-ink hover:bg-white"
          >
            <LayoutGrid size={18} strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <CartLink locale={locale} label={common.cart} />
          <LanguageSwitcher
            locale={locale}
            label={dictionary.languageSwitcherLabel}
            switchToRussianLabel={dictionary.switchToRussian}
            switchToUzbekLabel={dictionary.switchToUzbek}
          />
          <Link href={catalogHref} className="button-primary h-10 px-5 text-[0.7rem]">
            {dictionary.catalogCta}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <CartLink locale={locale} label={common.cart} />
          <details className="group relative">
            <summary className="grid size-11 cursor-pointer list-none place-items-center border border-line bg-paper [&::-webkit-details-marker]:hidden">
              <Menu size={20} aria-hidden="true" />
              <span className="sr-only">{dictionary.openMenuLabel}</span>
            </summary>
            <div className="absolute right-0 top-[3.25rem] w-[min(90vw,340px)] border border-line bg-cream p-5 shadow-[0_22px_70px_rgba(30,35,38,0.18)]">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.1em] text-steel">
                  {dictionary.languageSwitcherLabel}
                </span>
                <LanguageSwitcher
                  locale={locale}
                  label={dictionary.languageSwitcherLabel}
                  switchToRussianLabel={dictionary.switchToRussian}
                  switchToUzbekLabel={dictionary.switchToUzbek}
                />
              </div>
              <nav className="flex flex-col" aria-label={dictionary.mobileNavigationLabel}>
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
              <Link href={catalogHref} className="button-primary mt-5 w-full">
                {dictionary.openCatalogLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <CartLink locale={locale} label={common.cart} mobile />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
