import ContactForm from "@/components/sections/contact/ContactForm";
import ContactInfo from "@/components/sections/contact/ContactInfo";
import { contact } from "@/content/contact";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ServiceLink } from "./types";

type FooterProps = { lang: Locale; dict: Dictionary; services: ServiceLink[] };

// se calcula al generar el sitio; el año se actualiza con cada deploy
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer({ lang, dict, services }: FooterProps) {
  const year = await currentYear();
  return (
    <footer id="contact" className="bg-night pt-14 text-white md:pt-[100px]">
      <div className="page-width grid gap-9 md:grid-cols-[5fr_7fr] md:gap-20">
        <ContactInfo lang={lang} labels={dict.contact} logoAlt={dict.nav.logoAlt} />
        <ContactForm labels={dict.form} services={services} />
      </div>
      <div className="page-width mt-12 flex flex-col gap-2 border-t border-white/7 pt-[26px] pb-7 text-[10px] text-[#7f97a1] md:mt-[85px] md:flex-row md:justify-between md:pb-8 md:text-xs">
        <span>
          ©{year} {dict.meta.title}. {dict.contact.rights}
        </span>
        <span>{contact.city}</span>
      </div>
    </footer>
  );
}
