import type { Metadata } from "next";
import { IBM_Plex_Sans, Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { services } from "@/content/services";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localeAlternates, siteUrl } from "@/lib/seo";
import "../globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: `%s | ${meta.title}` },
    description: meta.description,
    alternates: localeAlternates(lang),
    openGraph: {
      type: "website",
      siteName: meta.title,
      locale: lang,
      images: [{ url: "/images/og-5d.jpg", alt: meta.title }],
    },
    // X toma la imagen de openGraph, pero sin esto la muestra chica
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const serviceLinks = services.map(({ slug }) => ({ slug, title: dict.services[slug].title }));

  return (
    <html lang={lang} className={`${plex.variable} ${schibsted.variable} antialiased`}>
      <body>
        <Header lang={lang} labels={dict.nav} services={serviceLinks} />
        {children}
        <Footer lang={lang} dict={dict} services={serviceLinks} />
        <WhatsAppButton label={dict.contact.whatsappAria} />
      </body>
    </html>
  );
}
