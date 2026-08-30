import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { CartLink } from "@/components/cart-link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileMenu } from "@/components/mobile-menu";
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
    { href: localePath(locale, "/catalog?department=dept-appliances"), label: dictionary.navigation.appliances },
    { href: localePath(locale, "/catalog?department=dept-cleaning-care"), label: dictionary.navigation.cleaning },
    { href: localePath(locale, "/#business"), label: dictionary.navigation.business },
    { href: localePath(locale, "/catalog?department=dept-sport-fitness"), label: dictionary.navigation.sport },
  ];
  const catalogHref = localePath(locale, "/catalog");

  return (
    <header className="sticky top-0 z-[70] border-b border-line bg-cream/95 shadow-[0_1px_0_rgba(30,35,38,0.04)] backdrop-blur-xl">
      <div className="border-b border-line/80 bg-ink text-cream">
        <div className="mx-auto flex h-8 max-w-[1600px] items-center justify-center px-4 font-mono text-[0.66rem] uppercase tracking-[0.1em] sm:justify-between sm:px-6 lg:px-10">
          <span className="hidden sm:block">{dictionary.warehouse}</span>
          <span className="text-cream/80">{dictionary.nationwideSupply}</span>
          <span className="hidden text-orange-bright sm:block">{dictionary.stagingCatalog}</span>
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
          <CartLink locale={locale} label={common.selection} />
          <LanguageSwitcher
            locale={locale}
            label={dictionary.languageSwitcherLabel}
            switchToRussianLabel={dictionary.switchToRussian}
            switchToUzbekLabel={dictionary.switchToUzbek}
          />
          <Link href={catalogHref} className="button-primary min-h-11 px-5 text-[0.7rem]">
            {dictionary.catalogCta}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <CartLink locale={locale} label={common.selection} />
          <MobileMenu locale={locale} dictionary={dictionary} selectionLabel={common.selection} catalogHref={catalogHref} navigation={navigation} />
        </div>
      </div>
    </header>
  );
}
