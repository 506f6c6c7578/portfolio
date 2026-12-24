import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

const localePrefix = new RegExp(`^/(?:${locales.join("|")})(?=/|$)`);

export function localizePath(pathname: string, locale: Locale) {
  return getRelativeLocaleUrl(locale, pathname.replace(localePrefix, ""));
}

export function getLocaleParam(locale: Locale) {
  return locale === defaultLocale ? undefined : locale;
}

export function getLocalePaths() {
  return locales.map((locale) => ({
    params: { locale: getLocaleParam(locale) },
    props: { locale },
  }));
}
