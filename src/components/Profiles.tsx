"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, Code2, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export default function Profiles() {
  const { achievements } = portfolioData;

  return (
    <section className="relative border-b border-white/[0.08] bg-[#050507] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500 sm:text-[11px]">
          <span className="text-[#e0a96d]">{achievements.sectionNumber}</span>
          <span>{achievements.sectionTag}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14"
        >
          <h2 className="font-serif text-5xl leading-[0.98] font-normal tracking-[-0.02em] text-[#f3efe6] sm:text-6xl">
            {achievements.titlePrefix}{" "}
            <span className="italic text-[#e0a96d]">
              {achievements.titleItalic}
            </span>
          </h2>
        </motion.div>

        {/* Certifications & Hackathons */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {achievements.items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#09090b] p-6 transition-colors hover:border-white/20"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e0a96d]/30 bg-[#e0a96d]/10 text-[#e0a96d]">
                    {item.type === "hackathon" ? (
                      <Trophy className="h-4 w-4" />
                    ) : (
                      <Award className="h-4 w-4" />
                    )}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-zinc-500">
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#e0a96d]">
                  {item.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coding Profiles Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {achievements.profiles.map((profile, idx) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#08080a] p-6 transition-all hover:border-[#e0a96d]/50 hover:bg-[#0c0c0f]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-zinc-300">
                    <Code2 className="h-3 w-3 text-[#e0a96d]" />
                    {profile.badge}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e0a96d]" />
                </div>

                <h3 className="mt-5 text-2xl font-semibold text-zinc-100 group-hover:text-[#e0a96d] transition-colors">
                  {profile.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-zinc-500">
                  {profile.handle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {profile.tagline}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
