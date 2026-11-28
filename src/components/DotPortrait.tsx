"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMotion } from "@/context/MotionContext";

interface SampledDot {
  x: number;
  y: number;
  baseRadius: number;
  lum: number;
  rimWeight: number;
  phase: number;
}

export default function DotPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionEnabled } = useMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);

  // Gentle mouse parallax (paused when Motion is Off)
  useEffect(() => {
    if (!motionEnabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx * -8, y: ny * -6 });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [motionEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let time = 0;
    let isCancelled = false;

    const width = 480;
    const height = 490;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const img = new window.Image();
    img.src = "/anurag.png";
    img.onload = () => {
      if (isCancelled) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const scale = Math.max(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const drawX = (width - drawW) / 2;
      const drawY = 0;
      offCtx.drawImage(img, drawX, drawY, drawW, drawH);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const cell = 3.5;
      const dots: SampledDot[] = [];

      for (let y = 0; y < height; y += cell) {
        for (let x = 0; x < width; x += cell) {
          const px = Math.floor(x);
          const py = Math.floor(y);
          const idx = (py * width + px) * 4;
          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];
          const a = imageData[idx + 3];

          // Skip transparent pixels (alpha < 40)
          if (a < 40) continue;

          // Skip very dark pixels (luminance < 25 on 0-255 scale)
          const lum255 = 0.299 * r + 0.587 * g + 0.114 * b;
          if (lum255 < 25) continue;

          const lum = lum255 / 255;
          const rightSide = Math.max(0, (x - width * 0.55) / (width * 0.42));
          const baseRadius = 0.4 + lum * 1.25;
          const rimWeight = Math.min(1, rightSide * lum * 0.75);

          dots.push({
            x,
            y,
            baseRadius,
            lum,
            rimWeight,
            phase: x * 0.045 + y * 0.035,
          });
        }
      }

      setLoaded(true);

      const render = () => {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const shimmer = motionEnabled
            ? 0.86 + 0.14 * Math.sin(time * 2.0 + d.phase)
            : 1.0;

          const radius = d.baseRadius * shimmer;
          const alpha = Math.min(0.95, (0.2 + d.lum * 0.75) * shimmer);

          // Off-white (#F4F1EA) blended with subtle warm orange rim-light (#E8744A)
          const rCol = Math.round(244 * (1 - d.rimWeight) + 232 * d.rimWeight);
          const gCol = Math.round(241 * (1 - d.rimWeight) + 116 * d.rimWeight);
          const bCol = Math.round(234 * (1 - d.rimWeight) + 74 * d.rimWeight);

          ctx.beginPath();
          ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(2)})`;
          ctx.fill();
        }

        if (motionEnabled) {
          time += 0.025;
          animId = requestAnimationFrame(render);
        }
      };

      render();
    };

    return () => {
      isCancelled = true;
      if (animId) cancelAnimationFrame(animId);
    };
  }, [motionEnabled]);

  const activeX = motionEnabled ? parallax.x : 0;
  const activeY = motionEnabled ? parallax.y : 0;

  return (
    <motion.div
      initial={motionEnabled ? { opacity: 0, filter: "blur(10px)" } : { opacity: 1 }}
      animate={{ opacity: loaded ? 1 : 0, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transform: `translate3d(${activeX}px, ${activeY}px, 0)`,
        transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
        maskImage:
          "radial-gradient(ellipse 72% 76% at 50% 44%, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 95%), linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 72% 76% at 50% 44%, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 95%), linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
      className="pointer-events-none relative flex items-center justify-center select-none"
    >
      {/* Faint Warm Orange Rim-Light (#E8744A at low opacity) on Right Edge of Hair & Shoulder */}
      <div
        aria-hidden="true"
        className="absolute top-[18%] left-[58%] h-[250px] w-[190px] -translate-x-1/2 rounded-full bg-[#E8744A]/[0.12] blur-[75px]"
      />

      <canvas
        ref={canvasRef}
        aria-label="Dot-matrix portrait of Anurag Mishra"
        className="relative z-10 h-[300px] w-[294px] sm:h-[380px] sm:w-[372px] lg:h-[440px] lg:w-[430px] xl:h-[490px] xl:w-[480px]"
      />
    </motion.div>
  );
}
