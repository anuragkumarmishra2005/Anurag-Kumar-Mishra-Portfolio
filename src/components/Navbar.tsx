"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import { useMotion } from "@/context/MotionContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.header
      initial={motionEnabled ? { opacity: 0, y: -16 } : { opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-6 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <div
        className={`mx-auto flex max-w-[1120px] items-center justify-between rounded-full border border-white/10 px-5 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-7 ${
          scrolled
            ? "bg-[rgba(20,20,20,0.85)] shadow-2xl shadow-black/70"
            : "bg-[rgba(20,20,20,0.7)]"
        }`}
      >
        {/* Left: Editorial Serif Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl tracking-[-0.03em] text-[#F4F1EA] transition-opacity hover:opacity-80 sm:text-2xl"
        >
          {portfolioData.personal.fullName}
        </a>

        {/* Right: Links + Let's talk Pill */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {portfolioData.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-[#8a8a8a] transition-colors hover:text-[#F4F1EA]"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-medium text-[#F4F1EA] transition-all hover:-translate-y-0.5 hover:border-[#E8744A]/60 hover:bg-[#E8744A] hover:text-[#050505]"
          >
            <span>Let’s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F1EA] md:hidden"
        >
          <span>{mobileOpen ? "Close" : "Menu"}</span>
          {mobileOpen ? (
            <X className="h-3.5 w-3.5 text-[#E8744A]" />
          ) : (
            <Menu className="h-3.5 w-3.5 text-[#F4F1EA]" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1120px] overflow-hidden rounded-3xl border border-white/10 bg-[rgba(20,20,20,0.95)] p-5 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {portfolioData.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className="flex items-center justify-between border-b border-white/[0.06] py-3 text-sm font-medium text-[#F4F1EA] hover:text-[#E8744A]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8a8a8a]" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMobile}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#E8744A] px-5 py-3 text-sm font-semibold text-[#050505]"
              >
                <span>Let’s talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
