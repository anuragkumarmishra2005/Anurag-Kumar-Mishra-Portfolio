"use client";

import { useMotion } from "@/context/MotionContext";

export default function MotionToggle() {
  const { motionEnabled, toggleMotion } = useMotion();

  return (
    <button
      onClick={toggleMotion}
      aria-pressed={!motionEnabled}
      aria-label={
        motionEnabled
          ? "Motion on — click to pause animations"
          : "Motion off — click to enable animations"
      }
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-[rgba(20,20,20,0.85)] px-3.5 py-2 font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#F4F1EA] backdrop-blur-md transition-all hover:border-[#E8744A]/60"
    >
      <span className="text-[#E8744A]">
        {motionEnabled ? "▮▮" : "▶"}
      </span>
      <span>{motionEnabled ? "MOTION ON" : "MOTION OFF"}</span>
    </button>
  );
}
