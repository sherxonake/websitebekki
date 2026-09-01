import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  localeCode,
  localeCookieName,
  localePath,
  localeRequestHeaderName,
  type Locale,
} from "@/i18n/config";

interface LanguagePreference {
  tag: string;
  quality: number;
  order: number;
}

const localeCookieMaxAge = 60 * 60 * 24 * 365;
const backofficePathPattern = /^\/(?:ru|uz)\/backoffice(?:\/|$)/;
const unlocalizedBackofficePathPattern = /^\/backoffice(?:\/|$)/;
const mobileDemoPathPattern = /^\/(?:ru|uz)\/mobile-app(?:\/|$)/;
const unlocalizedMobileDemoPathPattern = /^\/mobile-app(?:\/|$)/;
const localeNeutralMetadataPathPattern = /^\/opengraph-image$/;

export function isLocaleNeutralMetadataPath(pathname: string): boolean {
  return localeNeutralMetadataPathPattern.test(pathname);
}

export function isBackofficeRequestPath(pathname: string): boolean {
  return (
    backofficePathPattern.test(pathname) ||
    unlocalizedBackofficePathPattern.test(pathname)
  );
}

export function isMobileDemoRequestPath(pathname: string): boolean {
  return (
    mobileDemoPathPattern.test(pathname) ||
    unlocalizedMobileDemoPathPattern.test(pathname)
  );
}

function getPathLocale(pathname: string): Locale | undefined {
  const firstSegment = pathname.split("/")[1] ?? "";
  return isLocale(firstSegment) ? firstSegment : undefined;
}

function getAcceptedLocale(request: NextRequest): Locale | undefined {
  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) {
    return undefined;
  }

  const preferences: LanguagePreference[] = acceptLanguage
    .split(",")
    .map((entry, order) => {
      const [rawTag = "", ...parameters] = entry.trim().toLowerCase().split(";");
      const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith("q="));
      const parsedQuality = qualityParameter
        ? Number.parseFloat(qualityParameter.trim().slice(2))
        : 1;

      return {
        tag: rawTag,
        quality: Number.isFinite(parsedQuality) ? parsedQuality : 0,
        order,
      };
    })
    .filter((preference) => preference.quality > 0)
    .sort(
      (left, right) =>
        right.quality - left.quality || left.order - right.order,
    );

  for (const preference of preferences) {
    if (preference.tag === localeCode.uz || preference.tag.startsWith("uz-")) {
      return localeCode.uz;
    }
    if (preference.tag === localeCode.ru || preference.tag.startsWith("ru-")) {
      return localeCode.ru;
    }
  }

  return undefined;
}

function getPreferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(localeCookieName)?.value;
  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale;
  }

  return getAcceptedLocale(request) ?? defaultLocale;
}

function setLocaleCookie(response: NextResponse, locale: Locale): void {
  response.cookies.set({
    name: localeCookieName,
    value: locale,
    path: "/",
    maxAge: localeCookieMaxAge,
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
}

export function proxy(request: NextRequest) {
  if (isLocaleNeutralMetadataPath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const isBackofficeRequest = isBackofficeRequestPath(request.nextUrl.pathname);
  const isMobileDemoRequest = isMobileDemoRequestPath(request.nextUrl.pathname);
  const suppressLocaleCookie = isBackofficeRequest || isMobileDemoRequest;
  const pathLocale = getPathLocale(request.nextUrl.pathname);

  if (pathLocale) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set(localeRequestHeaderName, pathLocale);
    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });

    if (
      suppressLocaleCookie ||
      request.cookies.get(localeCookieName)?.value === pathLocale
    ) {
      return response;
    }

    setLocaleCookie(response, pathLocale);
    return response;
  }

  const locale = getPreferredLocale(request);
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = localePath(locale, redirectUrl.pathname);

  const response = NextResponse.redirect(redirectUrl);
  if (!suppressLocaleCookie) {
    setLocaleCookie(response, locale);
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|_next/data|_vercel|favicon.ico|icon|apple-icon|robots.txt|sitemap.xml|manifest.webmanifest|.*\\..*).*)",
  ],
};
