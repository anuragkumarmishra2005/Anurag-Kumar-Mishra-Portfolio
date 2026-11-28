"use client";

import { portfolioData } from "@/data/portfolio-data";

export default function Marquee() {
  const items = [...portfolioData.marqueeItems, ...portfolioData.marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#070709] py-4 select-none"
    >
      <div className="animate-marquee flex items-center gap-10">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="whitespace-nowrap text-xs font-medium tracking-[0.22em] uppercase text-zinc-400">
              {item}
            </span>
            <span className="editorial-italic text-base text-[#e0a96d]">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
