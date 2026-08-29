export const localeCode = {
  ru: "ru",
  uz: "uz",
} as const;

export type Locale = (typeof localeCode)[keyof typeof localeCode];

export const locales = Object.values(localeCode);
export const defaultLocale: Locale = localeCode.ru;
export const localeCookieName = "zeta.locale";
export const localeRequestHeaderName = "x-zeta-locale";

const htmlLanguage = {
  [localeCode.ru]: "ru-UZ",
  [localeCode.uz]: "uz-Latn-UZ",
} as const satisfies Record<Locale, string>;

const openGraphLocale = {
  [localeCode.ru]: "ru_UZ",
  [localeCode.uz]: "uz_UZ",
} as const satisfies Record<Locale, string>;

const absoluteUrlPattern = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i;
const localePrefixPattern = /^\/(?:ru|uz)(?=\/|[?#]|$)/;

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function htmlLang(locale: Locale): string {
  return htmlLanguage[locale];
}

export function ogLocale(locale: Locale): string {
  return openGraphLocale[locale];
}

export function localePath(locale: Locale, path: string): string {
  if (!path || absoluteUrlPattern.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const pathWithoutLocale = normalizedPath.replace(localePrefixPattern, "") || "/";

  if (pathWithoutLocale === "/") {
    return `/${locale}`;
  }

  if (pathWithoutLocale.startsWith("/?") || pathWithoutLocale.startsWith("/#")) {
    return `/${locale}${pathWithoutLocale.slice(1)}`;
  }

  return `/${locale}${pathWithoutLocale}`;
}
