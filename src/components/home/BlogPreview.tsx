import React from "react";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";
import ShinyButton from "@/components/ui/ShinyButton";
import { BLOG_POSTS } from "@/data/blog";

export default function BlogPreview() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="blog-preview"
      className="relative border-t border-[#292929]/70 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Insights & Articles"
            title="Latest from"
            highlight="The Blog"
            description="Practical perspectives on SEO, content strategy, websites, and modern digital marketing."
          />
          <ShinyButton href="/blog" variant="outline">
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </ShinyButton>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
