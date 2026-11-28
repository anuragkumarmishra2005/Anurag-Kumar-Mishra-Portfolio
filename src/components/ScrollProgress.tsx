"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useMotion } from "@/context/MotionContext";

export default function ScrollProgress() {
  const { motionEnabled } = useMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  if (!motionEnabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#E8744A]/60 via-[#E8744A] to-[#F4F1EA]"
      style={{ scaleX }}
    />
  );
}
