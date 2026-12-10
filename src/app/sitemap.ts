import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { indexedLocales, localeAlternates, siteUrl } from "@/lib/seo";

const paths = ["", "/projects", ...services.map(({ slug }) => `/services/${slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    indexedLocales.map((lang) => {
      const { languages } = localeAlternates(lang, path);
      return {
        url: `${siteUrl}/${lang}${path}`,
        priority: path === "" ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languages).map(([locale, href]) => [locale, `${siteUrl}${href}`]),
          ),
        },
      };
    }),
  );
}
