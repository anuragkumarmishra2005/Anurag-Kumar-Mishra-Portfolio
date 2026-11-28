"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useMotion } from "@/context/MotionContext";

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let time = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 480;
    const height = 520;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const cx = width / 2;
    const cy = height * 0.48;
    const chars = ["0", "1", "·", ":", "+"];

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "600 9px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const step = 11;
      for (let y = 70; y < height - 90; y += step) {
        for (let x = 110; x < width - 110; x += step) {
          const dx = (x - cx) / 115;
          const dy = (y - cy) / 145;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 1.0) {
            const fade = Math.pow(1 - dist, 1.35);
            const flicker = motionEnabled
              ? 0.5 + 0.5 * Math.sin(time * 2.2 + x * 0.13 + y * 0.17)
              : 0.6;
            const alpha = fade * flicker * 0.34;
            if (alpha > 0.04) {
              const charIdx = Math.abs(Math.floor((x + y + (motionEnabled ? time * 12 : 0)) / 13)) % chars.length;
              ctx.fillStyle = `rgba(243, 239, 230, ${alpha.toFixed(2)})`;
              ctx.fillText(chars[charIdx], x, y);
            }
          }
        }
      }

      if (motionEnabled) {
        time += 0.025;
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [motionEnabled]);

  return (
    <div className="pointer-events-none relative flex items-center justify-center select-none">
      {/* Warm Golden Rim-Light Glow Behind Portrait */}
      <div
        aria-hidden="true"
        className="absolute top-[12%] left-[52%] h-[300px] w-[260px] -translate-x-1/2 rounded-full bg-[#e0a96d]/[0.18] blur-[80px]"
      />

      {/* Processed Monochrome Portrait */}
      <Image
        src="/images/anurag-portrait.png"
        alt="Anurag Kumar Mishra"
        width={480}
        height={500}
        priority
        className="relative z-0 h-[370px] w-auto object-contain opacity-90 sm:h-[460px] md:h-[510px]"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
        }}
      />

      {/* Subtle Digital Matrix Overlay Across Portrait */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-10 m-auto h-[370px] w-[340px] mix-blend-screen sm:h-[460px] sm:w-[430px] md:h-[510px] md:w-[470px]"
      />
    </div>
  );
}
