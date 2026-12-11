"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { SITE_CONFIG } from "@/lib/utils";

export default function LanyardTag() {
  const prefersReducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const springX = useSpring(dragX, { stiffness: 220, damping: 16, mass: 0.9 });
  const springY = useSpring(dragY, { stiffness: 220, damping: 16, mass: 0.9 });

  // Pendulum tilt coupled to horizontal displacement
  const rotateZ = useTransform(springX, [-160, 0, 160], [16, 0, -16]);
  const rotateY = useTransform(springX, [-160, 0, 160], [-14, 0, 14]);
  const rotateX = useTransform(springY, [-60, 0, 60], [10, 0, -10]);

  // Dynamic SVG strap control point following the tag's top clip
  const strapPath = useTransform([springX, springY], ([x, y]) => {
    const cx = 120 + (Number(x) || 0) * 0.45;
    const endX = 120 + (Number(x) || 0);
    const endY = 136 + (Number(y) || 0) * 0.5;
    return `M 120 0 Q ${cx} ${Math.max(40, endY * 0.55)} ${endX} ${endY}`;
  });

  useEffect(() => {
    const timer = setTimeout(() => setHasEntered(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{ perspective: "1200px" }}
      className="relative flex w-full flex-col items-center justify-start select-none"
    >
      {/* Strong Radial Orange Backlight behind card so it pops off the dark canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[56%] left-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B2C]/30 blur-[88px] sm:h-[420px] sm:w-[420px]"
      />

      {/* Lanyard Strap SVG (explicit solid orange strokes for guaranteed rendering) */}
      <div className="relative z-10 h-24 w-[240px] overflow-visible sm:h-28 lg:h-32">
        <svg
          viewBox="0 0 240 140"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {/* Strap drop shadow */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="rgba(0,0,0,0.75)"
            strokeWidth="28"
            strokeLinecap="round"
            style={{ translateX: 4, translateY: 4 }}
          />
          {/* Main vibrant orange strap */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="#FF6B2C"
            strokeWidth="24"
            strokeLinecap="butt"
          />
          {/* Inner highlight stripe */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="#FF8A45"
            strokeWidth="12"
            strokeLinecap="butt"
            opacity={0.55}
          />
          {/* Subtle inner stitch lines */}
          <motion.path
            d={strapPath}
            fill="none"
            stroke="rgba(8,8,8,0.25)"
            strokeWidth="18"
            strokeDasharray="3 4"
          />
        </svg>

        {/* Repeating text label overlay on strap */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="pointer-events-none absolute inset-x-0 top-1.5 flex justify-center"
        >
          <span
            style={{ writingMode: "vertical-rl" }}
            className="rotate-180 text-[7px] font-bold tracking-[0.22em] text-[#080808]/90 uppercase"
          >
            FATHIMA RANNA • DIGITAL MARKETER •
          </span>
        </motion.div>
      </div>

      {/* Draggable / Swinging 3D Pop-Out ID Card Tag */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: -90, scale: 0.86, rotate: -6 }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : hasEntered
            ? {
                opacity: 1,
                y: [0, -7, 0],
                scale: 1,
                rotate: [0, 4.5, -3, 1.5, 0],
              }
            : {}
        }
        transition={{
          opacity: { duration: 0.45 },
          scale: { type: "spring", stiffness: 200, damping: 16 },
          y: {
            duration: 4.5,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          },
          rotate: { duration: 2.0, ease: "easeInOut" },
        }}
        drag={!prefersReducedMotion}
        dragConstraints={{ left: -90, right: 90, top: -25, bottom: 45 }}
        dragElastic={0.35}
        onDragEnd={() => {
          dragX.set(0);
          dragY.set(0);
        }}
        style={{
          x: dragX,
          y: dragY,
          rotateZ: prefersReducedMotion ? 0 : rotateZ,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          transformOrigin: "top center",
          transformStyle: "preserve-3d",
          touchAction: "pan-y",
        }}
        whileHover={
          prefersReducedMotion
            ? undefined
            : { scale: 1.045, y: -8 }
        }
        whileTap={prefersReducedMotion ? undefined : { cursor: "grabbing" }}
        className="group relative z-20 -mt-2 w-[238px] cursor-grab overflow-hidden rounded-[22px] border border-[#FF6B2C]/45 bg-[#151515]/95 p-3 ring-1 ring-white/15 shadow-[0_38px_95px_rgba(0,0,0,0.95),0_14px_45px_rgba(255,107,44,0.3)] backdrop-blur-xl transition-all duration-300 hover:border-[#FF8A45] hover:shadow-[0_48px_115px_rgba(0,0,0,0.98),0_20px_65px_rgba(255,107,44,0.48)] sm:w-[272px] lg:w-[290px]"
      >
        {/* Top Metal Clip & Slot + Mini Card Header */}
        <div className="relative z-10 mb-2.5 flex items-center justify-between px-1">
          <span className="text-[9px] font-semibold tracking-[0.18em] text-[#A1A1A1] uppercase">
            Portfolio
          </span>

          <div className="flex flex-col items-center">
            <div className="h-3 w-7 rounded-t-md border border-[#555] bg-gradient-to-b from-[#4a4a4a] to-[#1e1e1e] shadow-inner" />
            <div className="mt-0.5 h-1.5 w-10 rounded-full border border-[#292929] bg-[#080808]" />
          </div>

          <span className="text-[9px] font-semibold tracking-[0.16em] text-[#A1A1A1] uppercase">
            2026
          </span>
        </div>

        {/* Glass edge highlight & subtle orange bottom wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] bg-gradient-to-br from-white/15 via-transparent to-[#FF6B2C]/20 opacity-85"
        />

        {/* Upper 2/3: Photo on warm orange gradient panel */}
        <div className="relative aspect-[3/3.1] w-full overflow-hidden rounded-[16px] bg-gradient-to-b from-[#FF8A45] via-[#FF6B2C] to-[#C84712] shadow-inner">
          {/* Subtle inner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.32),transparent_68%)]"
          />
          <Image
            src="/images/fathima-hero.png"
            alt={SITE_CONFIG.heroAlt}
            fill
            priority
            sizes="(max-width: 640px) 238px, (max-width: 1024px) 272px, 290px"
            className="object-cover object-[50%_14%] scale-[1.18] brightness-[1.04] contrast-[1.05] transition-transform duration-500 group-hover:scale-[1.22]"
          />
          {/* Bottom vignette into card body */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#151515]/85 to-transparent"
          />
        </div>

        {/* Lower 1/3: Status pill, Name, Title & Barcode */}
        <div className="relative z-10 flex flex-col items-start px-1.5 pt-3.5 pb-1 text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B2C] px-2.5 py-0.5 text-[9px] font-bold tracking-[0.14em] text-[#080808] uppercase shadow-[0_0_16px_rgba(255,107,44,0.45)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#080808]" />
            Open for Projects
          </span>

          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-[28px] leading-none font-bold tracking-[0.14em] text-[#F5F5F5] sm:text-[32px]">
            RANNA
          </h2>
          <p className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-[#FF8A45] uppercase">
            Digital Marketer
          </p>

          {/* Bottom row: location + decorative barcode */}
          <div className="mt-4 flex w-full items-center justify-between border-t border-[#292929]/80 pt-2.5">
            <span className="text-[10px] font-medium tracking-wider text-[#A1A1A1]">
              Malappuram, Kerala
            </span>

            {/* Decorative barcode-style accent (purely decorative) */}
            <div
              aria-hidden="true"
              className="flex h-3.5 items-end gap-[2px] opacity-80"
            >
              {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1].map((w, idx) => (
                <span
                  key={idx}
                  style={{ width: `${w}px` }}
                  className="h-full rounded-[1px] bg-[#F5F5F5]/80"
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Drag Hint */}
      <p className="mt-2.5 text-[10px] font-medium tracking-[0.2em] text-[#A1A1A1]/75 uppercase">
        Drag to swing
      </p>
    </div>
  );
}
