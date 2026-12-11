"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILL_GROUPS, CERTIFICATES } from "@/data/skills";

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative border-t border-[#292929]/70 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Credentials"
          title="Practical"
          highlight="Expertise"
          description="A focused toolkit across creative content, performance advertising, search visibility, and web development, backed by industry certifications."
        />

        {/* Grouped Skill Cards (no fake percentages) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, gIdx) => (
            <motion.div
              key={group.category}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: gIdx * 0.08 }}
              className="rounded-3xl border border-[#292929] bg-[#171717] p-6 transition-colors hover:border-[#FF6B2C]/50"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#FF8A45]">
                {group.category}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#292929] bg-[#111111] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-all hover:border-[#FF6B2C]/60 hover:bg-[#FF6B2C]/10 hover:text-[#FF8A45] sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificates Row */}
        <div id="certificates" className="mt-14">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1A1]">
            Verified Certifications &amp; Training
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-4 rounded-2xl border border-[#292929] bg-[#171717] p-4 transition-colors hover:border-[#FF6B2C]/50"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#292929] bg-white p-1">
                  <Image
                    src={cert.logo}
                    alt={`${cert.issuer} certification`}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#F5F5F5]">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-[#A1A1A1]">{cert.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
