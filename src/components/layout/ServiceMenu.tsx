import Link from "next/link";
import type { ServiceLink } from "./types";

type ServiceMenuProps = {
  lang: string;
  services: ServiceLink[];
  compact: boolean;
  onSelect: () => void;
};

export default function ServiceMenu({ lang, services, compact, onSelect }: ServiceMenuProps) {
  return (
    <div
      className={`absolute left-1/2 w-[400px] -translate-x-1/2 rounded-[14px] border border-line bg-white p-3 shadow-[0_20px_40px_-14px_rgba(14,37,49,0.45)] before:absolute before:-top-[9px] before:left-1/2 before:size-4 before:rotate-45 before:border-t before:border-l before:border-line before:bg-white ${
        compact ? "top-[54px]" : "top-[74px]"
      }`}
    >
      {services.map(({ slug, title }) => (
        <Link
          key={slug}
          href={`/${lang}/services/${slug}`}
          onClick={onSelect}
          className="flex items-center justify-between gap-3 rounded-[10px] px-3 py-[13px] text-left text-sm text-ink hover:bg-pale hover:text-aqua-text"
        >
          <span>{title}</span>
          <span aria-hidden="true">&gt;</span>
        </Link>
      ))}
    </div>
  );
}
