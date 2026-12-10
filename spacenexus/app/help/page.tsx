import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../components/LastUpdated";

export const metadata: Metadata = {
  title: "SpaceNexus Help Center | Guides, Tutorials & FAQs",
  description:
    "Find SpaceNexus data room setup guides, workflow tutorials, security documentation, and answers to common questions.",
  alternates: { canonical: "https://spacenexus.net/help" },
  openGraph: {
    title: "SpaceNexus Help Center | Guides, Tutorials & FAQs",
    description:
      "Browse SpaceNexus setup guides, workflow tutorials, security documentation, and FAQs.",
    url: "https://spacenexus.net/help",
    type: "website",
  },
};

const helpSections = [
  {
    title: "Getting started",
    image: "/spacenexus/screenshots/vdr-dashboard.png",
    imageAlt: "SpaceNexus virtual data room dashboard",
    description: "Set up your SpaceNexus account and watch the current video walkthroughs.",
    links: [
      { title: "Getting started", href: "/get-started" },
      { title: "Watch SpaceNexus videos", href: "/tutorials" },
    ],
  },
  {
    title: "Data room tools",
    image: "/spacenexus/screenshots/secure data room.jpeg",
    imageAlt: "SpaceNexus secure data room workspace",
    description: "Explore the data room, document, and permission features used to manage deal materials.",
    links: [
      { title: "Data room features", href: "/features/data-room" },
      { title: "Document and user permissions", href: "/features/users-permissions" },
    ],
  },
  {
    title: "Deal workflows",
    image: "/spacenexus/screenshots/vdr-deals.png",
    imageAlt: "SpaceNexus deals management workspace",
    description: "Learn about deal management and structured Q&A workflows.",
    links: [
      { title: "Deal management", href: "/features/deals" },
      { title: "Q&A workflow features", href: "/features/qa" },
      { title: "How to start a new deal video", href: "/tutorials" },
    ],
  },
  {
    title: "Security and compliance",
    image: "/spacenexus/screenshots/security complince.jpeg",
    imageAlt: "SpaceNexus security and compliance controls",
    description: "Review SpaceNexus security information and answers to common security questions.",
    links: [
      { title: "Security overview", href: "/security" },
      { title: "VDR security FAQ", href: "/faq/vdr-security" },
      { title: "VDR compliance FAQ", href: "/faq/vdr-compliance" },
    ],
  },
  {
    title: "Deal preparation checklists",
    image: "/spacenexus/images/AI Document Workflow Dashboard.png",
    imageAlt: "SpaceNexus document workflow dashboard",
    description: "Use practical checklists and templates to prepare diligence materials.",
    links: [
      { title: "Due diligence checklist", href: "/checklists/due-diligence-checklist" },
      { title: "Investor data room checklist", href: "/checklists/investor-data-room" },
      { title: "Checklist templates", href: "/checklists/templates" },
    ],
  },
  {
    title: "FAQs and troubleshooting",
    image: "/spacenexus/screenshots/vdr-qa.png",
    imageAlt: "SpaceNexus Q&A workspace",
    description: "Find answers to common questions about data rooms, security, and compliance.",
    links: [
      { title: "All FAQs", href: "/faq" },
      { title: "Data room FAQ", href: "/faq/data-room" },
      { title: "VDR security FAQ", href: "/faq/vdr-security" },
      { title: "VDR compliance FAQ", href: "/faq/vdr-compliance" },
    ],
  },
];

const helpSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "SpaceNexus Help Center",
  description: metadata.description,
  url: "https://spacenexus.net/help",
  hasPart: helpSections.flatMap((section) =>
    section.links.map((link) => ({
      "@type": "WebPage",
      name: link.title,
      url: `https://spacenexus.net${link.href}`,
    })),
  ),
};

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Script
        id="help-center-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(helpSchema) }}
      />

      <section className="border-b border-gray-100 bg-gradient-to-b from-white to-[#f8f9fa] pt-28 pb-12 sm:pt-32 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-8 flex items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-[#2563eb]">Home</Link>
            <span aria-hidden="true">›</span>
            <span className="text-gray-900">Help Center</span>
          </nav>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#2563eb]">SpaceNexus documentation</p>
          <h1 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">Help Center</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">
            Find practical guides for setting up a data room, managing deal workflows, and keeping documents secure.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {helpSections.map((section, index) => (
              <section key={section.title} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="relative h-44 bg-slate-100 sm:h-48">
                  <Image
                    src={section.image}
                    alt={section.imageAlt}
                    width={960}
                    height={480}
                    unoptimized
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-[#2563eb]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h2 className="mb-2 text-xl font-semibold text-gray-900">{section.title}</h2>
                  <p className="mb-5 text-sm leading-relaxed text-gray-600">{section.description}</p>
                  <ul className="space-y-3 border-t border-gray-100 pt-4">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="group inline-flex items-center gap-2 text-sm font-medium text-[#2563eb] transition-colors hover:text-blue-800">
                          <span>{link.title}</span>
                          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>

        </div>
      </section>

      <div className="border-t border-gray-100 py-6 text-center">
        <LastUpdated date="2026-12-10" />
      </div>
    </div>
  );
}
