import React from "react";
import { ArrowRight } from "lucide-react";
import ShinyButton from "@/components/ui/ShinyButton";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden border-t border-[#292929] bg-[#111111] py-24 sm:py-28">
      {/* Warm orange atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B2C]/16 blur-[120px]"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A45]">
          Start a Conversation
        </span>

        <h2 className="mt-6 text-[clamp(1.65rem,3.6vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F5]">
          LET&apos;S BUILD SOMETHING{" "}
          <span className="text-[#FF6B2C]">MEANINGFUL</span> TOGETHER.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
          Have a brand, idea, or project in mind? Let&apos;s connect and
          explore what&apos;s possible.
        </p>

        <div className="mt-9 flex justify-center">
          <ShinyButton href="/contact" variant="primary" className="px-9 py-4 text-base">
            LET&apos;S TALK
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </ShinyButton>
        </div>
      </div>
    </section>
  );
}
