"use client";

import Link from "next/link";
import { useState } from "react";

export type CaseStudyPreview = {
  title: string;
  industry: string;
  group: "M&A Transactions" | "Startup Fundraising";
  description: string;
  outcome: string;
  href: string;
};

const filters = [
  "All case studies",
  "M&A Transactions",
  "Startup Fundraising",
  "Enterprise SaaS",
  "Healthcare & Life Sciences",
  "Private Equity",
  "Technology / AI",
  "Consumer & Retail",
  "Real Estate",
  "AI Infrastructure",
  "Developer Tools",
  "Climate Tech",
  "Fintech",
  "Enterprise AI",
];

export default function CaseStudyExplorer({ studies }: { studies: CaseStudyPreview[] }) {
  const [activeFilter, setActiveFilter] = useState("All case studies");
  const visibleStudies = activeFilter === "All case studies"
    ? studies
    : studies.filter((study) => study.group === activeFilter || study.industry === activeFilter);

  return (
    <>
      <section aria-labelledby="case-study-categories">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#2563eb]">Browse stories</p>
            <h2 id="case-study-categories" className="text-2xl font-bold text-gray-900 sm:text-3xl">Explore by industry</h2>
          </div>
          <p className="text-sm text-gray-500">{visibleStudies.length} case studies</p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4" aria-label="Filter case studies">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`flex min-h-14 items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition-colors sm:px-4 ${
                  isActive
                    ? "border-blue-200 bg-blue-50 font-semibold text-[#2563eb]"
                    : "border-gray-200 bg-white text-gray-600 hover:border-blue-200 hover:text-[#2563eb]"
                }`}
              >
                <svg className="h-7 w-7 shrink-0 text-[#168fc4]" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="8" cy="9" r="3" />
                  <circle cx="24" cy="8" r="3" />
                  <circle cx="16" cy="24" r="3" />
                  <path d="m10.5 10.5 4 10m7-10-4 10M11 9h10" />
                </svg>
                <span>{filter}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Case study stories" className="mt-12 space-y-6">
        {visibleStudies.map((study) => (
          <article key={study.href} className="group rounded-2xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-7">
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563eb]">{study.group}</span>
                <span className="text-xs text-gray-500">{study.industry}</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold leading-snug text-gray-900 group-hover:text-[#2563eb] sm:text-2xl">{study.title}</h3>
              <p className="max-w-4xl text-sm leading-relaxed text-gray-600 sm:text-base">{study.description}</p>
              <div className="mt-5 flex flex-col gap-4 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-700"><span className="font-semibold text-gray-900">SpaceNexus outcome: </span>{study.outcome}</p>
                <Link href={study.href} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563eb] hover:underline">
                  Read case study <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
