import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/sections/services/ServiceDetail";
import ServiceHero from "@/components/sections/services/ServiceHero";
import ServicePager from "@/components/sections/services/ServicePager";
import { services, type ServiceSlug } from "@/content/services";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localeAlternates } from "@/lib/seo";

type ServicePageProps = PageProps<"/[lang]/services/[slug]">;

// toda la página depende del slug: no hay un "shell" común que compartir entre servicios
export const instant = false;

const findIndex = (slug: string) => services.findIndex((service) => service.slug === slug);

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || findIndex(slug) < 0) return {};
  const dict = await getDictionary(lang);
  const texts = dict.services[slug as ServiceSlug];
  return {
    title: texts.title,
    description: texts.items.map((item) => item.title).join(", "),
    alternates: localeAlternates(lang, `/services/${slug}`),
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { lang, slug } = await params;
  const index = findIndex(slug);
  if (!hasLocale(lang) || index < 0) notFound();

  const dict = await getDictionary(lang);
  const service = services[index];
  const texts = dict.services[service.slug];
  const previous = services[(index + services.length - 1) % services.length];
  const next = services[(index + 1) % services.length];

  return (
    <main>
      <ServiceHero
        lang={lang}
        title={texts.title}
        crumbs={[dict.nav.home, dict.nav.services, texts.short]}
      />
      <ServiceDetail image={service.image} title={texts.title} items={texts.items} />
      <ServicePager
        previous={{ href: `/${lang}/services/${previous.slug}`, label: dict.services[previous.slug].short }}
        next={{ href: `/${lang}/services/${next.slug}`, label: dict.services[next.slug].short }}
        labels={dict.servicePage}
      />
    </main>
  );
}
