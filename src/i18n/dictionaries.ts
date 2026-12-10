import "server-only";
import type { Locale } from "./config";

const dictionaries = {
  es: () => import("../../messages/es.json").then((m) => m.default),
  en: () => import("../../messages/en.json").then((m) => m.default),
  it: () => import("../../messages/it.json").then((m) => m.default),
  zh: () => import("../../messages/zh.json").then((m) => m.default),
};

export type Dictionary = Awaited<ReturnType<typeof dictionaries.es>>;

export const getDictionary = (locale: Locale): Promise<Dictionary> => dictionaries[locale]();
