"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import ShinyButton from "@/components/ui/ShinyButton";
import ServiceIcon from "@/components/services/ServiceIcon";
import { SERVICE_PAGES } from "@/data/services";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setServicesDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2.5" : "py-3.5 sm:py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo Only (increased size) */}
        <Link
          href="/"
          aria-label="Fathima Ranna Home"
          className="group flex items-center justify-center rounded-xl transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B2C]"
        >
          <Image
            src="/images/ranna-logo.webp"
            alt="Fathima Ranna Logo"
            width={56}
            height={56}
            priority
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#292929] bg-[#111111]/90 p-1.5 backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div className="flex items-center">
                    <Link
                      href={link.href}
                      onFocus={openDropdown}
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B2C]",
                        active
                          ? "bg-[#FF6B2C] font-semibold text-[#080808] shadow-[0_0_16px_rgba(255,107,44,0.4)]"
                          : "text-[#A1A1A1] hover:text-[#F5F5F5]"
                      )}
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          servicesDropdownOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  {/* Desktop Mega-Menu Dropdown */}
                  {servicesDropdownOpen && (
                    <div
                      role="menu"
                      aria-label="Services submenu"
                      onMouseEnter={openDropdown}
                      onMouseLeave={scheduleCloseDropdown}
                      className="absolute top-full left-1/2 mt-3 w-[480px] -translate-x-1/2 rounded-2xl border border-[#292929] bg-[#111111]/98 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                    >
                      <div className="grid grid-cols-1 gap-1.5">
                        {SERVICE_PAGES.map((service) => {
                          const serviceHref = `/services/${service.slug}`;
                          const isServiceActive = pathname === serviceHref;
                          return (
                            <Link
                              key={service.slug}
                              href={serviceHref}
                              role="menuitem"
                              onClick={() => setServicesDropdownOpen(false)}
                              className={cn(
                                "group/item flex items-start gap-3 rounded-xl p-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6B2C]",
                                isServiceActive
                                  ? "border border-[#FF6B2C]/40 bg-[#FF6B2C]/12"
                                  : "hover:bg-[#171717]"
                              )}
                            >
                              <span
                                className={cn(
                                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                                  isServiceActive
                                    ? "border-[#FF6B2C] bg-[#FF6B2C] text-[#080808]"
                                    : "border-[#292929] bg-[#171717] text-[#FF6B2C] group-hover/item:border-[#FF6B2C]/50"
                                )}
                              >
                                <ServiceIcon
                                  name={service.icon}
                                  className="h-4 w-4"
                                />
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={cn(
                                    "text-sm font-semibold transition-colors",
                                    isServiceActive
                                      ? "text-[#FF8A45]"
                                      : "text-[#F5F5F5] group-hover/item:text-[#FF8A45]"
                                  )}
                                >
                                  {service.title}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-xs text-[#A1A1A1]">
                                  {service.shortDescription}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="mt-2 border-t border-[#292929] pt-2">
                        <Link
                          href="/services"
                          role="menuitem"
                          onClick={() => setServicesDropdownOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold tracking-wider uppercase transition-colors",
                            pathname === "/services"
                              ? "bg-[#FF6B2C]/15 text-[#FF8A45]"
                              : "text-[#FF6B2C] hover:bg-[#171717]"
                          )}
                        >
                          <span>All Services</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B2C]",
                  active
                    ? "bg-[#FF6B2C] font-semibold text-[#080808] shadow-[0_0_16px_rgba(255,107,44,0.4)]"
                    : "text-[#A1A1A1] hover:text-[#F5F5F5]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <ShinyButton href="/contact" variant="outline" size="sm">
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" />
          </ShinyButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#292929] bg-[#111111]/90 text-[#F5F5F5] backdrop-blur-md transition-colors hover:border-[#FF6B2C] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mx-4 mt-3 max-h-[82vh] overflow-y-auto rounded-2xl border border-[#292929] bg-[#111111]/98 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);

              if (link.hasDropdown) {
                return (
                  <div key={link.href} className="rounded-xl bg-[#171717]/40">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-submenu"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={cn(
                        "flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-[#FF6B2C]/15 text-[#FF6B2C]"
                          : "text-[#F5F5F5] hover:bg-[#171717]"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          mobileServicesOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div
                        id="mobile-services-submenu"
                        className="mt-1 flex flex-col gap-1 border-t border-[#292929] px-2 py-2"
                      >
                        <Link
                          href="/services"
                          className={cn(
                            "flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold",
                            pathname === "/services"
                              ? "bg-[#FF6B2C]/15 text-[#FF8A45]"
                              : "text-[#FF6B2C] hover:bg-[#171717]"
                          )}
                        >
                          All Services
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        {SERVICE_PAGES.map((service) => {
                          const serviceHref = `/services/${service.slug}`;
                          const isServiceActive = pathname === serviceHref;
                          return (
                            <Link
                              key={service.slug}
                              href={serviceHref}
                              className={cn(
                                "flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                isServiceActive
                                  ? "bg-[#FF6B2C]/15 text-[#FF8A45]"
                                  : "text-[#D4D4D4] hover:bg-[#171717]"
                              )}
                            >
                              <ServiceIcon
                                name={service.icon}
                                className="h-4 w-4 shrink-0 text-[#FF6B2C]"
                              />
                              <span>{service.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    active
                      ? "border border-[#FF6B2C]/30 bg-[#FF6B2C]/15 text-[#FF6B2C]"
                      : "text-[#F5F5F5] hover:bg-[#171717]"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
                  )}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B2C] to-[#FF8A45] px-4 py-3 text-base font-semibold text-[#080808]"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
