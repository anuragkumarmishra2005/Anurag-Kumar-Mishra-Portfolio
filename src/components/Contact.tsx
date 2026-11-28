"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export default function Contact() {
  const { contact, personal, socials } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const formatter = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setIstTime(formatter.format(new Date()));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName.trim()
        ? `Portfolio Inquiry from ${senderName.trim()}`
        : "Portfolio Inquiry"
    );
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-[-160px] left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#e0a96d]/[0.08] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-500 sm:text-[11px]">
          <span className="text-[#e0a96d]">{contact.sectionNumber}</span>
          <span>LET’S BUILD TOGETHER</span>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <h2 className="font-serif text-5xl leading-[0.98] font-normal tracking-[-0.02em] text-[#f3efe6] sm:text-7xl">
              {contact.titlePrefix}
              <br />
              <span className="italic text-[#e0a96d]">
                {contact.titleItalic}
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {contact.subtitle}
            </p>

            {/* Primary Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${personal.email}`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#e0a96d] px-6 py-3.5 text-sm font-semibold text-[#030303] transition-all hover:bg-zinc-100"
              >
                <Mail className="h-4 w-4" />
                <span>{personal.email}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-xs font-medium tracking-wider uppercase text-zinc-200 transition-all hover:border-[#e0a96d]/60 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#e0a96d]" />
                    <span className="text-[#e0a96d]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href="/Anurag_Kumar_Mishra_Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-5 py-3.5 text-xs font-medium tracking-wider uppercase text-zinc-200 transition-all hover:border-[#e0a96d]/60 hover:text-[#e0a96d]"
              >
                <FileDown className="h-3.5 w-3.5 text-[#e0a96d]" />
                <span>Resume PDF</span>
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-5 py-3.5 text-sm font-medium text-zinc-200 transition-all hover:border-[#e0a96d]/60 hover:text-[#e0a96d]"
              >
                <span>{contact.ctaLinkedIn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Direct Metadata Strip */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.08] pt-8 text-xs text-zinc-400">
              <a
                href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#e0a96d]"
              >
                <Phone className="h-3.5 w-3.5 text-[#e0a96d]" />
                <span>{personal.phone}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#e0a96d]" />
                <span>{personal.location}</span>
              </span>
              {istTime && (
                <span className="font-mono text-zinc-500">
                  LOCAL TIME (IST):{" "}
                  <span className="text-zinc-300">{istTime}</span>
                </span>
              )}
            </div>
          </motion.div>

          {/* Right Quick Message Form */}
          <motion.form
            onSubmit={handleQuickSend}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="rounded-3xl border border-white/[0.08] bg-[#08080a] p-6 sm:p-8 lg:col-span-5"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e0a96d]">
              QUICK NOTE
            </span>
            <h3 className="mt-2 font-serif text-2xl text-[#f3efe6]">
              Send a direct message
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="sender-name"
                  className="block text-xs font-medium text-zinc-400"
                >
                  Your name
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Recruiter / Founder / Collaborator"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e0a96d]/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="sender-message"
                  className="block text-xs font-medium text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="sender-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e0a96d]/60 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-zinc-100 transition-all hover:border-[#e0a96d] hover:bg-[#e0a96d] hover:text-[#030303]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Open in Email Client</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
