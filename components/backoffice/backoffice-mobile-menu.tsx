"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, CircleDotDashed, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BackofficeLanguageSwitcher } from "@/components/backoffice/backoffice-language-switcher";
import { BackofficeNavigation } from "@/components/backoffice/backoffice-navigation";
import type { Locale } from "@/i18n/config";
import type { BackofficeNavigationItem } from "@/lib/backoffice/types";

interface BackofficeMobileMenuProps {
  locale: Locale;
  items: readonly BackofficeNavigationItem[];
  menuLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navigationLabel: string;
  languageLabel: string;
  switchToRussian: string;
  switchToUzbek: string;
  storefrontHref: string;
  storefrontLabel: string;
}

interface BackofficeMobileMenuSnapshot {
  pathname: string;
  isOpen: boolean;
}

const mobileMenuId = "zeta-backoffice-mobile-navigation";

export function BackofficeMobileMenu({
  locale,
  items,
  menuLabel,
  openMenuLabel,
  closeMenuLabel,
  navigationLabel,
  languageLabel,
  switchToRussian,
  switchToUzbek,
  storefrontHref,
  storefrontLabel,
}: BackofficeMobileMenuProps) {
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [snapshot, setSnapshot] = useState<BackofficeMobileMenuSnapshot>({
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
      if (event.key !== "Escape" || !isOpen) return;

      event.preventDefault();
      handleClose();
      menuButtonRef.current?.focus();
    },
    [handleClose, isOpen],
  );

  return (
    <div onKeyDown={handleKeyDown}>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls={mobileMenuId}
        aria-label={isOpen ? closeMenuLabel : openMenuLabel}
        className="flex min-h-12 w-full items-center justify-between gap-4 px-4 font-mono text-[0.6rem] font-bold uppercase tracking-[0.12em] text-cream/70"
      >
        <span className="inline-flex items-center gap-3">
          <CircleDotDashed
            size={17}
            className="text-orange-bright"
            aria-hidden="true"
          />
          {menuLabel}
        </span>
        <span className="grid size-11 place-items-center" aria-hidden="true">
          {isOpen ? (
            <X size={18} />
          ) : (
            <span className="grid gap-1">
              <span className="h-px w-4 bg-current" />
              <span className="h-px w-4 bg-current" />
            </span>
          )}
        </span>
      </button>

      {isOpen ? (
        <div id={mobileMenuId} className="border-t border-white/10 px-3 pb-4 pt-3">
          <BackofficeNavigation
            items={items}
            label={navigationLabel}
            onNavigate={handleClose}
          />
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 px-3 pt-4">
            <BackofficeLanguageSwitcher
              locale={locale}
              label={languageLabel}
              switchToRussian={switchToRussian}
              switchToUzbek={switchToUzbek}
              onNavigate={handleClose}
            />
            <Link
              href={storefrontHref}
              onClick={handleClose}
              className="inline-flex min-h-11 items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.09em] text-cream/60 hover:text-orange-bright"
            >
              {storefrontLabel}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
