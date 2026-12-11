import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#FF8A45]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-[clamp(1.5rem,3vw,2.35rem)] font-bold leading-[1.15] text-[#F5F5F5]">
        {title}{" "}
        {highlight && <span className="text-[#FF6B2C]">{highlight}</span>}
      </h2>
      {description && (
        <p
          className={cn(
            "text-base leading-relaxed text-[#A1A1A1] sm:text-lg",
            align === "center" ? "max-w-2xl" : "max-w-xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
