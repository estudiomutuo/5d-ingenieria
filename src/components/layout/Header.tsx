"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo";
import MobileMenu from "./MobileMenu";
import ServiceMenu from "./ServiceMenu";
import type { NavLabels, ServiceLink } from "./types";

type HeaderProps = { lang: string; labels: NavLabels; services: ServiceLink[] };

const navItemClass =
  "relative flex h-full items-center text-[15px] font-semibold text-ink after:absolute after:inset-x-0 after:h-0.5";

function activeClass(active: boolean, compact: boolean) {
  if (!active) return "";
  return `text-aqua-text after:bg-aqua ${compact ? "after:bottom-2.5" : "after:bottom-[17px]"}`;
}

export default function Header({ lang, labels, services }: HeaderProps) {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const home = `/${lang}`;
  const isServices = pathname.startsWith(`${home}/services`);
  const isProjects = pathname.startsWith(`${home}/projects`);

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] border-b border-line bg-white transition-[height,box-shadow] duration-300 ${
        compact ? "md:h-[68px] md:shadow-[0_8px_24px_rgba(14,37,49,0.08)]" : "md:h-[84px]"
      }`}
    >
      <div className="page-width flex h-full items-center justify-between">
        <Link href={home} aria-label={labels.home}>
          <Logo
            alt={labels.logoAlt}
            className={`w-auto transition-[height] duration-300 h-[35px] ${compact ? "md:h-[34px]" : "md:h-[42px]"}`}
          />
        </Link>

        <nav className="hidden h-full items-center gap-8 md:flex">
          <Link href={home} className={`${navItemClass} ${activeClass(pathname === home, compact)}`}>
            {labels.home}
          </Link>
          <div
            className="relative flex h-full items-center"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen(!servicesOpen)}
              className={`${navItemClass} ${activeClass(isServices, compact)}`}
            >
              {labels.services}
              <span
                aria-hidden="true"
                className="ml-1.5 inline-block size-[7px] -translate-y-0.5 rotate-45 border-r-[1.5px] border-b-[1.5px] border-current"
              />
            </button>
            {servicesOpen && (
              <ServiceMenu
                lang={lang}
                services={services}
                compact={compact}
                onSelect={() => setServicesOpen(false)}
              />
            )}
          </div>
          <Link href={`${home}/projects`} className={`${navItemClass} ${activeClass(isProjects, compact)}`}>
            {labels.projects}
          </Link>
          <Link href={`${home}#clients`} className={navItemClass}>
            {labels.clients}
          </Link>
          <a
            href="#contact"
            className={`rounded-[10px] bg-aqua font-display text-[15px] font-semibold text-night transition-all hover:bg-aqua-dark ${
              compact ? "px-[18px] py-[11px]" : "px-[22px] py-[15px]"
            }`}
          >
            {labels.contact}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
          aria-expanded={mobileOpen}
          className="h-[42px] min-w-[42px] rounded-[10px] bg-pale px-2.5 text-[25px] leading-none text-night md:hidden"
        >
          {mobileOpen ? "×" : "☰"}
        </button>
      </div>

      {mobileOpen && (
        <MobileMenu lang={lang} labels={labels} services={services} onClose={() => setMobileOpen(false)} />
      )}
    </header>
  );
}
