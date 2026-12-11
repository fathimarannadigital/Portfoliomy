import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import BlogGrid from "@/components/blog/BlogGrid";
import ContactCTA from "@/components/home/ContactCTA";
import TextReveal from "@/components/animations/TextReveal";

export const metadata: Metadata = {
  title: "Digital Marketing Blog & Insights",
  description:
    "Explore practical articles on SEO, AI Overviews, content strategy, website strategy, and digital marketing trends by Fathima Ranna.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      {/* Blog Hero */}
      <section className="relative overflow-hidden bg-[#080808] pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grain opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[#FF6B2C]/14 blur-[130px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <TextReveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
                <BookOpen className="h-3.5 w-3.5 text-[#FF6B2C]" />
                Insights &amp; Articles
              </span>
            </TextReveal>

            <TextReveal delay={0.12}>
              <h1 className="mt-5 text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.12] text-[#F5F5F5]">
                Practical Ideas on{" "}
                <span className="text-[#FF6B2C]">
                  SEO, Content &amp; Digital Growth.
                </span>
              </h1>
            </TextReveal>

            <TextReveal delay={0.18}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
                Guides and perspectives on search visibility, AI-driven search
                changes, content strategy, and building websites that support
                real business growth.
              </p>
            </TextReveal>
          </div>
        </div>
      </section>

      {/* Category Filters & Vertical Blog Grid */}
      <section className="border-t border-[#292929]/70 bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogGrid />
        </div>
      </section>

      {/* Final CTA */}
      <ContactCTA />
    </>
  );
}
