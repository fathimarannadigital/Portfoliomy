import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Service } from "@/data/services";
import ServiceIcon from "@/components/services/ServiceIcon";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-[#292929] bg-[#171717] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B2C]/65 hover:shadow-[0_18px_48px_rgba(255,107,44,0.16)] sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF6B2C]/40 bg-[#FF6B2C]/10 text-[#FF6B2C] transition-colors group-hover:bg-[#FF6B2C] group-hover:text-[#080808]">
            <ServiceIcon name={service.icon} className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-[#292929] bg-[#111111] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#FF8A45] uppercase">
            Service
          </span>
        </div>

        <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F5F5F5] transition-colors group-hover:text-[#FF8A45] sm:text-2xl">
          <Link href={`/services/${service.slug}`}>{service.title}</Link>
        </h3>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
          {service.shortDescription}
        </p>

        <ul className="mt-5 space-y-2 border-t border-[#292929] pt-5">
          {service.included.slice(0, 4).map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-2.5 text-sm text-[#D4D4D4]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B2C]" />
              <span>{item.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-[#292929] pt-4">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6B2C] transition-colors hover:text-[#FF8A45]"
        >
          Learn More
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
