import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";

type IntroSectionProps = {
  title: string;
  paragraphs: string[];
  large?: boolean;
  className?: string;
  children?: ReactNode;
};

// Título centrado + texto justificado; lo usan "Sobre nosotros" y "Tecnología"
export default function IntroSection({ title, paragraphs, large, className = "", children }: IntroSectionProps) {
  return (
    <section className={className}>
      <div className="page-width grid justify-items-center gap-6">
        <Reveal>
          <h2 className="text-center">{title}</h2>
        </Reveal>
        <Reveal className="w-full max-w-[820px] text-justify">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className={`mb-[18px] text-sm ${large ? "md:text-lg" : "md:text-base"}`}>
              <RichText text={paragraph} />
            </p>
          ))}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
