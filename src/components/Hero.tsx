"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { portfolioData, StatItem } from "@/data/portfolio-data";
import { profile } from "@/lib/profile";
import { useMotion } from "@/context/MotionContext";
import DotPortrait from "@/components/DotPortrait";

function AnimatedCounter({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { motionEnabled } = useMotion();
  const [count, setCount] = useState(motionEnabled ? 0 : stat.value);

  useEffect(() => {
    if (!motionEnabled || !inView) return;

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      start = Math.round(eased * stat.value);
      setCount(start);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [inView, stat.value, motionEnabled]);

  const displayCount = motionEnabled ? count : stat.value;

  return (
    <div ref={ref} className="py-6 sm:py-8">
      <div className="flex items-baseline gap-0.5">
        <span className="font-serif text-5xl tracking-[-0.03em] text-[#F4F1EA] sm:text-6xl">
          {displayCount}
        </span>
        <span className="editorial-italic text-4xl text-[#E8744A] sm:text-5xl">
          {stat.suffix}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium text-[#F4F1EA]">{stat.label}</p>
      <p className="mt-0.5 text-xs text-[#8a8a8a]">{stat.sublabel}</p>
    </div>
  );
}

export default function Hero() {
  const { hero } = portfolioData;
  const { motionEnabled } = useMotion();

  return (
    <>
      <section
        id="top"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] pt-24 pb-7 sm:pt-28 sm:pb-9"
      >
        {/* Faint Vertical Grid Lines across full viewport (4 columns desktop, 2 columns mobile, 4% white) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid w-full grid-cols-2 px-6 sm:px-10 md:grid-cols-4 lg:px-14"
        >
          <div className="border-l border-white/[0.04]" />
          <div className="hidden border-l border-white/[0.04] md:block" />
          <div className="hidden border-l border-white/[0.04] md:block" />
          <div className="border-x border-white/[0.04]" />
        </div>

        {/* Top Corners Strip */}
        <motion.div
          initial={motionEnabled ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative z-20 flex w-full items-center justify-between px-6 sm:px-10 lg:px-14"
        >
          <span className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8a8a8a]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8744A] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E8744A]" />
            </span>
            <span>{profile.roleLine}</span>
          </span>
          <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8a8a8a] sm:inline">
            {profile.locationTag}
          </span>
        </motion.div>

        {/* Main Centerpiece Area */}
        <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-14">
          {/* Left Side Vertically Centered "01 / PRESENCE" Block (Hidden on mobile) */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="absolute left-6 top-1/2 hidden -translate-y-1/2 flex-col items-start pl-5 text-left md:flex sm:left-10 lg:left-14"
          >
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E8744A]">
              {profile.presenceLabel}
            </span>
            <Plus className="my-4 h-3.5 w-3.5 text-[#E8744A]" />
            <div className="space-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8a8a8a]">
              {profile.focusAreas.map((area) => (
                <p key={area}>{area}</p>
              ))}
            </div>
          </motion.div>

          {/* Center Portrait Sitting Behind Name */}
          <div className="relative flex w-full max-w-[1216px] flex-col items-center justify-center">
            <div className="relative -mb-16 sm:-mb-24 lg:-mb-28">
              <DotPortrait />
            </div>

            {/* Tiny Mono Label Centered Above Name */}
            <motion.span
              initial={motionEnabled ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="relative z-20 mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F4F1EA]/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-[10.5px]"
            >
              {profile.kicker}
            </motion.span>

            {/* HUGE Editorial Name Overlapping Portrait Chest (Mask Reveal) */}
            <div className="relative z-20 overflow-hidden">
              <motion.h1
                initial={motionEnabled ? { y: "100%", opacity: 0 } : { y: 0, opacity: 1 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[10vw] leading-[0.9] font-normal tracking-[-0.03em] text-[#F4F1EA] whitespace-nowrap sm:text-[clamp(48px,8.2vw,144px)]"
              >
                {profile.firstName}{" "}
                <span className="italic">{profile.lastName}</span>
              </motion.h1>
            </div>

            {/* Centered Tagline */}
            <motion.p
              initial={motionEnabled ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="relative z-20 mt-4 max-w-xl text-base leading-relaxed text-[#F4F1EA]/85 sm:mt-5 sm:text-[19px]"
            >
              {profile.tagline}
            </motion.p>

            {/* Dual CTAs (Stacked on mobile, side-by-side on desktop) */}
            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="relative z-20 mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-xs font-medium tracking-wide text-[#F4F1EA] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#E8744A] hover:bg-[#E8744A] hover:text-[#050505]"
              >
                <span>{profile.ctas.primary}</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-xs font-medium tracking-wide text-[#F4F1EA]/85 transition-all hover:-translate-y-0.5 hover:border-[#E8744A] hover:text-[#E8744A]"
              >
                <span>{profile.ctas.secondary}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar Across Hero */}
        <motion.div
          initial={motionEnabled ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="relative z-20 flex w-full flex-wrap items-center justify-between gap-4 px-6 pt-4 pr-36 sm:px-10 sm:pr-44 lg:px-14 lg:pr-48"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8a8a8a] transition-colors hover:text-[#E8744A]"
          >
            <span className="h-4 w-[1px] bg-[#E8744A]" />
            <span>{profile.scrollLabel}</span>
            <motion.span
              animate={motionEnabled ? { y: [0, 3, 0] } : { y: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <ArrowDown className="h-3 w-3" />
            </motion.span>
          </a>

          <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8a8a8a] lg:inline">
            {profile.educationLine}
          </span>

          <a
            href="#work"
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#8a8a8a] transition-colors hover:text-[#E8744A]"
          >
            <span>{profile.explorationLabel}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </motion.div>
      </section>

      {/* Proof Strip (Stat Counters) */}
      <section
        aria-label="Key milestones"
        className="border-y border-white/[0.08] bg-[#070709]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/[0.08] px-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-8">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="sm:px-6 first:sm:pl-0">
              <AnimatedCounter stat={stat} />
            </div>
          ))}
          <a
            href="#work"
            className="group flex items-center justify-between py-6 text-left transition-colors hover:text-[#E8744A] sm:px-6 sm:py-8"
          >
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#F4F1EA]/80 group-hover:text-[#E8744A]">
              THE WORK.
              <br />
              THE REAL-WORLD IMPACT.
            </span>
            <ArrowUpRight className="h-5 w-5 text-[#8a8a8a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8744A]" />
          </a>
        </div>
      </section>
    </>
  );
}
