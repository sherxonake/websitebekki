"use client";

import { Suspense, useCallback, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { localeCode, localePath, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  switchToRussianLabel: string;
  switchToUzbekLabel: string;
  className?: string;
}

interface LanguageOption {
  code: Locale;
  shortLabel: string;
  accessibleLabel: string;
}

const languageClassName = {
  active: "bg-ink text-cream",
  inactive: "text-steel transition-colors hover:bg-white hover:text-ink",
} as const;

export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <Suspense fallback={<LanguageSwitcherFallback locale={props.locale} label={props.label} />}>
      <LanguageSwitcherContent {...props} />
    </Suspense>
  );
}

function LanguageSwitcherContent({
  locale,
  label,
  switchToRussianLabel,
  switchToUzbekLabel,
  className = "",
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.toString();
  const currentUrl = `${pathname}${query ? `?${query}` : ""}`;
  const options: readonly LanguageOption[] = [
    {
      code: localeCode.ru,
      shortLabel: "RU",
      accessibleLabel: switchToRussianLabel,
    },
    {
      code: localeCode.uz,
      shortLabel: "OʻZ",
      accessibleLabel: switchToUzbekLabel,
    },
  ];

  const handleLanguageNavigation = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const hash = window.location.hash;
      if (!hash) {
        return;
      }

      const href = event.currentTarget.getAttribute("href");
      if (!href) {
        return;
      }

      event.preventDefault();
      router.push(`${href}${hash}`);
    },
    [router],
  );

  return (
    <nav
      className={`inline-flex min-h-11 items-center border border-line bg-paper p-0.5 ${className}`}
      aria-label={label}
    >
      {options.map((option) => {
        const isActive = option.code === locale;
        const stateClassName = languageClassName[isActive ? "active" : "inactive"];

        return (
          <Link
            key={option.code}
            href={localePath(option.code, currentUrl)}
            prefetch={false}
            onClick={handleLanguageNavigation}
            hrefLang={option.code === localeCode.uz ? "uz-Latn-UZ" : "ru-UZ"}
            lang={option.code === localeCode.uz ? "uz-Latn" : "ru"}
            aria-current={isActive ? "page" : undefined}
            aria-label={isActive ? option.shortLabel : option.accessibleLabel}
            className={`grid min-h-10 min-w-11 place-items-center px-2 font-mono text-[0.65rem] font-extrabold tracking-[0.08em] ${stateClassName}`}
          >
            {option.shortLabel}
          </Link>
        );
      })}
    </nav>
  );
}

function LanguageSwitcherFallback({ locale, label }: Pick<LanguageSwitcherProps, "locale" | "label">) {
  return (
    <span
      className="inline-flex min-h-11 items-center border border-line bg-paper p-0.5"
      aria-label={label}
    >
      <span className="grid min-h-10 min-w-11 place-items-center bg-ink px-2 font-mono text-[0.65rem] font-extrabold tracking-[0.08em] text-cream">
        {locale === localeCode.ru ? "RU" : "OʻZ"}
      </span>
    </span>
  );
}
