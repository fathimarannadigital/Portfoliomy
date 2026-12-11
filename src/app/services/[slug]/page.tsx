import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  Wrench,
  Sparkles,
} from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ShinyButton from "@/components/ui/ShinyButton";
import ServiceIcon from "@/components/services/ServiceIcon";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import OtherServices from "@/components/services/OtherServices";
import { SERVICE_PAGES } from "@/data/services";
import { PROJECTS_ROW_ONE, PROJECTS_ROW_TWO } from "@/data/projects";
import { SITE_CONFIG } from "@/lib/utils";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: "website",
      title: service.seo.title,
      description: service.seo.description,
      url: `${SITE_CONFIG.url}/services/${service.slug}`,
      images: [{ url: "/images/fathima-hero.png", alt: SITE_CONFIG.heroAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const allProjects = [...PROJECTS_ROW_ONE, ...PROJECTS_ROW_TWO];
  const relatedProjects = allProjects.filter((p) =>
    service.relatedProjectSlugs.includes(p.id)
  );

  // Structured Data: Service, BreadcrumbList, FAQPage
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.seo.description,
        url: `${SITE_CONFIG.url}/services/${service.slug}`,
        provider: {
          "@type": "Person",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          jobTitle: SITE_CONFIG.primaryKeyword,
        },
        areaServed: {
          "@type": "City",
          name: "Malappuram",
          containedInPlace: {
            "@type": "State",
            name: "Kerala",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_CONFIG.url}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${SITE_CONFIG.url}/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-[#080808] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-[340px] w-[420px] rounded-full bg-[#FF6B2C]/14 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#FF8A45] uppercase">
            <ServiceIcon name={service.icon} className="h-3.5 w-3.5 text-[#FF6B2C]" />
            {SITE_CONFIG.heroTagline}
          </div>

          <h1 className="mt-5 max-w-4xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.12] text-[#F5F5F5]">
            {service.heroHeading}{" "}
            <span className="text-[#FF6B2C]">in Malappuram</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
            {service.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ShinyButton
              href={`/contact?service=${service.slug}`}
              variant="primary"
            >
              Discuss This Service
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ShinyButton>
            <ShinyButton href="#related-work" variant="outline">
              View Related Work
            </ShinyButton>
          </div>
        </div>
      </section>

      {/* 2. Overview */}
      <section className="border-t border-[#292929] bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
              Overview
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
              How {service.title} Helps Your Business
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
              {service.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. What's Included */}
      <section className="border-t border-[#292929] bg-[#080808] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
            Deliverables
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
            What&apos;s <span className="text-[#FF6B2C]">Included</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.included.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#292929] bg-[#171717] p-6 transition-colors hover:border-[#FF6B2C]/50"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#FF6B2C]"
                  aria-hidden="true"
                />
                <h3 className="mt-3.5 text-base font-bold text-[#F5F5F5] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Who It's For & 6. Tools and Platforms */}
      <section className="border-t border-[#292929] bg-[#111111] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Who It's For */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
                <Users className="h-4 w-4 text-[#FF6B2C]" aria-hidden="true" />
                Ideal Fit
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                Who It&apos;s For
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.audience.map((aud) => (
                  <div
                    key={aud}
                    className="rounded-2xl border border-[#292929] bg-[#171717] p-5 text-sm leading-relaxed text-[#F5F5F5]"
                  >
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#FF6B2C]" />
                    {aud}
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Platforms */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
                <Wrench className="h-4 w-4 text-[#FF6B2C]" aria-hidden="true" />
                Stack
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                Tools &amp; Platforms
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {service.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#292929] bg-[#171717] px-4 py-2 text-sm font-medium text-[#F5F5F5]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. My Process */}
      <section className="border-t border-[#292929] bg-[#080808] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
            Workflow
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
            My <span className="text-[#FF6B2C]">Process</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#292929] bg-[#171717] p-6"
              >
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#FF8A45] sm:text-lg">
                  {item.step}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Related Work */}
      <section
        id="related-work"
        className="border-t border-[#292929] bg-[#111111] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
            Portfolio Examples
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
            Related <span className="text-[#FF6B2C]">Work</span>
          </h2>

          {relatedProjects.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#292929] bg-[#171717] p-6"
                >
                  <div>
                    <span className="rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#FF8A45] uppercase">
                      {project.category}
                    </span>
                    <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F5F5F5]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#292929] pt-4">
                    {project.deliverables.map((del) => (
                      <span
                        key={del}
                        className="rounded-full border border-[#292929] bg-[#111111] px-2.5 py-1 text-xs text-[#D4D4D4]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-[#292929] bg-[#171717] p-8 text-center text-sm text-[#A1A1A1]">
              [Placeholder: add real {service.title.toLowerCase()} project here]
            </div>
          )}
        </div>
      </section>

      {/* 8. Service-Specific FAQ */}
      <section className="border-t border-[#292929] bg-[#080808] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
              Questions
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
              {service.title} <span className="text-[#FF6B2C]">FAQs</span>
            </h2>
          </div>

          <div className="mt-10">
            <ServiceFAQ items={service.faqs} serviceTitle={service.title} />
          </div>
        </div>
      </section>

      {/* 9. Other Services */}
      <OtherServices currentSlug={service.slug} />

      {/* 10. Final CTA with ?service=<slug> pre-selection */}
      <section className="relative overflow-hidden border-t border-[#292929] bg-[#111111] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B2C]/15 blur-[120px]"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-4 py-1 text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B2C]" />
            Ready to Start?
          </span>
          <h2 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-[clamp(1.65rem,3.6vw,2.65rem)] font-bold leading-[1.12] text-[#F5F5F5]">
            Interested in{" "}
            <span className="text-[#FF6B2C]">{service.title}?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#A1A1A1]">
            Share your goals and let&apos;s plan the right approach for your
            brand.
          </p>
          <div className="mt-8 flex justify-center">
            <ShinyButton
              href={`/contact?service=${service.slug}`}
              variant="primary"
            >
              Let&apos;s Talk About {service.title}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ShinyButton>
          </div>
        </div>
      </section>
    </>
  );
}
