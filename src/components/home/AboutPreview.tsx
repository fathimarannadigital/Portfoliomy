"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Award, GraduationCap, Compass } from "lucide-react";
import ShinyButton from "@/components/ui/ShinyButton";
import TextReveal from "@/components/animations/TextReveal";
import { SITE_CONFIG } from "@/lib/utils";

export default function AboutPreview() {
  return (
    <section
      id="about-preview"
      className="relative border-t border-[#292929]/70 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7">
            <TextReveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FF8A45]">
                About Me
              </span>
              <h2 className="mt-4 text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.16] text-[#F5F5F5]">
                Blending business foundations with{" "}
                <span className="text-[#FF6B2C]">AI-integrated creativity.</span>
              </h2>
            </TextReveal>

            <TextReveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
                Alongside pursuing my Bachelor of Business Administration (BBA),
                I completed professional training and a Diploma in AI
                Integrated Digital Marketing at Skillage Academy in Malappuram.
                This combination lets me approach every brand with both
                structured business thinking and fresh creative execution.
              </p>
            </TextReveal>

            {/* 3 Clean Highlight Cards */}
            <TextReveal delay={0.18}>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#292929] bg-[#171717] p-4">
                  <GraduationCap className="h-5 w-5 text-[#FF6B2C]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#F5F5F5]">
                    BBA + AI Diploma
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1A1]">
                    Business fundamentals paired with AI-integrated marketing
                    training.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#292929] bg-[#171717] p-4">
                  <Compass className="h-5 w-5 text-[#FF6B2C]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#F5F5F5]">
                    Strategy First
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1A1]">
                    Audience research, content planning, and clear positioning.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#292929] bg-[#171717] p-4">
                  <Award className="h-5 w-5 text-[#FF6B2C]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#F5F5F5]">
                    Full Presence
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1A1]">
                    Social, paid ads, SEO, and websites working together.
                  </p>
                </div>
              </div>
            </TextReveal>

            <TextReveal delay={0.25}>
              <div className="mt-8">
                <ShinyButton href="/about" variant="outline">
                  View More About Me
                  <ArrowRight className="h-4 w-4" />
                </ShinyButton>
              </div>
            </TextReveal>
          </div>

          {/* Right Column: Distinct Framed Portrait */}
          <div className="lg:col-span-5">
            <TextReveal delay={0.12}>
              <div className="relative mx-auto max-w-sm">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#FF6B2C]/20 via-transparent to-[#FF8A45]/10 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-[28px] border border-[#292929] bg-[#171717] p-5">
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#FF6B2C]/25 via-[#1a120e] to-[#080808]">
                    <Image
                      src="/images/fathima-hero.png"
                      alt={SITE_CONFIG.heroAlt}
                      fill
                      sizes="(max-width: 1024px) 85vw, 360px"
                      className="object-cover object-[50%_10%] scale-[1.25]"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "Creative Thinking",
                      "Content Strategy",
                      "Meta Ads",
                      "SEO",
                      "Web Design",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#292929] bg-[#111111] px-3 py-1 text-xs text-[#A1A1A1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TextReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
