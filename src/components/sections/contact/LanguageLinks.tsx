"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { locales, localeLabels, type Locale } from "@/i18n/config";

type LanguageLinksProps = { current: Locale; label: string };

export default function LanguageLinks({ current, label }: LanguageLinksProps) {
  const pathname = usePathname();
  // conserva la página actual, solo cambia el primer segmento (idioma)
  const pathFor = (locale: Locale) => pathname.replace(`/${current}`, `/${locale}`);
  const others = locales.filter((locale) => locale !== current);

  return (
    <p className="mt-[18px] text-[11px] text-[#8297a1] md:mt-7 md:text-xs">
      {label} &nbsp;
      {others.map((locale, index) => (
        <Fragment key={locale}>
          {index > 0 && " – "}
          <Link href={pathFor(locale)} hrefLang={locale} className="text-aqua underline underline-offset-2">
            {localeLabels[locale]}
          </Link>
        </Fragment>
      ))}
    </p>
  );
}
