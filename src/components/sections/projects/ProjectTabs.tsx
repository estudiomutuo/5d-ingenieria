"use client";

import { useState, type ReactNode } from "react";

type ProjectTabsProps = { tabs: [string, string]; panels: [ReactNode, ReactNode] };

export default function ProjectTabs({ tabs, panels }: ProjectTabsProps) {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <div
        role="tablist"
        className="my-7 grid grid-cols-2 gap-2 md:mt-[50px] md:mb-[42px] md:flex md:justify-center md:gap-2.5"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab}
            role="tab"
            type="button"
            aria-selected={selected === index}
            onClick={() => setSelected(index)}
            className={`rounded-full border px-2 py-[13px] text-[11px] font-bold md:px-[27px] md:py-4 md:text-[13px] md:tracking-[0.08em] ${
              selected === index ? "border-night bg-night text-white" : "border-line bg-white text-night"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div role="tabpanel">{panels[selected]}</div>
    </>
  );
}
