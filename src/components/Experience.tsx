"use client";

import { motion } from "framer-motion";
import { Briefcase, Cpu, MapPin, Calendar } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="relative border-b border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500 sm:text-[11px]">
          <span className="text-[#e0a96d]">{experience.sectionNumber}</span>
          <span>{experience.sectionTag}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 max-w-2xl"
        >
          <h2 className="font-serif text-5xl leading-[0.98] font-normal tracking-[-0.02em] text-[#f3efe6] sm:text-6xl">
            {experience.titlePrefix}
            <br />
            <span className="italic text-[#e0a96d]">
              {experience.titleItalic}
            </span>
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-16 space-y-12 pl-6 sm:pl-10">
          {/* Animated Vertical Spine */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-2 bottom-2 left-2.5 w-[1px] origin-top bg-gradient-to-b from-[#e0a96d] via-white/20 to-transparent sm:left-4"
          />

          {experience.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative rounded-3xl border border-white/[0.08] bg-[#08080a] p-6 transition-colors hover:border-white/25 sm:p-9"
            >
              {/* Glowing Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute top-8 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-[#e0a96d] bg-[#030303] sm:-left-[32px]"
              >
                <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-[#e0a96d] opacity-40" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#e0a96d]" />
              </div>

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#e0a96d]">
                    {item.id === "rotors" ? (
                      <Cpu className="h-3.5 w-3.5" />
                    ) : (
                      <Briefcase className="h-3.5 w-3.5" />
                    )}
                    <span>{item.type}</span>
                  </div>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-zinc-300">
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1.5 text-xs text-zinc-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-medium text-zinc-200">
                    <Calendar className="h-3.5 w-3.5 text-[#e0a96d]" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-zinc-300">
                {item.summary}
              </p>

              <ul className="mt-5 space-y-3">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a96d]/80" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#e0a96d]/25 bg-[#e0a96d]/[0.06] px-3 py-1 text-xs font-medium text-[#e0a96d]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
