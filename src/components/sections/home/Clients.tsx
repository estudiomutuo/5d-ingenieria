import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { clients } from "@/content/clients";

export default function Clients({ title }: { title: string }) {
  return (
    <section id="clients" className="page-width scroll-mt-24 py-[54px] md:py-[95px]">
      <Reveal>
        <h2 className="m-0">{title}</h2>
      </Reveal>
      <Reveal className="mt-8 border-t border-line pt-[22px] md:mt-11 md:pt-[26px]">
        <div className="mt-[22px] grid grid-cols-3 gap-x-6 gap-y-5 md:mt-[26px] md:grid-cols-8 md:gap-x-[30px] md:gap-y-6">
          {clients.map(({ name, logo }) => (
            <span key={name} className="grid h-12 min-w-0 place-items-center md:h-[58px]">
              <Image
                src={`/images/clients/${logo}.png`}
                alt={name}
                width={160}
                height={52}
                className="max-h-10 w-auto max-w-full object-contain grayscale md:max-h-[52px]"
              />
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
