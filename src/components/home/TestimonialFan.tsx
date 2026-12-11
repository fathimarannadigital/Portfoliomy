"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export default function TestimonialFan() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const total = TESTIMONIALS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            align="center"
            eyebrow="Testimonials"
            title="Trusted by"
            highlight="Collaborators & Experts"
            description="Genuine feedback from professionals I have worked alongside."
          />
        </div>

        {/* Fan-Shaped Layered Cards */}
        <motion.div
          onPanEnd={(_, info) => {
            if (info.offset.x < -40) next();
            else if (info.offset.x > 40) prev();
          }}
          style={{ touchAction: "pan-y" }}
          className="relative mx-auto mt-14 flex h-[340px] max-w-xl items-center justify-center sm:h-[320px]"
        >
          {TESTIMONIALS.map((item, idx) => {
            let offset = idx - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = absOffset <= 2;
            const rotate = Math.max(-2, Math.min(2, offset)) * 7;
            const translateX = Math.max(-2, Math.min(2, offset)) * 42;
            const translateY = Math.min(2, absOffset) * 14;
            const scale = isActive ? 1 : absOffset === 1 ? 0.92 : 0.85;
            const zIndex = isActive ? 30 : 20 - absOffset;

            return (
              <motion.div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                animate={
                  prefersReducedMotion
                    ? { opacity: isActive ? 1 : 0, zIndex }
                    : {
                        x: translateX,
                        y: translateY,
                        rotate,
                        scale,
                        opacity: !isVisible
                          ? 0
                          : isActive
                          ? 1
                          : absOffset === 1
                          ? 0.58
                          : 0.25,
                        zIndex,
                      }
                }
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
                className={cn(
                  "absolute w-full cursor-pointer rounded-3xl border p-7 shadow-2xl transition-colors sm:p-9",
                  !isVisible && "pointer-events-none",
                  isActive
                    ? "border-[#FF6B2C]/65 bg-[#171717] shadow-[0_24px_65px_rgba(255,107,44,0.18)]"
                    : "border-[#292929] bg-[#111111]"
                )}
              >
                <Quote className="h-8 w-8 text-[#FF6B2C]/60" />
                <p className="mt-4 text-base leading-relaxed text-[#F5F5F5] sm:text-lg">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[#292929] pt-4">
                  <div>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-wider text-[#F5F5F5] uppercase">
                      {item.name}
                    </p>
                    <p className="text-xs font-medium tracking-wider text-[#FF8A45] uppercase">
                      {item.designation}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#A1A1A1]">
                    0{idx + 1} / 0{total}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#F5F5F5] transition-all hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show testimonial from ${t.name}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  idx === activeIndex
                    ? "w-7 bg-[#FF6B2C]"
                    : "w-2 bg-[#292929] hover:bg-[#A1A1A1]"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#F5F5F5] transition-all hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
