"use client";

import Image from "next/image";
import { useState } from "react";
import ProjectDetail from "./ProjectDetail";

type ProjectCardProps = {
  image: string;
  name: string;
  year: string;
  fields: { label: string; value: string }[];
};

// La ficha aparece con hover en desktop y con un toque en mobile
export default function ProjectCard({ image, name, year, fields }: ProjectCardProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <article
      onClick={() => setRevealed(!revealed)}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      className="group relative aspect-3/4 cursor-pointer overflow-hidden rounded-[14px] after:absolute after:inset-[45%_0_0] after:bg-linear-to-b after:from-transparent after:to-night/90 md:rounded-none"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1101px) 33vw, (min-width: 761px) 50vw, 100vw"
        className="object-cover transition-transform duration-300 ease-out md:group-hover:scale-105"
      />
      <div className="absolute right-[18px] bottom-[18px] left-[22px] z-2 text-white">
        <small className="font-bold tracking-[0.16em] text-aqua">{year}</small>
        <h2 className="mt-2 text-[15px] leading-[1.3] font-bold tracking-normal text-inherit">{name}</h2>
      </div>
      <ProjectDetail tone="light" visible={revealed} name={name} year={year} fields={fields} />
    </article>
  );
}
