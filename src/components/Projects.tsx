"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

function RetailForgeMockup() {
  return (
    <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden bg-[#0a0908] p-5 sm:p-6">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-[10px] tracking-[0.16em] uppercase text-zinc-500">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-[#e0a96d]/70" />
        </div>
        <span>retailforge.desktop · tauri v2</span>
        <span>↗</span>
      </div>

      {/* Simulated POS Dashboard */}
      <div className="my-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] tracking-[0.18em] uppercase text-[#e0a96d]">
              OFFLINE-FIRST · SQLITE
            </span>
            <h4 className="mt-1 font-serif text-2xl text-[#f3efe6]">
              Smart Retail POS &amp; Inventory
            </h4>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e0a96d]/40 bg-[#e0a96d]/10 px-3 py-1 text-[10px] font-medium text-[#e0a96d]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e0a96d] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e0a96d]" />
            </span>
            AI Stocking Active
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
            <span className="block text-[9px] uppercase tracking-wider text-zinc-500">
              Daily Billing
            </span>
            <span className="mt-1 block text-sm font-semibold text-zinc-100">
              ₹48,920
            </span>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
            <span className="block text-[9px] uppercase tracking-wider text-zinc-500">
              SKU Sync
            </span>
            <span className="mt-1 block text-sm font-semibold text-[#e0a96d]">
              0ms Local
            </span>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
            <span className="block text-[9px] uppercase tracking-wider text-zinc-500">
              Loyalty
            </span>
            <span className="mt-1 block text-sm font-semibold text-zinc-100">
              1,240+
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 text-[10px] tracking-[0.16em] uppercase text-zinc-500">
        <span>TAURI V2 (RUST) · REACT 19</span>
        <span>DESKTOP APPLICATION</span>
      </div>
    </div>
  );
}

function ProjectBrowserPreview({
  domain,
  footerLeft,
  footerRight,
  imageSrc,
  alt,
}: {
  domain: string;
  footerLeft: string;
  footerRight: string;
  imageSrc: string;
  alt: string;
}) {
  return (
    <div className="relative flex h-[300px] flex-col justify-between overflow-hidden bg-[#0a0a0d] p-4 sm:h-[320px] sm:p-5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5 text-[10px] tracking-[0.16em] uppercase text-zinc-500">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-[#e0a96d]/70" />
        </div>
        <span>{domain}</span>
        <span>↗</span>
      </div>

      <div className="relative my-3 flex-1 overflow-hidden rounded-lg border border-white/[0.08] bg-[#050507]">
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 92vw, 44vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 text-[10px] tracking-[0.16em] uppercase text-zinc-500">
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const { work } = portfolioData;
  const [expandedDetail, setExpandedDetail] = useState(false);

  const [firstProject, secondProject, thirdProject] = work.featured;

  return (
    <section
      id="work"
      className="relative border-b border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500 sm:text-[11px]">
          <span className="text-[#e0a96d]">{work.sectionNumber}</span>
          <span>{work.sectionTag}</span>
        </div>

        {/* Editorial Split Header (Screenshot 3) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-14 lg:flex-row lg:items-end"
        >
          <h2 className="font-serif text-5xl leading-[0.96] font-normal tracking-[-0.02em] text-[#f3efe6] sm:text-7xl">
            {work.titlePrefix}
            <br />
            <span className="italic">{work.titleItalic}</span>
          </h2>
          <p className="max-w-xs text-sm leading-relaxed text-zinc-400 lg:text-right">
            {work.subtitle}
          </p>
        </motion.div>

        {/* Project 01: Full-Width Featured Split (Screenshot 3) */}
        {firstProject && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="grid gap-10 border-b border-white/[0.08] py-14 lg:grid-cols-12 lg:items-center lg:gap-14"
          >
            <a
              href={firstProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden border border-white/10 transition-colors hover:border-[#e0a96d]/50 lg:col-span-6"
            >
              <RetailForgeMockup />
              <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#030303]/80 text-[#f3efe6] backdrop-blur-md transition-all group-hover:border-[#e0a96d] group-hover:bg-[#e0a96d] group-hover:text-[#030303]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <div className="lg:col-span-6">
              <div className="flex items-baseline gap-5">
                <span className="text-xs font-medium text-zinc-500">
                  {firstProject.number}
                </span>
                <div>
                  <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-400">
                    {firstProject.category}
                  </span>
                  <h3 className="mt-2 font-serif text-4xl tracking-tight text-[#f3efe6] sm:text-5xl">
                    {firstProject.title} —{" "}
                    <span className="italic text-zinc-300">
                      {firstProject.subtitle}
                    </span>
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {firstProject.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {firstProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {firstProject.githubUrl && (
                    <a
                      href={firstProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-xs font-medium text-[#f3efe6] transition-colors hover:border-[#e0a96d] hover:text-[#e0a96d]"
                    >
                      <span>Explore on GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Projects 02 & 03: Side-by-Side 2-Column Editorial Grid (Screenshot 4) */}
        <div className="grid gap-12 border-b border-white/[0.08] py-14 lg:grid-cols-2 lg:gap-10">
          {[
            {
              project: secondProject,
              mockup: (
                <ProjectBrowserPreview
                  domain="sparkai.flask.app"
                  footerLeft="FLASK · SCIKIT-LEARN · REPORTLAB"
                  footerRight="0.81 R² · 85.7% ACC"
                  imageSrc="/images/projects/sparkai.png"
                  alt="SparkAI Student Performance Prediction Platform"
                />
              ),
            },
            {
              project: thirdProject,
              mockup: (
                <ProjectBrowserPreview
                  domain="chat-buddy-ai · groq llama 3.1"
                  footerLeft="REACT 18 · KATEX · SSE STREAMING"
                  footerRight="AI CHATBOT"
                  imageSrc="/images/projects/chat-buddy-ai.png"
                  alt="Chat Buddy AI Chatbot Application"
                />
              ),
            },
          ].map(
            ({ project, mockup }) =>
              project && (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65 }}
                  className="flex flex-col"
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden border border-white/10 transition-colors hover:border-[#e0a96d]/50"
                  >
                    {mockup}
                    <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#030303]/80 text-[#f3efe6] backdrop-blur-md transition-all group-hover:border-[#e0a96d] group-hover:bg-[#e0a96d] group-hover:text-[#030303]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>

                  <div className="mt-6 flex items-baseline gap-5">
                    <span className="text-xs font-medium text-zinc-500">
                      {project.number}
                    </span>
                    <div>
                      <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-400">
                        {project.category}
                      </span>
                      <h3 className="mt-1.5 font-serif text-3xl tracking-tight text-[#f3efe6] sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-xs font-medium text-[#f3efe6] transition-colors hover:border-[#e0a96d] hover:text-[#e0a96d]"
                        >
                          <span>Explore on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              )
          )}
        </div>

        {/* More Ways I Build — Clean Editorial Rows (Screenshot 4) */}
        <div className="pt-14">
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500">
            MORE WAYS I BUILD
          </span>

          <div className="mt-6 divide-y divide-white/[0.08] border-b border-white/[0.08]">
            {work.moreProjects.map((item) => (
              <a
                key={item.number}
                href={item.githubUrl || "#experience"}
                target={item.githubUrl ? "_blank" : undefined}
                rel={item.githubUrl ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-white/[0.015]"
              >
                <div>
                  <span className="block text-[10px] font-medium tracking-[0.18em] uppercase text-zinc-500">
                    {item.number} / {item.category}
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <h4 className="font-serif text-2xl tracking-tight text-[#f3efe6] transition-colors group-hover:text-[#e0a96d] sm:text-4xl">
                      {item.title}
                    </h4>
                    <span className="rounded-full border border-[#e0a96d]/35 px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase text-[#e0a96d]">
                      {item.tech[0]}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e0a96d]" />
              </a>
            ))}

            {/* Expandable Architecture Notes Row */}
            <div>
              <button
                onClick={() => setExpandedDetail((prev) => !prev)}
                aria-expanded={expandedDetail}
                className="flex w-full items-center justify-between py-5 text-left text-xs font-medium tracking-wide text-zinc-300 transition-colors hover:text-[#e0a96d]"
              >
                <span>Inside the additional builds &amp; architecture</span>
                {expandedDetail ? (
                  <Minus className="h-4 w-4 text-[#e0a96d]" />
                ) : (
                  <Plus className="h-4 w-4 text-zinc-400" />
                )}
              </button>

              <AnimatePresence>
                {expandedDetail && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-8 pt-2 md:grid-cols-3">
                      {work.moreProjects.map((item) => (
                        <div
                          key={item.number}
                          className="border-l border-[#e0a96d]/40 pl-4"
                        >
                          <p className="text-xs leading-relaxed text-zinc-400">
                            {item.description}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.tech.map((t) => (
                              <span
                                key={t}
                                className="text-[10px] tracking-wider uppercase text-zinc-500"
                              >
                                {t} ·
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
