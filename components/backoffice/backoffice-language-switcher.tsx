"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCode, localePath, type Locale } from "@/i18n/config";

interface BackofficeLanguageSwitcherProps {
  locale: Locale;
  label: string;
  switchToRussian: string;
  switchToUzbek: string;
  onNavigate?: () => void;
}

const languageStyle = {
  active: "border-orange-bright bg-orange text-white",
  inactive: "border-white/20 text-cream/65 hover:border-white/50 hover:text-white",
} as const;

export function BackofficeLanguageSwitcher({
  locale,
  label,
  switchToRussian,
  switchToUzbek,
  onNavigate,
}: BackofficeLanguageSwitcherProps) {
  const pathname = usePathname();
  const options = [
    {
      code: localeCode.ru,
      shortLabel: "RU",
      accessibleLabel: switchToRussian,
    },
    {
      code: localeCode.uz,
      shortLabel: "O‘Z",
      accessibleLabel: switchToUzbek,
    },
  ] as const;

  return (
    <nav className="inline-flex items-center gap-1" aria-label={label}>
      {options.map((option) => {
        const isActive = option.code === locale;
        const stateStyle = languageStyle[isActive ? "active" : "inactive"];

        return (
          <Link
            key={option.code}
            href={localePath(option.code, pathname)}
            hrefLang={option.code === localeCode.uz ? "uz-Latn-UZ" : "ru-UZ"}
            lang={option.code === localeCode.uz ? "uz-Latn" : "ru"}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            aria-label={isActive ? option.shortLabel : option.accessibleLabel}
            className={`grid min-h-11 min-w-11 place-items-center border px-2 font-mono text-[0.62rem] font-extrabold tracking-[0.08em] transition-colors ${stateStyle}`}
          >
            {option.shortLabel}
          </Link>
        );
      })}
    </nav>
  );
}
