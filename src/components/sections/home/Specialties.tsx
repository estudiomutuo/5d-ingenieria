import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { areaIcons } from "@/content/home";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Specialties({ labels }: { labels: Dictionary["home"]["specialties"] }) {
  return (
    <section className="bg-night py-14 text-white md:pt-[105px] md:pb-[110px]">
      <div className="page-width">
        <h2 className="text-[27px] text-white md:text-center md:text-[40px]">{labels.title}</h2>
        <div className="mt-7 grid gap-3 md:mt-[55px] md:grid-cols-4 md:gap-6">
          {labels.areas.map((area, index) => (
            <Reveal
              as="article"
              key={area.title}
              delay={index * 0.08}
              className="grid grid-cols-[72px_1fr] gap-x-4 rounded-[15px] bg-white p-[18px] text-ink shadow-[0_20px_40px_-20px_#0008] md:block md:min-h-[390px] md:rounded-[22px] md:px-[22px] md:py-[35px] md:text-center"
            >
              <Image
                src={areaIcons[index]}
                alt=""
                width={110}
                height={110}
                className="row-span-7 size-16 object-contain md:mx-auto md:mb-5 md:size-[110px]"
              />
              <h3 className="mt-px mb-[5px] text-[17px] leading-[1.3] md:my-[1em] md:text-sm md:leading-normal md:tracking-[0.08em]">
                {area.title}
              </h3>
              {area.items.map((item) => (
                <p key={item} className="col-start-2 my-[3px] text-[14.5px] leading-[1.35] md:my-1.5 md:text-[13px]">
                  {item}
                </p>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
