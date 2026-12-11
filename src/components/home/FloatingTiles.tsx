"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { FLOATING_TILES_SKILLS } from "@/data/skills";
import { cn } from "@/lib/utils";

const TILE_LAYOUTS = [
  { desktopPos: "lg:top-6 lg:left-[4%]", size: "px-5 py-3.5 text-sm sm:text-base", depth: 1.2 },
  { desktopPos: "lg:top-14 lg:right-[8%]", size: "px-5 py-3 text-sm", depth: 0.9 },
  { desktopPos: "lg:top-[30%] lg:left-[1%]", size: "px-6 py-4 text-base", depth: 1.4 },
  { desktopPos: "lg:top-[28%] lg:right-[2%]", size: "px-5 py-3.5 text-sm sm:text-base", depth: 1.1 },
  { desktopPos: "lg:bottom-[26%] lg:left-[5%]", size: "px-5 py-3 text-sm", depth: 1.0 },
  { desktopPos: "lg:bottom-[24%] lg:right-[6%]", size: "px-6 py-4 text-base", depth: 1.3 },
  { desktopPos: "lg:bottom-6 lg:left-[15%]", size: "px-5 py-3.5 text-sm", depth: 0.85 },
  { desktopPos: "lg:bottom-8 lg:right-[16%]", size: "px-5 py-3.5 text-sm", depth: 1.15 },
  { desktopPos: "lg:top-4 lg:left-[38%]", size: "px-6 py-3 text-sm sm:text-base", depth: 1.25 },
  { desktopPos: "lg:bottom-3 lg:left-[42%]", size: "px-6 py-3.5 text-sm sm:text-base", depth: 1.05 },
];

export default function FloatingTiles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 28);
    mouseY.set(ny * 22);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="floating-tiles"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-t border-[#292929]/70 bg-[#080808] py-24 sm:py-28 lg:py-36"
    >
      {/* Ambient radial orange spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B2C]/14 blur-[110px] sm:h-[520px] sm:w-[520px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[420px] flex-col items-center justify-center lg:min-h-[540px]">
          {/* Central Heading */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative z-10 mx-auto max-w-2xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#FF8A45]">
              Core Capabilities
            </span>
            <h2 className="mt-4 text-[clamp(1.6rem,3.4vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F5]">
              WHERE <span className="text-[#FF6B2C]">CREATIVITY</span> MEETS{" "}
              <span className="text-[#FF8A45]">STRATEGY</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
              Every discipline works together, from creative hooks and brand
              storytelling to targeted ads, SEO, and conversion-ready websites.
            </p>
          </motion.div>

          {/* Desktop Floating Tiles (positioned around central heading) */}
          <div className="mt-10 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-0 lg:block">
            {FLOATING_TILES_SKILLS.map((tile, idx) => {
              const layout = TILE_LAYOUTS[idx];
              return (
                <FloatingTileCard
                  key={tile.label}
                  label={tile.label}
                  accent={tile.accent}
                  desktopPos={layout.desktopPos}
                  size={layout.size}
                  depth={layout.depth}
                  index={idx}
                  smoothX={smoothX}
                  smoothY={smoothY}
                  reduced={Boolean(prefersReducedMotion)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingTileCard({
  label,
  accent,
  desktopPos,
  size,
  depth,
  index,
  smoothX,
  smoothY,
  reduced,
}: {
  label: string;
  accent: boolean;
  desktopPos: string;
  size: string;
  depth: number;
  index: number;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
  reduced: boolean;
}) {
  const tx = useTransform(smoothX, (v) => v * depth);
  const ty = useTransform(smoothY, (v) => v * depth);

  return (
    <motion.div
      style={reduced ? undefined : { x: tx, y: ty }}
      initial={reduced ? undefined : { opacity: 0, y: 18 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      className={cn("lg:absolute", desktopPos)}
    >
      <motion.div
        animate={
          reduced
            ? undefined
            : {
                y: [0, index % 2 === 0 ? -7 : 7, 0],
              }
        }
        transition={{
          duration: 4.2 + (index % 3) * 0.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.25,
        }}
        whileHover={reduced ? undefined : { scale: 1.06, y: -4 }}
        className={cn(
          "flex items-center justify-center rounded-2xl border backdrop-blur-md transition-colors duration-300 cursor-default text-center font-medium shadow-lg",
          size,
          accent
            ? "border-[#FF6B2C]/45 bg-[#171717]/90 text-[#F5F5F5] shadow-[0_0_24px_rgba(255,107,44,0.16)] hover:border-[#FF6B2C] hover:bg-[#FF6B2C]/15"
            : "border-[#292929] bg-[#171717]/80 text-[#F5F5F5] hover:border-[#FF6B2C]/60 hover:text-[#FF8A45]"
        )}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B2C]" />
        <span>{label}</span>
      </motion.div>
    </motion.div>
  );
}
