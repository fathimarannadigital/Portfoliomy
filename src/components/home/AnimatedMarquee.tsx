"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const MARQUEE_ITEMS = [
  "CREATIVE THINKING",
  "STRATEGIC MARKETING",
  "BRAND GROWTH",
  "AI-INTEGRATED INSIGHTS",
  "SEO & WEB STRATEGY",
];

export default function AnimatedMarquee() {
  const prefersReducedMotion = useReducedMotion();

  const renderTrack = () => (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {MARQUEE_ITEMS.map((item, idx) => (
        <React.Fragment key={idx}>
          <span
            className={
              idx % 2 === 1
                ? "font-[family-name:var(--font-space-grotesk)] text-[clamp(1.25rem,2.6vw,2.15rem)] font-bold tracking-tight text-transparent [-webkit-text-stroke:1px_#FF6B2C]"
                : "font-[family-name:var(--font-space-grotesk)] text-[clamp(1.25rem,2.6vw,2.15rem)] font-bold tracking-tight text-[#F5F5F5]"
            }
          >
            {item}
          </span>
          <span className="text-lg text-[#FF6B2C] sm:text-xl" aria-hidden="true">
            •
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Brand Philosophy Marquee"
      className="relative overflow-hidden border-y border-[#292929] bg-[#111111] py-5 sm:py-6"
    >
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex w-max"
      >
        <div
          style={{ "--marquee-duration": "30s" } as React.CSSProperties}
          className="animate-marquee-left flex items-center"
        >
          {renderTrack()}
          {renderTrack()}
        </div>
      </motion.div>
    </section>
  );
}
