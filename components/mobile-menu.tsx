"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { CartLink } from "@/components/cart-link";
import { LanguageSwitcher } from "@/components/language-switcher";
import type { HeaderDictionary } from "@/i18n/dictionary-types";
import type { Locale } from "@/i18n/config";
import { usePathname } from "next/navigation";

interface MobileNavigationItem {
  href: string;
  label: string;
}

interface MobileMenuProps {
  locale: Locale;
  dictionary: HeaderDictionary;
  selectionLabel: string;
  catalogHref: string;
  navigation: readonly MobileNavigationItem[];
}

interface MobileMenuSnapshot {
  pathname: string;
  isOpen: boolean;
}

const mobileMenuId = "zeta-mobile-navigation";

export function MobileMenu({
  locale,
  dictionary,
  selectionLabel,
  catalogHref,
  navigation,
}: MobileMenuProps) {
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [snapshot, setSnapshot] = useState<MobileMenuSnapshot>({
    pathname,
    isOpen: false,
  });
  const isOpen = snapshot.pathname === pathname && snapshot.isOpen;

  const handleToggle = useCallback(() => {
    setSnapshot({ pathname, isOpen: !isOpen });
  }, [isOpen, pathname]);

  const handleClose = useCallback(() => {
    setSnapshot({ pathname, isOpen: false });
  }, [pathname]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== "Escape") return;
      handleClose();
      menuButtonRef.current?.focus();
    },
    [handleClose],
  );

  return (
    <div className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls={mobileMenuId}
        aria-label={isOpen ? dictionary.closeMenuLabel : dictionary.openMenuLabel}
        className="grid size-11 place-items-center border border-line bg-paper"
      >
        {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      {isOpen ? (
        <div id={mobileMenuId} className="absolute right-0 top-[3.25rem] w-[min(90vw,340px)] border border-line bg-cream p-5 shadow-[0_22px_70px_rgba(30,35,38,0.18)]">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.1em] text-steel">{dictionary.languageSwitcherLabel}</span>
            <LanguageSwitcher locale={locale} label={dictionary.languageSwitcherLabel} switchToRussianLabel={dictionary.switchToRussian} switchToUzbekLabel={dictionary.switchToUzbek} />
          </div>
          <nav className="flex flex-col" aria-label={dictionary.mobileNavigationLabel}>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={handleClose} className="border-b border-line py-4 font-display text-xl uppercase">{item.label}</Link>
            ))}
          </nav>
          <Link href={catalogHref} onClick={handleClose} className="button-primary mt-5 w-full">{dictionary.openCatalogLabel}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          <CartLink locale={locale} label={selectionLabel} mobile onNavigate={handleClose} />
        </div>
      ) : null}
    </div>
  );
}
