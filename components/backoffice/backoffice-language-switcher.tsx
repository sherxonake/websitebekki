"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { localeCode, localePath, type Locale } from "@/i18n/config";

interface BackofficeLanguageSwitcherProps {
  locale: Locale;
  label: string;
  switchToRussian: string;
  switchToUzbek: string;
  onNavigate?: () => void;
}

interface SafeSearchParams {
  getAll: (name: string) => string[];
}

const languageStyle = {
  active: "border-orange-bright bg-orange text-white",
  inactive: "border-white/20 text-cream/65 hover:border-white/50 hover:text-white",
} as const;

const localDemoRequestPattern = /^DEMO-LOCAL-LEAD-[A-Z0-9-]+$/;

const languageOptions = [
  {
    code: localeCode.ru,
    shortLabel: "RU",
  },
  {
    code: localeCode.uz,
    shortLabel: "O‘Z",
  },
] as const;

export function BackofficeLanguageSwitcher({
  ...props
}: BackofficeLanguageSwitcherProps) {
  return (
    <Suspense fallback={<LanguageSwitcherFallback {...props} />}>
      <BackofficeLanguageSwitcherReady {...props} />
    </Suspense>
  );
}

function BackofficeLanguageSwitcherReady({
  locale,
  label,
  switchToRussian,
  switchToUzbek,
  onNavigate,
}: BackofficeLanguageSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const safeSearch = getSafeSearch(searchParams);

  return (
    <nav className="inline-flex items-center gap-1" aria-label={label}>
      {languageOptions.map((option) => {
        const isActive = option.code === locale;
        const stateStyle = languageStyle[isActive ? "active" : "inactive"];
        const accessibleLabel = option.code === localeCode.ru
          ? switchToRussian
          : switchToUzbek;

        return (
          <Link
            key={option.code}
            href={`${localePath(option.code, pathname)}${safeSearch}`}
            hrefLang={option.code === localeCode.uz ? "uz-Latn-UZ" : "ru-UZ"}
            lang={option.code === localeCode.uz ? "uz-Latn" : "ru"}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            aria-label={isActive ? option.shortLabel : accessibleLabel}
            className={`grid min-h-11 min-w-11 place-items-center border px-2 font-mono text-[0.62rem] font-extrabold tracking-[0.08em] transition-colors ${stateStyle}`}
          >
            {option.shortLabel}
          </Link>
        );
      })}
    </nav>
  );
}

function LanguageSwitcherFallback({
  locale,
  label,
}: BackofficeLanguageSwitcherProps) {
  return (
    <nav
      className="inline-flex items-center gap-1"
      aria-label={label}
      aria-busy="true"
    >
      {languageOptions.map((option) => {
        const isActive = option.code === locale;
        const stateStyle = languageStyle[isActive ? "active" : "inactive"];

        return (
          <span
            key={option.code}
            aria-current={isActive ? "page" : undefined}
            className={`grid min-h-11 min-w-11 place-items-center border px-2 font-mono text-[0.62rem] font-extrabold tracking-[0.08em] ${stateStyle}`}
          >
            {option.shortLabel}
          </span>
        );
      })}
    </nav>
  );
}

function getSafeSearch(searchParams: SafeSearchParams): string {
  const requestValues = searchParams.getAll("request");
  const request = requestValues.length === 1 ? requestValues[0] : null;
  if (
    !request ||
    request.length > 160 ||
    !localDemoRequestPattern.test(request)
  ) {
    return "";
  }

  const safeSearchParams = new URLSearchParams({ request });
  return `?${safeSearchParams.toString()}`;
}
