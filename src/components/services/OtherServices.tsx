import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_PAGES } from "@/data/services";
import ServiceIcon from "@/components/services/ServiceIcon";

export default function OtherServices({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const others = SERVICE_PAGES.filter((s) => s.slug !== currentSlug);

  return (
    <section className="border-t border-[#292929] bg-[#080808] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.16em] text-[#FF8A45] uppercase">
              Explore More
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
              Other <span className="text-[#FF6B2C]">Services</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-[#FF6B2C] transition-colors hover:text-[#FF8A45]"
          >
            View All Services →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {others.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#292929] bg-[#171717] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B2C]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 text-[#FF6B2C]">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A1A1A1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6B2C]" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F5F5F5] group-hover:text-[#FF8A45]">
                  {service.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A1A1A1] sm:text-sm">
                  {service.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
