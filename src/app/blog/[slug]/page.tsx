import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG } from "@/lib/utils";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareButtons from "@/components/blog/ShareButtons";
import BlogCard from "@/components/ui/BlogCard";
import ContactCTA from "@/components/home/ContactCTA";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const cleanDescription = post.excerpt
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  return {
    title: post.title,
    description: cleanDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: cleanDescription,
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

type ContentBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

/**
 * Normalizes raw section strings from `BLOG_POSTS` into structured blocks
 * (headings, bullet lists, and paragraphs) without raw markdown tokens.
 */
function parseArticleSections(
  sections: string[],
  articleTitle: string
): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  let pendingList: string[] = [];

  const flushList = () => {
    if (pendingList.length > 0) {
      blocks.push({ type: "ul", items: pendingList });
      pendingList = [];
    }
  };

  for (const rawSection of sections) {
    const lines = rawSection
      .split(/\r?\n/)
      .map((line) => line.replace(/\u00a0/g, " ").trim())
      .filter((line) => line.length > 0);

    for (const line of lines) {
      // Skip bare "##" separator lines
      if (/^#{1,6}\s*$/.test(line)) continue;

      if (line.startsWith("## ")) {
        flushList();
        const headingText = line.replace(/^##\s+/, "").trim();
        if (headingText) {
          blocks.push({ type: "h2", text: headingText });
        }
        continue;
      }

      if (line.startsWith("- ")) {
        const itemText = line.replace(/^-\s+/, "").trim();
        if (itemText) {
          pendingList.push(itemText);
        }
        continue;
      }

      flushList();
      // Skip duplicate title line if it appears at the start of the body
      if (
        blocks.length === 0 &&
        line.toLowerCase() === articleTitle.toLowerCase()
      ) {
        continue;
      }

      blocks.push({ type: "p", text: line });
    }
  }

  flushList();
  return blocks;
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const blocks = parseArticleSections(post.sections, post.title);
  const articleUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;

  // Related articles: prioritize same category, then fill up to 3
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  );
  const others = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category !== post.category
  );
  const relatedPosts = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <ReadingProgress />

      <article className="relative bg-[#080808] pt-28 pb-20 sm:pt-32 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grain opacity-50"
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Back to Blog */}
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#A1A1A1] transition-colors hover:text-[#FF6B2C]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to all articles
          </Link>

          {/* Article Header */}
          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#FF6B2C]/40 bg-[#FF6B2C]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#FF8A45] uppercase">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1A1]">
                <Clock className="h-3.5 w-3.5 text-[#FF6B2C]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(1.6rem,3.4vw,2.45rem)] font-bold leading-[1.15] text-[#F5F5F5]">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-col justify-between gap-4 border-y border-[#292929] py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B2C] text-xs font-bold text-[#080808]">
                  R
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    {SITE_CONFIG.name}
                  </p>
                  <p className="text-xs text-[#A1A1A1]">
                    AI Digital Marketing Strategist
                  </p>
                </div>
              </div>

              <ShareButtons title={post.title} url={articleUrl} />
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#292929] bg-[#171717]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover grayscale brightness-[0.75] contrast-125"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-[#080808]/20 to-transparent"
            />
          </div>

          {/* Article Body */}
          <div className="mt-10 space-y-5 text-base leading-[1.8] text-[#D4D4D4] sm:text-[17px]">
            {blocks.map((block, idx) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={idx}
                    className="pt-6 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold leading-snug text-[#F5F5F5] sm:text-[26px]"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "ul") {
                return (
                  <ul
                    key={idx}
                    className="my-4 space-y-2.5 rounded-2xl border border-[#292929] bg-[#111111] p-5 sm:p-6"
                  >
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B2C]" />
                        <span className="text-[#D4D4D4]">{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              return (
                <p key={idx} className="text-[#B8B8B8]">
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* Bottom Share & Back to Blog */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#292929] pt-8 sm:flex-row sm:items-center">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B2C] transition-colors hover:text-[#FF8A45]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to all articles
            </Link>
            <ShareButtons title={post.title} url={articleUrl} />
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-[#292929]/70 bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
            Related <span className="text-[#FF6B2C]">Articles</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
