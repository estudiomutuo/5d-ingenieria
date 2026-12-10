import Image from "next/image";
import Logo from "@/components/ui/Logo";
import { contact } from "@/content/contact";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import LanguageLinks from "./LanguageLinks";

type ContactInfoProps = { lang: Locale; labels: Dictionary["contact"]; logoAlt: string };

function Icon({ name }: { name: string }) {
  return <Image src={`/images/icons/${name}.svg`} width={16} height={16} alt="" className="icon-aqua size-4" />;
}

const labelClass = "font-display text-[10px] font-semibold tracking-[0.1em] text-aqua md:text-[11px]";
const valueClass = "text-[13px] leading-normal text-[#c1ccd1] md:text-sm";

function ContactItem({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 md:mb-[17px]">
      <div className="grid grid-cols-[18px_1fr] items-center gap-2.5">
        <Icon name={icon} />
        <b className={labelClass}>{label}</b>
      </div>
      <p className={`mt-1 ml-7 ${valueClass}`}>{children}</p>
    </div>
  );
}

function SocialItem({ icon, handle }: { icon: string; handle: string }) {
  return (
    <div className="mb-5 grid grid-cols-[18px_1fr] items-center gap-2.5 md:mb-[17px]">
      <Icon name={icon} />
      <p className={valueClass}>{handle}</p>
    </div>
  );
}

export default function ContactInfo({ lang, labels, logoAlt }: ContactInfoProps) {
  return (
    <div>
      <h2 className="mb-7 text-[29px] whitespace-pre-line text-white md:mb-[25px] md:text-[44px]">
        {labels.heading}
      </h2>
      <Logo variant="light" alt={logoAlt} className="mt-[18px] mb-[35px] h-auto w-[210px]" />

      <ContactItem icon="whatsapp" label={labels.phoneLabel}>
        <a href={contact.phoneHref}>{contact.phone}</a>
      </ContactItem>
      <ContactItem icon="location" label={labels.addressLabel}>
        {contact.address}
      </ContactItem>
      <ContactItem icon="email" label={labels.emailLabel}>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </ContactItem>
      <SocialItem icon="linkedin" handle={contact.linkedin} />
      <SocialItem icon="instagram" handle={contact.instagram} />

      <a
        // shortcut: solo existe el brochure en español; usar brochure-${lang}.pdf cuando estén las otras versiones
        href="/docs/brochure-es.pdf"
        download
        className="mt-[22px] block w-full rounded-[10px] bg-white px-[22px] py-3.5 text-center font-display text-[13px] text-night md:mt-5 md:inline-block md:w-auto"
      >
        ↓ &nbsp; {labels.brochure}
      </a>
      <LanguageLinks current={lang} label={labels.otherLanguages} />
    </div>
  );
}
