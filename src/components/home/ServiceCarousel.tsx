"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  Target,
  PenTool,
  Sparkles,
  Lightbulb,
  Search,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICE_PAGES, SERVICES, type ServiceItem } from "@/data/services";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Share2,
  Target,
  PenTool,
  Sparkles,
  Lightbulb,
  Search,
  Globe,
};

export default function ServiceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const total = SERVICES.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B2C]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services"
            title="Full-Spectrum"
            highlight="Digital Marketing"
            description="Creative strategy at the core, supported by performance ads, search visibility, and conversion-focused web development."
          />

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous service"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#F5F5F5] transition-all hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next service"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#F5F5F5] transition-all hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Perspective Stage (Desktop/Tablet) + Swipeable Pan */}
        <motion.div
          onPanEnd={(_, info) => {
            if (info.offset.x < -45) next();
            else if (info.offset.x > 45) prev();
          }}
          style={{ touchAction: "pan-y" }}
          className="relative mt-14 flex h-[390px] items-center justify-center [perspective:1200px] sm:h-[410px]"
        >
          {SERVICES.map((service, index) => {
            const offset = getOffset(index);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;

            if (!isVisible) return null;

            const isActive = offset === 0;
            const translateX = offset * 240;
            const translateZ = -absOffset * 110;
            const rotateY = offset * -18;
            const scale = isActive ? 1 : Math.max(0.76, 1 - absOffset * 0.12);
            const opacity = isActive ? 1 : Math.max(0.35, 1 - absOffset * 0.32);

            return (
              <motion.div
                key={service.id}
                onClick={() => setActiveIndex(index)}
                animate={
                  prefersReducedMotion
                    ? { opacity: isActive ? 1 : 0.4, scale: isActive ? 1 : 0.9 }
                    : {
                        x: translateX,
                        z: translateZ,
                        rotateY,
                        scale,
                        opacity,
                      }
                }
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                style={{
                  zIndex: 20 - absOffset,
                  transformStyle: "preserve-3d",
                }}
                className={cn(
                  "absolute w-[290px] cursor-pointer sm:w-[340px]",
                  !isActive && "hidden sm:block"
                )}
              >
                <Service3DCard service={service} isActive={isActive} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Dot Indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {SERVICES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${s.title}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                idx === activeIndex
                  ? "w-8 bg-[#FF6B2C]"
                  : "w-2 bg-[#292929] hover:bg-[#A1A1A1]"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Service3DCard({
  service,
  isActive,
}: {
  service: ServiceItem;
  isActive: boolean;
}) {
  const Icon = ICON_MAP[service.iconName];
  const hasSubPage = SERVICE_PAGES.some((page) => page.slug === service.id);
  const serviceHref = hasSubPage ? `/services/${service.id}` : "/services";

  return (
    <div
      className={cn(
        "flex h-[350px] flex-col justify-between rounded-3xl border p-6 transition-all duration-300 sm:p-7",
        isActive
          ? "border-[#FF6B2C]/70 bg-[#171717] shadow-[0_24px_70px_rgba(255,107,44,0.2)]"
          : "border-[#292929] bg-[#111111]/95 hover:border-[#FF6B2C]/40"
      )}
    >
      <div>
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors",
              isActive
                ? "border-[#FF6B2C]/50 bg-[#FF6B2C]/15 text-[#FF6B2C]"
                : "border-[#292929] bg-[#171717] text-[#A1A1A1]"
            )}
          >
            <Icon className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-[#292929] bg-[#111111] px-3 py-1 text-[11px] font-semibold tracking-widest text-[#FF8A45] uppercase">
            {service.tag}
          </span>
        </div>

        <h3 className="mt-5 text-xl font-bold text-[#F5F5F5]">
          {service.title}
        </h3>
        <p className="mt-2.5 line-clamp-4 text-sm leading-relaxed text-[#A1A1A1]">
          {service.description}
        </p>
      </div>

      <div className="border-t border-[#292929] pt-4">
        <Link
          href={serviceHref}
          onClick={(e) => e.stopPropagation()}
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6B2C] transition-colors hover:text-[#FF8A45]"
        >
          Learn More
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}
