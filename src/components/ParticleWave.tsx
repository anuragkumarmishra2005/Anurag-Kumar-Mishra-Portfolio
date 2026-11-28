"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/context/MotionContext";

interface ParticleWaveProps {
  mode: "build" | "learn" | "solve";
}

export default function ParticleWave({ mode }: ParticleWaveProps) {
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
    const width = 460;
    const height = 320;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const cols = 34;
    const rows = 24;
    const spacingX = 10.5;
    const spacingY = 10.5;
    const offsetX = (width - (cols - 1) * spacingX) / 2;
    const offsetY = (height - (rows - 1) * spacingY) / 2;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const normX = c / cols - 0.5;
          const normY = r / rows - 0.5;
          const dist = Math.sqrt(normX * normX + normY * normY);

          let dz = 0;
          if (mode === "build") {
            dz =
              Math.sin(c * 0.28 + time) * 8 +
              Math.cos(r * 0.32 + time * 0.8) * 6;
          } else if (mode === "learn") {
            dz = Math.sin(dist * 14 - time * 1.6) * 11;
          } else {
            dz =
              Math.sin((c + r) * 0.35 + time * 1.2) * 7 +
              Math.cos((c - r) * 0.35 - time) * 5;
          }

          const x = offsetX + c * spacingX + dz * 0.25;
          const y = offsetY + r * spacingY + dz * 0.65;

          const edgeFade =
            Math.max(0, 1 - Math.abs(normX) * 1.75) *
            Math.max(0, 1 - Math.abs(normY) * 1.75);
          const alpha = Math.min(0.9, Math.max(0.08, edgeFade * 0.85 + dz * 0.02));
          const radius = Math.max(0.7, 1.15 + dz * 0.03);

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224, 169, 109, ${alpha.toFixed(2)})`;
          ctx.fill();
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
  }, [mode, motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-[260px] w-full max-w-[440px] object-contain sm:h-[300px]"
    />
  );
}
