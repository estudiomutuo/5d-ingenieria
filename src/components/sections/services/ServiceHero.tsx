import Link from "next/link";
import { Fragment } from "react";

type ServiceHeroProps = { lang: string; title: string; crumbs: [string, string, string] };

export default function ServiceHero({ lang, title, crumbs: [home, section, current] }: ServiceHeroProps) {
  return (
    <section className="bg-night pt-9 pb-11 text-white md:pt-[58px] md:pb-[74px]">
      <div className="page-width">
        <nav aria-label="Breadcrumb" className="mb-[22px] text-xs text-[#7e929c] md:mb-[35px] md:text-[13px]">
          {[home, section].map((crumb, index) => (
            <Fragment key={crumb}>
              {index === 0 ? <Link href={`/${lang}`}>{crumb}</Link> : crumb}
              &nbsp;/&nbsp;{" "}
            </Fragment>
          ))}
          <span aria-current="page" className="text-aqua">
            {current}
          </span>
        </nav>
        <h1 className="max-w-[980px] text-[28px] leading-[1.12] font-extrabold tracking-[-0.02em] uppercase md:text-[54px] md:leading-[1.08]">
          {title}
        </h1>
      </div>
    </section>
  );
}
