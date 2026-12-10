import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../components/LastUpdated";
import CaseStudyExplorer, { type CaseStudyPreview } from "./CaseStudyExplorer";

export const metadata: Metadata = {
    title: "Case Studies — Client Success Stories | SpaceNexus",
    description: "Real-world case studies from SpaceNexus clients. Startup fundraising, M&A transactions, and enterprise deal success stories — with metrics and outcomes.",
    alternates: { canonical: "https://spacenexus.net/case-studies" },
    keywords: [
        "SpaceNexus case studies", "VDR success stories", "data room case study",
        "M&A case study", "fundraising case study", "client success",
    ],
    openGraph: {
        title: "Case Studies — Client Success Stories | SpaceNexus",
        description: "Real-world case studies from SpaceNexus clients. Startup fundraising, M&A transactions, and enterprise deal success stories.",
        url: "https://spacenexus.net/case-studies",
    },
};

const caseStudyPreviews: CaseStudyPreview[] = [
    {
        title: "Enterprise SaaS Strategic Acquisition",
        industry: "Enterprise SaaS",
        group: "M&A Transactions",
        description: "A multi-country acquisition required buy-side diligence across technology, customer contracts, intellectual property, and international employment records.",
        outcome: "The deal closed ahead of its original 12-week target.",
        href: "/m-a-case-studies#case-study-1",
    },
    {
        title: "Healthcare & Life Sciences Cross-Border Acquisition",
        industry: "Healthcare & Life Sciences",
        group: "M&A Transactions",
        description: "A cross-border acquisition involved clinical trial data, regulatory submissions, and regional data residency requirements.",
        outcome: "GDPR and FDA requirements were met simultaneously, with zero data residency incidents.",
        href: "/m-a-case-studies#case-study-2",
    },
    {
        title: "Private Equity Industrial Buyout",
        industry: "Private Equity",
        group: "M&A Transactions",
        description: "A middle-market buyout ran parallel buy-side and debt-syndicate diligence processes with separate access controls.",
        outcome: "Both diligence processes ran in parallel, and debt financing closed ahead of the buy-side close.",
        href: "/m-a-case-studies#case-study-3",
    },
    {
        title: "AI Growth Round and Secondary Tender",
        industry: "Technology / AI",
        group: "M&A Transactions",
        description: "A late-stage AI company coordinated primary growth investment and a secondary tender offer in parallel.",
        outcome: "The primary and secondary processes closed simultaneously, and the tender offer was oversubscribed.",
        href: "/m-a-case-studies#case-study-4",
    },
    {
        title: "Consumer & Retail Carve-Out Divestiture",
        industry: "Consumer & Retail",
        group: "M&A Transactions",
        description: "A carve-out sale involved separating deal documents from parent-company materials while managing competing bidders and TSA records.",
        outcome: "The deal closed above the initial bid from the winning buyer.",
        href: "/m-a-case-studies#case-study-5",
    },
    {
        title: "Commercial Real Estate Portfolio Acquisition",
        industry: "Real Estate",
        group: "M&A Transactions",
        description: "A multi-property acquisition organized title, environmental, lease, tenant, and zoning diligence across separate property workspaces.",
        outcome: "Per-property diligence finished in roughly half the industry average.",
        href: "/m-a-case-studies#case-study-6",
    },
    {
        title: "AI Infrastructure Seed Round",
        industry: "AI Infrastructure",
        group: "Startup Fundraising",
        description: "A first-time founder prepared an investor data room and coordinated diligence during a time-sensitive seed round.",
        outcome: "The round closed in 8 weeks against a 12-week target, with three term sheets by week 6.",
        href: "/startup-fundraising-case-studies#case-study-1",
    },
    {
        title: "Healthcare SaaS Series A",
        industry: "Healthcare & Life Sciences",
        group: "Startup Fundraising",
        description: "A Series A process shared customer contracts, HIPAA documentation, and security reports with eight interested funds.",
        outcome: "The Series A closed at 2× oversubscription and 40% above the initial target.",
        href: "/startup-fundraising-case-studies#case-study-2",
    },
    {
        title: "Developer Tools Series B",
        industry: "Developer Tools",
        group: "Startup Fundraising",
        description: "A growth round coordinated commercial diligence on customer cohorts, churn, expansion metrics, and international plans.",
        outcome: "Data room management fell from 20+ hours to 8 hours per week, and the round closed 6 weeks early.",
        href: "/startup-fundraising-case-studies#case-study-3",
    },
    {
        title: "Climate Tech Bridge Round",
        industry: "Climate Tech",
        group: "Startup Fundraising",
        description: "A bridge round gave existing investors a shared diligence room with materials tailored to their different requirements.",
        outcome: "The bridge round closed in 3 weeks and extended runway by 12 months.",
        href: "/startup-fundraising-case-studies#case-study-4",
    },
    {
        title: "Fintech Strategic Investment",
        industry: "Fintech",
        group: "Startup Fundraising",
        description: "A Series C and strategic investment process used separate permissions and audit trails for each investor group.",
        outcome: "Both rounds closed, with total capital raised 40% above the original Series C target.",
        href: "/startup-fundraising-case-studies#case-study-5",
    },
    {
        title: "Enterprise AI Stealth Fundraise",
        industry: "Enterprise AI",
        group: "Startup Fundraising",
        description: "A stealth-mode company shared proprietary technical and commercial materials with selected investors under restricted access.",
        outcome: "Both rounds closed while the company maintained stealth and reported zero confidentiality incidents.",
        href: "/startup-fundraising-case-studies#case-study-6",
    },
];

const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SpaceNexus Case Studies",
    description: "Real-world client success stories across startup fundraising and M&A transactions.",
    numberOfItems: caseStudyPreviews.length,
    itemListElement: caseStudyPreviews.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.title,
        description: c.description,
        url: `https://spacenexus.net${c.href}`,
    })),
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://spacenexus.net/case-studies" },
    ],
};

export default function CaseStudiesIndexPage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa]">
            <Script id="case-studies-itemlist" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
            <Script id="case-studies-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <section className="pt-28 pb-16 bg-gradient-to-b from-white to-[#f8f9fa] border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                        <span>›</span>
                        <span className="text-gray-900">Case Studies</span>
                    </nav>
                    <p className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-4">Client Success</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Case Studies</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">Real-world results from SpaceNexus clients. See how deal teams across startup fundraising and M&A transactions use our platform to close faster, stay organized, and impress their counterparties.</p>
                </div>
            </section>

            <section className="py-12 sm:py-16">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <CaseStudyExplorer studies={caseStudyPreviews} />
                </div>
            </section>
        
            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-08-01" />
            </div></div>
    );
}
