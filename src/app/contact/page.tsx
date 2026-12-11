import type { Metadata } from "next";
import React, { Suspense } from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight, MessageSquare } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import TextReveal from "@/components/animations/TextReveal";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Fathima Ranna",
  description:
    "Get in touch with Fathima Ranna, AI Digital Marketing Strategist in Malappuram, for social media marketing, performance ads, content strategy, SEO, and web development.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* Contact Hero */}
      <section className="relative overflow-hidden bg-[#080808] pt-32 pb-12 sm:pt-36 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grain opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[#FF6B2C]/14 blur-[130px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <TextReveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
                <MessageSquare className="h-3.5 w-3.5 text-[#FF6B2C]" />
                Get in Touch
              </span>
            </TextReveal>

            <TextReveal delay={0.12}>
              <h1 className="mt-5 text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.12] text-[#F5F5F5]">
                Let&apos;s Build Something{" "}
                <span className="text-[#FF6B2C]">Meaningful Together.</span>
              </h1>
            </TextReveal>

            <TextReveal delay={0.18}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
                Have a brand, idea, or project in mind? Whether you need social
                media marketing, performance ads, SEO visibility, or a modern
                website, let&apos;s connect and explore what&apos;s possible.
              </p>
            </TextReveal>
          </div>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="border-t border-[#292929]/70 bg-[#111111] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Details, Socials & Portrait */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#292929] bg-[#171717] p-6 sm:p-7">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F5F5F5]">
                  Direct Contact
                </h2>
                <p className="mt-1.5 text-sm text-[#A1A1A1]">
                  Available for projects in Malappuram, across Kerala, and
                  online worldwide.
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#292929] bg-[#111111] p-4 transition-colors hover:border-[#FF6B2C]/60"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B2C]/15 text-[#FF6B2C]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wider text-[#A1A1A1] uppercase">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5] group-hover:text-[#FF8A45]">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#292929] bg-[#111111] p-4 transition-colors hover:border-[#FF6B2C]/60"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B2C]/15 text-[#FF6B2C]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#A1A1A1] uppercase">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-[#F5F5F5] group-hover:text-[#FF8A45]">
                        {SITE_CONFIG.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-2xl border border-[#292929] bg-[#111111] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B2C]/15 text-[#FF6B2C]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#A1A1A1] uppercase">
                        Location
                      </p>
                      <p className="text-sm font-medium text-[#F5F5F5]">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-6 border-t border-[#292929] pt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#A1A1A1] uppercase">
                    Connect Online
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={SITE_CONFIG.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#292929] bg-[#111111] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B2C]/60 hover:text-[#FF8A45]"
                    >
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B2C]" />
                    </a>
                    <a
                      href={SITE_CONFIG.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#292929] bg-[#111111] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B2C]/60 hover:text-[#FF8A45]"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B2C]" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Portrait Card (reusing provided photo per Section 0) */}
              <div className="hidden overflow-hidden rounded-3xl border border-[#292929] bg-[#171717] p-4 sm:block">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#FF8A45] to-[#FF6B2C]">
                    <Image
                      src="/images/fathima-hero.png"
                      alt={SITE_CONFIG.heroAlt}
                      fill
                      sizes="80px"
                      className="object-cover object-[50%_15%] scale-[1.2]"
                    />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#F5F5F5]">
                      {SITE_CONFIG.name}
                    </p>
                    <p className="text-xs font-medium text-[#FF8A45]">
                      {SITE_CONFIG.heroTagline}
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1A1]">
                      Creative Thinking • Strategic Marketing
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[520px] rounded-3xl border border-[#292929] bg-[#171717] p-8 text-sm text-[#A1A1A1]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
