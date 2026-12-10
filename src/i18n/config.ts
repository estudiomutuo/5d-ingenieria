export const locales = ["es", "en", "it", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeLabels: Record<Locale, string> = {
  es: "ESP",
  en: "ENG",
  it: "IT",
  zh: "中文",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
