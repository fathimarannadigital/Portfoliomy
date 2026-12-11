"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import TextReveal from "@/components/animations/TextReveal";
import { SITE_CONFIG } from "@/lib/utils";

export default function Introduction() {
  return (
    <section
      id="introduction"
      className="relative border-t border-[#292929]/70 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Image (Half-body rounded-rectangle crop, distinct from Hero tag) */}
          <div className="lg:col-span-5">
            <TextReveal>
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#292929] bg-[#171717] p-3 shadow-2xl">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-gradient-to-tr from-[#171717] via-[#241610] to-[#FF6B2C]/30">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-[#FF6B2C]/25 blur-3xl"
                  />
                  <Image
                    src="/images/fathima-hero.png"
                    alt={SITE_CONFIG.heroAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className="object-cover object-[50%_18%] scale-[1.08]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 py-1.5">
                  <div>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#F5F5F5]">
                      Fathima Ranna
                    </p>
                    <p className="text-xs text-[#A1A1A1]">
                      Malappuram, Kerala
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-3 py-1 text-[11px] font-medium text-[#FF8A45]">
                    <Sparkles className="h-3 w-3" />
                    AI-Integrated
                  </span>
                </div>
              </div>
            </TextReveal>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <TextReveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FF8A45]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" />
                Introduction
              </span>
            </TextReveal>

            <TextReveal delay={0.12}>
              <h2 className="mt-4 text-[clamp(1.45rem,2.8vw,2.2rem)] font-bold leading-[1.16] text-[#F5F5F5]">
                Creativity backed by strategy, built for{" "}
                <span className="text-[#FF6B2C]">modern brand growth.</span>
              </h2>
            </TextReveal>

            <TextReveal delay={0.18}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
                <p>
                  I&apos;m Fathima Ranna, working as the{" "}
                  <strong className="font-medium text-[#F5F5F5]">
                    Best AI Digital Marketing Strategist In Malappuram
                  </strong>{" "}
                  for businesses, startups, and growing brands that want more
                  than generic templates.
                </p>
                <p>
                  With a Diploma in AI Integrated Digital Marketing alongside my
                  BBA studies, I combine creative thinking with AI-assisted
                  research, content planning, and campaign analysis, helping
                  brands connect with the right audience across social media,
                  paid ads, search engines, and the web.
                </p>
                <p>
                  I believe digital marketing is not just about getting noticed
                  for a moment; it is about building trust, visibility, and a
                  consistent digital presence that turns attention into lasting
                  growth.
                </p>
              </div>
            </TextReveal>

            <TextReveal delay={0.25}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B2C] transition-colors hover:text-[#FF8A45]"
                >
                  Read my story &amp; background
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F5] transition-colors hover:text-[#FF6B2C]"
                >
                  View all services
                </Link>
              </div>
            </TextReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
