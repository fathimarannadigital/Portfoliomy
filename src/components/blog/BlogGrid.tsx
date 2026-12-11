"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import BlogCard from "@/components/ui/BlogCard";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog";
import { cn } from "@/lib/utils";

export default function BlogGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const prefersReducedMotion = useReducedMotion();

  const filteredPosts =
    activeCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#292929] pb-6">
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-2.5"
        >
          {BLOG_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200 sm:text-sm",
                  isActive
                    ? "bg-[#FF6B2C] text-[#080808] shadow-[0_0_20px_rgba(255,107,44,0.35)]"
                    : "border border-[#292929] bg-[#171717] text-[#A1A1A1] hover:border-[#FF6B2C]/50 hover:text-[#F5F5F5]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium tracking-wider text-[#A1A1A1] uppercase">
          Showing {filteredPosts.length}{" "}
          {filteredPosts.length === 1 ? "Article" : "Articles"}
        </p>
      </div>

      {/* Responsive Compact Card Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.slug}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
