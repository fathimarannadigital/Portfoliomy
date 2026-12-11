"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import ShinyButton from "@/components/ui/ShinyButton";
import TextReveal from "@/components/animations/TextReveal";
import LanyardTag from "@/components/home/LanyardTag";
import { SITE_CONFIG } from "@/lib/utils";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#080808] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[96vh] lg:pt-20 lg:pb-16"
    >
      {/* Background atmospheric portrait behind ID card (matching reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 mx-auto flex h-[640px] max-w-3xl items-start justify-center overflow-hidden sm:h-[720px] lg:h-[760px]"
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/fathima-hero.png"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 768px"
            className="object-cover object-[50%_10%] opacity-65 brightness-95 contrast-105"
          />
          {/* Subtle warm orange ambient tint */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FF6B2C]/10 via-transparent to-[#080808]" />
          {/* Soft vignette fade into #080808 on outer edges */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_42%,#080808_86%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-transparent" />
        </div>
      </div>

      {/* Background atmospheric glow & grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-grain opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 z-0 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B2C]/14 blur-[140px]"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        {/* Mobile/Tablet Top Intro (Hidden on Desktop where it flanks the lanyard) */}
        <div className="order-1 flex flex-col items-center text-center lg:hidden">
          <TextReveal delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#FF8A45] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#FF6B2C]" />
              {SITE_CONFIG.heroTagline}
            </span>
          </TextReveal>

          <TextReveal delay={0.1}>
            <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-[#A1A1A1] uppercase sm:text-sm">
              HELLO THERE! I&apos;M FATHIMA RANNA
            </p>
          </TextReveal>
        </div>

        {/* Centerpiece Stage: Reference 02 Centered Lanyard + Flanking Info + Split Backdrop */}
        <div className="relative order-2 my-6 flex flex-col justify-between lg:order-1 lg:my-0 lg:min-h-[540px]">
          <div className="relative z-20 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Desktop Left Column: SEO Pill */}
            <div className="hidden flex-col items-start pt-16 lg:col-span-4 lg:flex">
              <TextReveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FF8A45] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF6B2C]" />
                  {SITE_CONFIG.heroTagline}
                </span>
              </TextReveal>
            </div>

            {/* Center Column: Single Hanging Lanyard Name Tag */}
            <div className="relative flex justify-center lg:col-span-4 lg:-mt-8">
              <div className="relative flex w-full justify-center">
                <LanyardTag />
              </div>
            </div>

            {/* Desktop Right Column: Intro + Supporting Copy */}
            <div className="hidden flex-col items-end pt-16 text-right lg:col-span-4 lg:flex">
              <TextReveal delay={0.1}>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#FF8A45] uppercase">
                  HELLO THERE! I&apos;M FATHIMA RANNA
                </p>
              </TextReveal>
              <TextReveal delay={0.18}>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#A1A1A1]">
                  I help brands build a stronger digital presence through
                  creative content, strategic marketing, and data-driven
                  campaigns.
                </p>
              </TextReveal>
            </div>
          </div>

          {/* Massive Full-Width Split Display Typography Behind Lanyard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 items-end justify-between overflow-hidden px-1 opacity-20 select-none lg:top-auto lg:bottom-4 lg:translate-y-0 lg:px-0 lg:opacity-100"
          >
            <span className="font-[family-name:var(--font-anton)] text-4xl leading-[0.86] font-normal tracking-wide text-[#F5F5F5]/95 uppercase sm:text-6xl lg:text-[clamp(4.5rem,10.5vw,8.75rem)]">
              FATHIMA
            </span>
            <span className="font-[family-name:var(--font-anton)] text-4xl leading-[0.86] font-normal tracking-wide text-[#FF6B2C] uppercase sm:text-6xl lg:text-[clamp(4.5rem,10.5vw,8.75rem)]">
              RANNA
            </span>
          </div>
        </div>

        {/* Single H1 Headline & CTAs (Bottom on Desktop, Below Lanyard on Mobile) */}
        <div className="relative z-20 order-3 mt-2 flex flex-col items-center text-center lg:order-2 lg:mt-8 lg:border-t lg:border-[#292929]/80 lg:pt-8">
          <TextReveal delay={0.2}>
            <h1 className="max-w-3xl text-[clamp(1.65rem,3.4vw,2.6rem)] font-bold leading-[1.12] text-[#F5F5F5]">
              Creative Thinking.{" "}
              <span className="text-[#FF6B2C]">Strategic Marketing.</span>{" "}
              Meaningful Growth.
            </h1>
          </TextReveal>

          <TextReveal delay={0.26}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg lg:hidden">
              I help brands build a stronger digital presence through creative
              content, strategic marketing, and data-driven campaigns.
            </p>
          </TextReveal>

          <TextReveal delay={0.32}>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <ShinyButton href="/contact" variant="primary">
                Let&apos;s Connect
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ShinyButton>
              <ShinyButton href="#projects" variant="outline">
                Explore My Work
              </ShinyButton>
            </div>
          </TextReveal>

          {/* Real Focus Pillars */}
          <TextReveal delay={0.38}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#292929] pt-6 text-[11px] font-medium tracking-wider text-[#A1A1A1] uppercase sm:gap-x-6 sm:text-xs lg:border-t-0 lg:pt-0">
              <span>Social Media Marketing</span>
              <span className="text-[#FF6B2C]">•</span>
              <span>Performance Ads</span>
              <span className="text-[#FF6B2C]">•</span>
              <span>Content &amp; SEO</span>
              <span className="text-[#FF6B2C]">•</span>
              <span>Web Development</span>
            </div>
          </TextReveal>
        </div>

        {/* Scroll Indicator */}
        <div className="order-4 mt-8 hidden justify-center lg:flex">
          <a
            href="#introduction"
            aria-label="Scroll to Introduction"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium tracking-widest text-[#A1A1A1] uppercase transition-colors hover:text-[#FF6B2C]"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#FF6B2C]" />
          </a>
        </div>
      </div>
    </section>
  );
}
