import type { Metadata } from "next";
import Image from "next/image";
import {
  GraduationCap,
  Award,
  Target,
  Sparkles,
  LineChart,
  Users,
  RefreshCw,
  Compass,
} from "lucide-react";
import ShinyButton from "@/components/ui/ShinyButton";
import SectionHeading from "@/components/ui/SectionHeading";
import Skills from "@/components/home/Skills";
import ContactCTA from "@/components/home/ContactCTA";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Fathima Ranna",
  description:
    "Learn about Fathima Ranna | Best AI Digital Marketing Strategist In Malappuram. Education, Skillage Academy training, certifications, and marketing philosophy.",
  alternates: { canonical: "/about" },
};

const WORKING_STYLE = [
  {
    title: "Creative",
    desc: "Crafting fresh, audience-focused ideas that help your brand stand out and leave a lasting impression.",
    icon: Sparkles,
  },
  {
    title: "Strategic",
    desc: "Building purposeful marketing plans aligned with your business goals for consistent brand value.",
    icon: Compass,
  },
  {
    title: "Analytical",
    desc: "Using audience insights and campaign metrics to refine messaging and make smarter decisions.",
    icon: LineChart,
  },
  {
    title: "Results-Oriented",
    desc: "Focusing on meaningful outcomes, stronger visibility, qualified leads, and better conversions.",
    icon: Target,
  },
  {
    title: "Continuous Optimization",
    desc: "Testing, learning, and adapting to keep your brand ahead in a fast-moving digital landscape.",
    icon: RefreshCw,
  },
  {
    title: "Client-Focused",
    desc: "Understanding your business and audience deeply to deliver tailored, practical solutions.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. About Hero */}
      <section className="relative overflow-hidden bg-[#080808] pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-[360px] w-[360px] rounded-full bg-[#FF6B2C]/14 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
                About Me
              </span>
              <h1 className="mt-5 text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.12] text-[#F5F5F5]">
                Fathima Ranna,{" "}
                <span className="text-[#FF6B2C]">
                  Digital Marketer &amp; Strategist
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
                Working as the{" "}
                <strong className="font-medium text-[#F5F5F5]">
                  Best AI Digital Marketing Strategist In Malappuram
                </strong>
                , I help startups, local businesses, and growing brands build a
                stronger digital presence through creative content, social media
                strategy, performance ads, SEO, and modern websites.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ShinyButton href="/contact" variant="primary">
                  Work With Me
                </ShinyButton>
                <ShinyButton href="/services" variant="outline">
                  Explore Services
                </ShinyButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#292929] bg-[#171717] p-4 shadow-2xl">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#FF8A45]/30 via-[#1f140f] to-[#080808]">
                  <Image
                    src="/images/fathima-hero.png"
                    alt={SITE_CONFIG.heroAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className="object-cover object-[50%_15%] scale-[1.08]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Education & Practical Journey */}
      <section className="border-t border-[#292929] bg-[#111111] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Journey & Education"
            title="Academic Foundation &"
            highlight="Practical Training"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#292929] bg-[#171717] p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF6B2C]/40 bg-[#FF6B2C]/10 text-[#FF6B2C]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#F5F5F5]">
                Bachelor of Business Administration (BBA)
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#FF8A45] uppercase">
                Currently Pursuing
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                Developing a strong foundation in business management, marketing
                principles, communication, and strategic decision-making, so
                every marketing idea connects back to real business goals.
              </p>
            </div>

            <div className="rounded-3xl border border-[#292929] bg-[#171717] p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF6B2C]/40 bg-[#FF6B2C]/10 text-[#FF6B2C]">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#F5F5F5]">
                Diploma in AI Integrated Digital Marketing
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#FF8A45] uppercase">
                Skillage Academy, Malappuram
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                Hands-on practical training across Social Media Marketing, Meta
                Ads, Google Ads, Content Strategy, SEO, and WordPress Web
                Design, using AI tools responsibly for audience research, content
                planning, and campaign analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Working Style */}
      <section className="border-t border-[#292929] bg-[#080808] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Working Style"
            title="What You Can Expect"
            highlight="When We Work Together"
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKING_STYLE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#292929] bg-[#171717] p-6 transition-colors hover:border-[#FF6B2C]/50"
                >
                  <Icon className="h-6 w-6 text-[#FF6B2C]" />
                  <h3 className="mt-4 text-lg font-bold text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Mission, Vision & Values */}
      <section className="border-t border-[#292929] bg-[#111111] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Philosophy"
            title="Mission, Vision &"
            highlight="Values"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#292929] bg-[#171717] p-7">
              <span className="text-xs font-semibold tracking-widest text-[#FF8A45] uppercase">
                01 / Mission
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#F5F5F5]">
                Building strong, authentic digital presence for businesses
                through smart, creative, and data-informed marketing strategies.
              </p>
            </div>
            <div className="rounded-3xl border border-[#292929] bg-[#171717] p-7">
              <span className="text-xs font-semibold tracking-widest text-[#FF8A45] uppercase">
                02 / Vision
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#F5F5F5]">
                Empowering brands in Malappuram, Kerala, and beyond with modern
                digital marketing that supports sustainable long-term growth.
              </p>
            </div>
            <div className="rounded-3xl border border-[#292929] bg-[#171717] p-7">
              <span className="text-xs font-semibold tracking-widest text-[#FF8A45] uppercase">
                03 / Values
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#F5F5F5]">
                Creativity, transparency, continuous learning, clear
                communication, and honest client-focused execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Skills & Certificates */}
      <Skills />

      {/* 6. Contact CTA */}
      <ContactCTA />
    </>
  );
}
