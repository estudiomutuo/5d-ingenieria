import Image from "next/image";
import { contact } from "@/content/contact";

export default function WhatsAppButton({ label }: { label: string }) {
  return (
    <a
      href={contact.whatsappHref}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-3.5 bottom-3.5 z-40 grid size-[52px] place-items-center rounded-full bg-whatsapp shadow-[0_12px_22px_#0e253144] md:right-6 md:bottom-6 md:size-[58px]"
    >
      <Image src="/images/icons/whatsapp.svg" width={25} height={25} alt="" className="brightness-0 invert" />
    </a>
  );
}
