import { defaultLocale, locales, type Locale } from "@/i18n/config";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://5dingenieria.com.ar";

export const indexedLocales: readonly Locale[] = locales;

// Canonical + hreflang para una ruta (sin el prefijo de idioma, ej. "/projects")
export function localeAlternates(lang: Locale, path = "") {
  const languages: Record<string, string> = Object.fromEntries(
    indexedLocales.map((locale) => [locale, `/${locale}${path}`]),
  );
  languages["x-default"] = `/${defaultLocale}${path}`;
  return { canonical: `/${lang}${path}`, languages };
}
