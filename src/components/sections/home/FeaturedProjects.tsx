"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ProjectDetail from "@/components/sections/projects/ProjectDetail";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";

type FeaturedProjectsProps = {
  lang: string;
  labels: Dictionary["home"]["featured"];
  projectTexts: Dictionary["projects"];
};

export default function FeaturedProjects({ lang, labels, projectTexts }: FeaturedProjectsProps) {
  // la tarjeta activa se agranda; la del hover además muestra la ficha
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const { labels: field, items } = projectTexts;

  return (
    <section className="page-width py-[54px] md:py-[100px]">
      <Reveal className="mb-6 md:mb-[42px] md:flex md:items-end md:justify-between">
        <h2 className="m-0">{labels.title}</h2>
        <Link href={`/${lang}/projects`} className="mt-2 block font-display text-[15px] font-bold text-aqua-text md:mt-0 md:pb-[5px]">
          {labels.viewAll}
        </Link>
      </Reveal>

      <div className="grid gap-3 md:flex md:gap-[18px]">
        {projects.slice(0, 3).map((project, index) => {
          const text = items[project.slug];
          return (
            <Reveal
              as="article"
              key={project.slug}
              delay={index * 0.08}
              className={`relative min-h-[250px] min-w-0 overflow-hidden rounded-[15px] transition-[flex] duration-[450ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] md:min-h-[390px] md:rounded-[17px] ${
                active === index ? "md:flex-2" : "md:flex-1"
              }`}
            >
              <Image src={project.image} alt="" fill sizes="(min-width: 761px) 40vw, 100vw" className="object-cover" />
              <div
                className="absolute inset-0 flex flex-col justify-end bg-linear-to-b from-transparent from-45% to-night/90 p-5 text-white md:p-[22px]"
                onMouseEnter={() => {
                  setActive(index);
                  setHovered(index);
                }}
                onMouseLeave={() => {
                  setActive(0);
                  setHovered(null);
                }}
              >
                <small className="font-bold text-aqua">{project.year}</small>
                <h3 className="mt-[7px] text-base leading-[1.25] md:mt-2">{text.name}</h3>
              </div>
              <ProjectDetail
                tone="dark"
                visible={hovered === index}
                className="hidden md:block"
                name={text.name}
                year={project.year}
                fields={[
                  { label: field.client, value: project.client },
                  { label: field.location, value: text.location },
                  { label: field.services, value: text.services },
                ]}
              />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
