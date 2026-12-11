"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ServiceFAQItem {
  question: string;
  answer: string;
}

export default function ServiceFAQ({
  items,
  serviceTitle,
}: {
  items: ServiceFAQItem[];
  serviceTitle: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3" aria-label={`${serviceTitle} FAQs`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `service-faq-panel-${idx}`;
        const buttonId = `service-faq-btn-${idx}`;

        return (
          <div
            key={item.question}
            className={cn(
              "overflow-hidden rounded-2xl border transition-colors duration-200",
              isOpen
                ? "border-[#FF6B2C]/60 bg-[#171717]"
                : "border-[#292929] bg-[#111111] hover:border-[#FF6B2C]/35"
            )}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
              className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF6B2C] sm:px-6"
            >
              <span
                className={cn(
                  "font-[family-name:var(--font-space-grotesk)] text-base font-semibold transition-colors sm:text-lg",
                  isOpen ? "text-[#FF8A45]" : "text-[#F5F5F5]"
                )}
              >
                {item.question}
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isOpen
                    ? "border-[#FF6B2C] bg-[#FF6B2C] text-[#080808]"
                    : "border-[#292929] bg-[#171717] text-[#FF6B2C]"
                )}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-[#292929]/70 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#A1A1A1] sm:px-6 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
