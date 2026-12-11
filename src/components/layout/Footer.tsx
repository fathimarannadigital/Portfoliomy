"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#292929] bg-[#080808] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6B2C] text-sm font-bold text-[#080808]">
                R
              </span>
              <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-wider text-[#F5F5F5]">
                FATHIMA <span className="text-[#FF6B2C]">RANNA</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1A1]">
              {SITE_CONFIG.primaryKeyword}, helping brands in Malappuram, Kerala
              and beyond grow with creative content, strategic marketing, SEO,
              and modern websites.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#A1A1A1] transition-all hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#A1A1A1] transition-all hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A45]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/services", label: "Services" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#A1A1A1] transition-colors hover:text-[#FF6B2C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF8A45]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A1A1]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F5F5]"
                >
                  <Mail className="h-4 w-4 text-[#FF6B2C]" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F5F5]"
                >
                  <Phone className="h-4 w-4 text-[#FF6B2C]" />
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#FF6B2C]" />
                {SITE_CONFIG.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#292929] pt-8 sm:flex-row">
          <p className="text-xs text-[#A1A1A1]">
            &copy; {new Date().getFullYear()} Fathima Ranna. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#171717] px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-all hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
