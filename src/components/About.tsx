"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import ParticleWave from "@/components/ParticleWave";

export default function About() {
  const { about, personal } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDiscipline = about.disciplines[activeIndex];

  return (
    <section
      id="about"
      className="relative border-b border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500 sm:text-[11px]">
          <span className="text-[#e0a96d]">{about.sectionNumber}</span>
          <span>{about.sectionTag}</span>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Column: 3D Particle Wave + Sharp Rectangular Switcher (Screenshot 2) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="flex flex-col items-center">
              <ParticleWave mode={activeDiscipline.id} />
              <span className="mt-2 text-[10px] font-medium tracking-[0.28em] uppercase text-zinc-400">
                {activeDiscipline.tag}
              </span>
            </div>

            {/* Sharp Rectangular 3-Tab Switcher */}
            <div
              role="tablist"
              aria-label="Explore my disciplines"
              className="mt-8 grid grid-cols-3 gap-2.5"
            >
              {about.disciplines.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center justify-between border px-4 py-3.5 text-xs font-medium transition-all ${
                      isActive
                        ? "border-[#f3efe6] bg-[#f3efe6] text-[#030303]"
                        : "border-white/15 bg-transparent text-zinc-300 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                  </button>
                );
              })}
            </div>

            {/* Dynamic Discipline Narrative */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiscipline.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                aria-live="polite"
                className="mt-8"
              >
                <h3 className="font-serif text-3xl tracking-tight text-[#f3efe6] sm:text-4xl">
                  {activeDiscipline.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {activeDiscipline.description}
                </p>
                <a
                  href="#work"
                  className="mt-5 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-xs font-medium text-[#f3efe6] transition-colors hover:border-[#e0a96d] hover:text-[#e0a96d]"
                >
                  <span>Explore the products</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <p className="mt-4 text-[10px] tracking-[0.14em] uppercase text-zinc-600">
                  Choose a perspective.
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Editorial Serif Heading & Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 lg:pl-8"
          >
            <h2 className="font-serif text-5xl leading-[0.98] font-normal tracking-[-0.02em] text-[#f3efe6] sm:text-6xl lg:text-[4.25rem]">
              Code is
              <br />
              the starting point.
              <br />
              <span className="italic text-[#f3efe6]">
                Solutions are the point.
              </span>
            </h2>

            <p className="mt-7 text-base font-medium leading-relaxed text-zinc-200 sm:text-lg">
              {about.lead}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              <p>
                Pursuing my BCA at{" "}
                <span className="border-b border-[#e0a96d]/50 pb-0.5 text-zinc-200">
                  {personal.university}, Gurugram ({personal.degreePeriod})
                </span>
                , I’ve built full-stack platforms, ML pipelines, and IoT systems—with an academic trajectory climbing steadily from{" "}
                <strong className="font-medium text-[#f3efe6]">
                  7.75 → 8.39 → 8.67 SGPA
                </strong>
                .
              </p>
              <p>{about.paragraphs[1]}</p>
            </div>

            <a
              href="#experience"
              className="mt-7 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-xs font-medium text-[#f3efe6] transition-colors hover:border-[#e0a96d] hover:text-[#e0a96d]"
            >
              <span>Read my experience</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500">
              {about.identityNotes.map((note) => (
                <span key={note}>{note}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
