import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

type ServiceDetailProps = {
  image: string;
  title: string;
  items: { title: string; text: string }[];
};

export default function ServiceDetail({ image, title, items }: ServiceDetailProps) {
  return (
    <section className="page-width grid items-start gap-8 pt-[38px] pb-11 md:grid-cols-[5fr_7fr] md:gap-[70px] md:pt-[90px] md:pb-[70px]">
      <Reveal className="md:sticky md:top-[120px]">
        <Image
          src={image}
          alt={title}
          width={900}
          height={700}
          sizes="(max-width: 760px) 100vw, 500px"
          className="h-[255px] w-full rounded-[14px] object-cover shadow-[0_20px_40px_-20px_rgba(14,37,49,0.45)] md:h-[390px] md:rounded-[20px]"
        />
      </Reveal>
      <div>
        {items.map((item) => (
          <Reveal
            as="article"
            key={item.title}
            className="mb-[22px] grid grid-cols-[12px_1fr] gap-2.5 border-b border-line pt-1 pb-[22px] md:mb-6 md:grid-cols-[16px_1fr] md:gap-3 md:pb-6"
          >
            <span aria-hidden="true" className="mt-[7px] size-1.5 rounded-[1px] bg-aqua md:size-[7px]" />
            <div>
              <h2 className="text-[17px] leading-[1.3] font-bold tracking-normal md:text-[19px]">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-[1.55] md:text-[15.5px]">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
