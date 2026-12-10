import Link from "next/link";

type PagerLink = { href: string; label: string };
type ServicePagerProps = {
  previous: PagerLink;
  next: PagerLink;
  labels: { previous: string; next: string };
};

const cardClass =
  "block min-h-28 rounded-[14px] border border-line bg-white p-3.5 transition-colors hover:border-aqua md:min-h-[110px] md:p-[25px]";

function PagerCard({ link, caption, alignRight }: { link: PagerLink; caption: string; alignRight?: boolean }) {
  return (
    <Link href={link.href} className={`${cardClass} ${alignRight ? "text-right" : "text-left"}`}>
      <small className="mb-3 block font-display text-[9px] tracking-[0.03em] text-[#7a878e] md:text-xs md:tracking-[0.1em]">
        {caption}
      </small>
      <b className="block font-display text-xs leading-[1.4] text-night md:text-base">{link.label}</b>
    </Link>
  );
}

export default function ServicePager({ previous, next, labels }: ServicePagerProps) {
  return (
    <nav className="page-width grid grid-cols-2 gap-2.5 pb-14 md:gap-5 md:pb-[90px]">
      <PagerCard link={previous} caption={labels.previous} />
      <PagerCard link={next} caption={labels.next} alignRight />
    </nav>
  );
}
