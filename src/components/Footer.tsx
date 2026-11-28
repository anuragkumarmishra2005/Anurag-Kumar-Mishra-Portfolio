"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export default function Footer() {
  const { personal, socials } = portfolioData;

  const links = [
    { label: "GitHub", href: socials.github },
    { label: "LinkedIn", href: socials.linkedin },
    { label: "LeetCode", href: socials.leetcode },
    { label: "GeeksforGeeks", href: socials.geeksforgeeks },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#030303] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-200">
            {personal.fullName}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            © 2026 · Crafted in {personal.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium tracking-wider uppercase text-zinc-400 transition-colors hover:text-[#e0a96d]"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-2 text-[11px] font-medium tracking-wider uppercase text-zinc-300 transition-all hover:border-[#e0a96d]/60 hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3 text-[#e0a96d]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
