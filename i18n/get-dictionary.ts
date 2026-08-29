import "server-only";
import type { Dictionary } from "@/i18n/dictionary-types";
import { localeCode, type Locale } from "@/i18n/config";

const dictionaryLoaders = {
  [localeCode.ru]: () =>
    import("@/i18n/dictionaries/ru").then((module) => module.default),
  [localeCode.uz]: () =>
    import("@/i18n/dictionaries/uz").then((module) => module.default),
} satisfies Record<Locale, () => Promise<Dictionary>>;

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaryLoaders[locale]();
}
