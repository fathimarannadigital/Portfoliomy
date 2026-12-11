import type { Metadata } from "next";
import { Sparkles, BrainCircuit, MapPin, Lightbulb } from "lucide-react";
import ShinyButton from "@/components/ui/ShinyButton";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/services/ServiceCard";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import { SERVICE_PAGES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title:
    "Digital Marketing Services in Malappuram | Fathima Ranna | AI Digital Marketing Strategist",
  description:
    "Explore digital marketing services in Malappuram by Fathima Ranna: Content Marketing, Social Media Marketing, Web Development, and Performance Marketing.",
  alternates: { canonical: "/services" },
  openGraph: {
    title:
      "Digital Marketing Services in Malappuram | Fathima Ranna | AI Digital Marketing Strategist",
    description:
      "Content Marketing, Social Media Marketing, Web Development, and Performance Marketing tailored for growing brands.",
    url: `${SITE_CONFIG.url}/services`,
    images: [{ url: "/images/fathima-hero.png", alt: SITE_CONFIG.heroAlt }],
  },
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    desc: "Understand your business goals, target audience, competitors, and current digital footprint.",
  },
  {
    step: "02",
    title: "Plan",
    desc: "Map out the right channels, content pillars, messaging angles, and campaign structure.",
  },
  {
    step: "03",
    title: "Create",
    desc: "Craft brand-aligned copy, Canva creatives, ad concepts, or responsive website pages.",
  },
  {
    step: "04",
    title: "Launch",
    desc: "Publish your content, ads, or website cleanly with proper tracking and SEO basics.",
  },
  {
    step: "05",
    title: "Measure & Improve",
    desc: "Review real performance data, refine what works, and keep improving results over time.",
  },
];

const WHY_WORK_WITH_ME = [
  {
    title: "Creative Thinking + Strategy",
    desc: "Ideas are grounded in business goals and audience understanding, so creative work actually supports brand trust and enquiries.",
    icon: Lightbulb,
  },
  {
    title: "AI-Integrated Training",
    desc: "Backed by a Diploma in AI Integrated Digital Marketing and BBA studies, using AI tools thoughtfully for research, planning, and analysis.",
    icon: BrainCircuit,
  },
  {
    title: "Local Market Understanding",
    desc: "Based in Malappuram, Kerala, I understand how local audiences search, browse, and connect, while also supporting clients online.",
    icon: MapPin,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-[#080808] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-[340px] w-[420px] rounded-full bg-[#FF6B2C]/14 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#FF8A45] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B2C]" />
            {SITE_CONFIG.heroTagline}
          </span>
          <h1 className="mt-5 max-w-4xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.12] text-[#F5F5F5]">
            Creative Marketing Strategy{" "}
            <span className="text-[#FF6B2C]">Built to Grow Your Brand</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
            From content marketing and social media storytelling to performance
            ads and responsive websites, every service works together as one
            cohesive digital presence.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ShinyButton href="/contact" variant="primary">
              Discuss Your Project
            </ShinyButton>
            <ShinyButton href="#service-cards" variant="outline">
              Explore Services
            </ShinyButton>
          </div>
        </div>
      </section>

      {/* 2. Service Cards Grid (2x2 on desktop, 1 column on mobile) */}
      <section
        id="service-cards"
        className="border-t border-[#292929] bg-[#111111] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Services"
            title="Focused Services for"
            highlight="Modern Brands"
            description="Choose a dedicated service below to explore what is included, who it helps, and how we work together."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICE_PAGES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. How I Work (5-Step Process) */}
      <section className="border-t border-[#292929] bg-[#080808] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Process"
            title="How I"
            highlight="Work"
            description="A clear, collaborative workflow from first conversation to ongoing optimization."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#292929] bg-[#171717] p-6"
              >
                <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#FF6B2C]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Work With Me */}
      <section className="border-t border-[#292929] bg-[#111111] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Work With Me"
            title="Strategy, Clarity &"
            highlight="Real Execution"
            description="Practical digital marketing built around honest communication and consistent effort, never inflated promises."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_WORK_WITH_ME.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#292929] bg-[#171717] p-6 sm:p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 text-[#FF6B2C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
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

      {/* 5. FAQ */}
      <FAQ />

      {/* 6. Final CTA */}
      <ContactCTA />
    </>
  );
}
