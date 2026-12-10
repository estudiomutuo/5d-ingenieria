import Image from "next/image";
import Link from "next/link";
import { heroStats } from "@/content/home";
import type { Dictionary } from "@/i18n/dictionaries";
import CountUp from "./CountUp";

type HeroProps = { lang: string; labels: Dictionary["home"]["hero"] };

const buttonClass = "rounded-[10px] px-6 py-3.5 text-center font-display text-[15px] font-bold";

export default function Hero({ lang, labels }: HeroProps) {
  return (
    <section className="relative h-[720px] overflow-hidden md:h-[max(640px,calc(100vh-84px))]">
      <Image src="/images/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-r from-night/20 to-night/85" />

      <div className="page-width relative flex h-[calc(100%-190px)] items-end justify-end pb-10 text-white md:h-[calc(100%-108px)] md:items-center md:pb-0">
        <div className="w-full text-right md:w-[660px]">
          <h1 className="animate-hero-in text-[31px] leading-[1.12] font-extrabold tracking-[-0.025em] md:text-[52px] md:leading-[1.18]">
            {labels.title}
          </h1>
          <i className="my-5 ml-auto block h-[5px] w-28 rounded-full bg-aqua md:my-[27px] md:w-[190px]" />
          <div className="flex flex-col gap-2.5 md:flex-row md:justify-end md:gap-3.5">
            <Link href={`/${lang}/services/bim`} className={`${buttonClass} bg-aqua text-night`}>
              {labels.servicesCta}
            </Link>
            <Link href={`/${lang}/projects`} className={`${buttonClass} border-[1.5px] border-white/60 text-white`}>
              {labels.projectsCta}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 grid min-h-[190px] grid-cols-2 border-t border-white/12 bg-night/72 text-white backdrop-blur-sm md:min-h-[108px] md:grid-cols-4">
        {heroStats.map((stat, index) => (
          <div
            key={labels.stats[index]}
            className="flex flex-col justify-center border-b border-l border-white/12 px-4 py-3.5 odd:border-l-0 md:border-b-0 md:border-l md:px-7 md:py-5 md:odd:border-l md:first:pl-[max(28px,calc((100vw-1240px)/2+28px))] md:last:border-r md:last:pr-[max(28px,calc((100vw-1240px)/2+28px))]"
          >
            <CountUp value={stat.value} prefix={stat.prefix} />
            <span className="mt-1.5 max-w-[210px] text-[11px] leading-[1.35] text-white/75 md:mt-2 md:text-sm">
              {labels.stats[index]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
