"use client";

import React, { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export default function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // User cancelled share
      }
    } else {
      handleCopy();
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="mr-1 text-xs font-semibold tracking-wider text-[#A1A1A1] uppercase">
        Share:
      </span>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#292929] bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#FF6B2C]/60 hover:text-[#FF8A45]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#FF6B2C]" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#FF6B2C]" />
            Copy Link
          </>
        )}
      </button>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-full border border-[#292929] bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#FF6B2C]/60 hover:text-[#FF8A45]"
      >
        LinkedIn
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-full border border-[#292929] bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#FF6B2C]/60 hover:text-[#FF8A45]"
      >
        X / Twitter
      </a>

      <button
        type="button"
        onClick={handleNativeShare}
        aria-label="Share article"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#A1A1A1] transition-colors hover:border-[#FF6B2C]/60 hover:text-[#FF6B2C]"
      >
        <Share2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
