import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/data/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#292929] bg-[#171717] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B2C]/60 hover:shadow-[0_18px_45px_rgba(255,107,44,0.14)]">
      {/* Compact Image with Hover Zoom */}
      <Link
        href={`/blog/${post.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#080808]"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover grayscale brightness-[0.72] contrast-125 transition-all duration-500 group-hover:scale-105 group-hover:brightness-90 group-hover:grayscale-[50%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#080808]/35 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717] via-[#080808]/20 to-transparent opacity-85"
        />
        <span className="absolute top-3 left-3 rounded-full border border-[#FF6B2C]/40 bg-[#080808]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#FF8A45] uppercase backdrop-blur-md">
          {post.category}
        </span>
      </Link>

      {/* Compact Black Content Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <span className="text-[11px] font-medium text-[#A1A1A1]">
            {post.readTime}
          </span>
          <h3 className="mt-1.5 text-base font-bold leading-snug text-[#F5F5F5] transition-colors group-hover:text-[#FF8A45] sm:text-lg">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1A1] sm:text-sm">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-4 border-t border-[#292929] pt-3">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#FF6B2C] uppercase transition-colors hover:text-[#FF8A45] sm:text-sm"
          >
            Read More
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
