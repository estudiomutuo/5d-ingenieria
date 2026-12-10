import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import IntroSection from "./IntroSection";

export default function About({ labels }: { labels: Dictionary["home"]["about"] }) {
  return (
    <IntroSection title={labels.title} paragraphs={labels.paragraphs} large className="py-[54px] md:py-[110px]">
      <div className="mt-1 h-[210px] w-full overflow-hidden rounded-[14px] md:mt-4 md:h-auto md:rounded-[20px]">
        <Image
          src="/images/team-strip.png"
          alt={labels.photoAlt}
          width={1920}
          height={450}
          sizes="(max-width: 760px) 100vw, 1240px"
          className="size-full object-cover md:h-auto"
        />
      </div>
    </IntroSection>
  );
}
