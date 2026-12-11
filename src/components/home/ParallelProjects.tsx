"use client";

import React, { useState } from "react";
import { ArrowUpRight, X, CheckCircle2, Layers } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  PROJECTS_ROW_ONE,
  PROJECTS_ROW_TWO,
  type ProjectShowcaseItem,
} from "@/data/projects";

export default function ParallelProjects() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectShowcaseItem | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Work"
            title="Strategic"
            highlight="Campaigns & Frameworks"
            description="Explore the core marketing deliverables, campaign frameworks, and digital growth systems I craft for businesses and brands."
          />
          <p className="text-xs font-medium tracking-wider text-[#A1A1A1] uppercase">
            Hover to pause • Click any card to inspect
          </p>
        </div>
      </div>

      {/* Parallel Opposite-Direction Carousels */}
      <div className="mt-12 space-y-6">
        {/* Top Row: Right to Left */}
        <div className="marquee-pause-on-hover relative flex w-full overflow-x-auto sm:overflow-hidden [perspective:1200px]">
          <div
            style={{ "--marquee-duration": "34s" } as React.CSSProperties}
            className="animate-marquee-left flex w-max gap-5 px-4"
          >
            {[...PROJECTS_ROW_ONE, ...PROJECTS_ROW_ONE].map((project, idx) => (
              <ProjectArcCard
                key={`row1-${project.id}-${idx}`}
                project={project}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>

        {/* Bottom Row: Left to Right (different speed) */}
        <div className="marquee-pause-on-hover relative flex w-full overflow-x-auto sm:overflow-hidden [perspective:1200px]">
          <div
            style={{ "--marquee-duration": "44s" } as React.CSSProperties}
            className="animate-marquee-right flex w-max gap-5 px-4"
          >
            {[...PROJECTS_ROW_TWO, ...PROJECTS_ROW_TWO].map((project, idx) => (
              <ProjectArcCard
                key={`row2-${project.id}-${idx}`}
                project={project}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Case Study / Framework Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#292929] bg-[#111111] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#A1A1A1] transition-colors hover:border-[#FF6B2C] hover:text-[#F5F5F5]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#FF8A45] uppercase">
              {selectedProject.category}
            </span>

            <h3
              id="project-modal-title"
              className="mt-4 text-2xl font-bold text-[#F5F5F5] sm:text-3xl"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#A1A1A1]">
              {selectedProject.summary}
            </p>

            <div className="mt-6 rounded-2xl border border-[#292929] bg-[#171717] p-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A45]">
                Key Deliverables
              </h4>
              <ul className="mt-3 space-y-2">
                {selectedProject.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#F5F5F5]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B2C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A45]">
                Strategic Approach
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                {selectedProject.approach}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#292929] bg-[#171717] px-3 py-1 text-xs text-[#A1A1A1]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ProjectArcCard({
  project,
  onSelect,
}: {
  project: ProjectShowcaseItem;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group relative flex w-[290px] shrink-0 flex-col justify-between rounded-3xl border border-[#292929] bg-[#171717] p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF6B2C]/65 hover:shadow-[0_20px_50px_rgba(255,107,44,0.14)] sm:w-[340px]"
    >
      {/* Top visual header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#FF8A45] uppercase">
            {project.accentTag}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#292929] bg-[#111111] text-[#A1A1A1] transition-colors group-hover:border-[#FF6B2C] group-hover:bg-[#FF6B2C] group-hover:text-[#080808]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        {/* Abstract curved preview panel */}
        <div className="relative mt-5 flex h-28 items-center justify-between overflow-hidden rounded-2xl border border-[#292929]/80 bg-gradient-to-br from-[#111111] via-[#1c130f] to-[#FF6B2C]/20 p-4">
          <div className="flex flex-col">
            <span className="text-[11px] font-medium uppercase tracking-widest text-[#A1A1A1]">
              {project.category}
            </span>
            <span className="mt-1 text-xs text-[#FF8A45]">
              {project.deliverables.length} Core Deliverables
            </span>
          </div>
          <Layers className="h-8 w-8 text-[#FF6B2C]/60 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#FF6B2C]" />
        </div>

        <h3 className="mt-5 text-lg font-bold text-[#F5F5F5] transition-colors group-hover:text-[#FF8A45]">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A1A1A1]">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#292929] pt-4 text-xs font-semibold text-[#F5F5F5]">
        <span>View Project</span>
        <span className="text-[#FF6B2C] transition-transform group-hover:translate-x-1">
          &rarr;
        </span>
      </div>
    </button>
  );
}
