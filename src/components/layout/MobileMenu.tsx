"use client";

import Link from "next/link";
import { useState } from "react";
import { contact } from "@/content/contact";
import type { NavLabels, ServiceLink } from "./types";

type MobileMenuProps = {
  lang: string;
  labels: NavLabels;
  services: ServiceLink[];
  onClose: () => void;
};

const itemClass =
  "flex w-full justify-between py-4 text-left font-display text-[32px] leading-[1.15] font-extrabold text-night";

export default function MobileMenu({ lang, labels, services, onClose }: MobileMenuProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const home = `/${lang}`;

  return (
    <div className="fixed inset-x-0 top-[72px] bottom-0 z-60 flex flex-col overflow-auto bg-white px-7 pt-[38px] pb-[26px] md:hidden">
      <Link href={home} onClick={onClose} className={itemClass}>
        {labels.home}
      </Link>
      <button
        type="button"
        aria-expanded={servicesOpen}
        onClick={() => setServicesOpen(!servicesOpen)}
        className={`${itemClass} ${servicesOpen ? "text-aqua-dark" : ""}`}
      >
        {labels.services}
        <span className="text-[30px] font-medium text-aqua">{servicesOpen ? "−" : "+"}</span>
      </button>
      {servicesOpen && (
        <div className="mt-0.5 mb-2.5 border-l-2 border-aqua pl-[18px]">
          {services.map(({ slug, title }) => (
            <Link
              key={slug}
              href={`${home}/services/${slug}`}
              onClick={onClose}
              className="block px-2.5 py-2 text-[17px] leading-[1.35] text-ink"
            >
              {title}
            </Link>
          ))}
        </div>
      )}
      <Link href={`${home}/projects`} onClick={onClose} className={itemClass}>
        {labels.projects}
      </Link>
      <Link href={`${home}#clients`} onClick={onClose} className={itemClass}>
        {labels.clients}
      </Link>
      <a href="#contact" onClick={onClose} className={itemClass}>
        {labels.contact}
      </a>

      <div className="mt-auto pt-7">
        <a
          href="#contact"
          onClick={onClose}
          className="block w-full rounded-[10px] bg-aqua px-[22px] py-[15px] text-center font-display font-bold text-night"
        >
          {labels.quote}
        </a>
        <p className="mt-[18px] text-sm leading-[1.3]">{contact.phone}</p>
        <p className="mt-[18px] text-sm leading-[1.3]">{contact.email}</p>
      </div>
    </div>
  );
}
