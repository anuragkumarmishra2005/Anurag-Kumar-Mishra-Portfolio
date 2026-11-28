"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export default function Process() {
  const { process } = portfolioData;
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <section className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500 sm:text-[11px]">
          <span className="text-[#e0a96d]">{process.sectionNumber}</span>
          <span>{process.sectionTag}</span>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Heading + Connected Vertical 01-02-03 Path (Screenshot 5) */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-5xl leading-[0.98] font-normal tracking-[-0.02em] text-[#f3efe6] sm:text-6xl">
              {process.titlePrefix}
              <br />
              <span className="italic">{process.titleItalic}</span>
            </h2>
            <p className="mt-4 text-sm text-zinc-400">
              Choose a discipline. Follow the thinking.
            </p>

            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#e0a96d]">
                {process.steps[expandedIndex]?.eyebrow}
              </span>

              <ol className="relative mt-6 space-y-6">
                {/* Vertical connector line */}
                <div
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-[13px] w-[1px] bg-white/15"
                />

                {process.steps.map((step, idx) => {
                  const isActive = idx === expandedIndex;
                  return (
                    <li key={step.id} className="relative flex items-center gap-5">
                      <button
                        onClick={() => setExpandedIndex(idx)}
                        className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-medium transition-colors ${
                          isActive
                            ? "border-[#e0a96d] bg-[#030303] text-[#e0a96d]"
                            : "border-white/20 bg-[#030303] text-zinc-400 hover:border-white/40"
                        }`}
                      >
                        {step.step}
                      </button>
                      <button
                        onClick={() => setExpandedIndex(idx)}
                        className={`font-serif text-xl tracking-tight transition-colors sm:text-2xl ${
                          isActive
                            ? "text-[#f3efe6]"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {step.title}
                      </button>
                    </li>
                  );
                })}
              </ol>

              <a
                href="#work"
                className="mt-8 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-xs font-medium text-[#f3efe6] transition-colors hover:border-[#e0a96d] hover:text-[#e0a96d]"
              >
                <span>Explore the engineering</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Hairline Editorial Accordion (Screenshot 5) */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
            {process.steps.map((step, idx) => {
              const isOpen = idx === expandedIndex;
              return (
                <article key={step.id} className="py-7">
                  <h3>
                    <button
                      onClick={() => setExpandedIndex(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left"
                    >
                      <div>
                        <span className="block text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500">
                          {step.step} / {step.eyebrow}
                        </span>
                        <span className="mt-2 block font-serif text-3xl tracking-tight text-[#f3efe6] sm:text-4xl">
                          {step.title}.
                        </span>
                      </div>
                      <span className="mt-4 text-zinc-400">
                        {isOpen ? (
                          <Minus className="h-5 w-5 text-[#e0a96d]" />
                        ) : (
                          <Plus className="h-5 w-5" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4">
                          <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                            {step.summary}
                          </p>
                          <p className="mt-5 border-l-2 border-[#e0a96d] pl-4 text-xs font-medium tracking-wide text-zinc-200">
                            {step.deliverables.join(" · ")}
                          </p>
                          <a
                            href="#skills"
                            className="mt-5 inline-flex items-center gap-1.5 border-b border-[#e0a96d]/40 pb-0.5 text-xs font-medium text-[#e0a96d] transition-colors hover:text-[#f3efe6]"
                          >
                            <span>Full capabilities &amp; stack</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
