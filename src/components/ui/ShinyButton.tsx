"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ShinyButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "outline";
  size?: "sm" | "md";
  className?: string;
  ariaLabel?: string;
}

export default function ShinyButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: ShinyButtonProps) {
  const outerStyles = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1.5px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B2C] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    variant === "primary"
      ? "shadow-[0_0_26px_rgba(255,107,44,0.38)] hover:shadow-[0_0_42px_rgba(255,107,44,0.65)]"
      : "shadow-[0_0_18px_rgba(255,107,44,0.14)] hover:shadow-[0_0_30px_rgba(255,107,44,0.34)]",
    className
  );

  const innerContent = (
    <>
      {/* Rotating conic-gradient border */}
      <span
        aria-hidden="true"
        className="hyperiux-shiny-border pointer-events-none absolute inset-0 rounded-full opacity-90 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Inner surface */}
      <span
        className={cn(
          "relative z-10 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-wide transition-all duration-300",
          size === "sm" ? "px-5 py-2 text-xs sm:text-sm" : "px-7 py-3 text-sm",
          variant === "primary"
            ? "bg-gradient-to-b from-[#FF7B3D] via-[#FF6B2C] to-[#E25216] text-[#080808]"
            : "bg-[#0D0D0D] text-[#F5F5F5] group-hover:bg-[#14110F]"
        )}
      >
        {/* Masked dot-pattern texture */}
        <span
          aria-hidden="true"
          className={cn(
            "hyperiux-dot-mask pointer-events-none absolute inset-0 transition-opacity duration-300",
            variant === "primary"
              ? "opacity-25 group-hover:opacity-45"
              : "opacity-30 group-hover:opacity-60"
          )}
        />

        {/* Inner hover radial shimmer */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            variant === "primary"
              ? "bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.38),transparent_70%)]"
              : "bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,44,0.28),transparent_70%)]"
          )}
        />

        {/* Animated diagonal glint sweep */}
        <span
          aria-hidden="true"
          className="shiny-btn-glint pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-75"
        />

        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={outerStyles} aria-label={ariaLabel}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={outerStyles}
      aria-label={ariaLabel}
    >
      {innerContent}
    </button>
  );
}
