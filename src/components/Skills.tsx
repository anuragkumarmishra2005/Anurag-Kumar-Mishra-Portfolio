"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio-data";

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="relative border-b border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500 sm:text-[11px]">
          <span className="text-[#e0a96d]">{skills.sectionNumber}</span>
          <span>{skills.sectionTag}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14"
        >
          <h2 className="font-serif text-5xl leading-[0.98] font-normal tracking-[-0.02em] text-[#f3efe6] sm:text-6xl">
            {skills.titlePrefix}{" "}
            <span className="italic text-[#e0a96d]">
              {skills.titleItalic}
            </span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skills.groups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: groupIdx * 0.08 }}
              className={`rounded-3xl border border-white/[0.08] bg-[#08080a] p-6 sm:p-8 ${
                groupIdx === skills.groups.length - 1 &&
                skills.groups.length % 2 === 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div className="border-b border-white/[0.08] pb-4">
                <h3 className="text-xl font-semibold text-zinc-100">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  {group.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.items.map((skill, idx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: groupIdx * 0.05 + idx * 0.03,
                    }}
                    whileHover={{ y: -2 }}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#e0a96d]/60 hover:bg-[#e0a96d]/[0.08] hover:text-[#e0a96d]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
