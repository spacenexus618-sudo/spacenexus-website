import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import Image from "next/image";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
    title: "White Papers — In-Depth Research for M&A & Due Diligence | SpaceNexus",
    description: "Download in-depth SpaceNexus white papers on AI-powered due diligence, virtual data room security, document automation, buyer engagement analytics, and deal workflow best practices.",
    alternates: { canonical: "https://spacenexus.net/resources/white-papers" },
    keywords: [
        "virtual data room white papers", "M&A due diligence research", "AI due diligence white paper",
        "VDR security white paper", "document automation white paper", "buyer engagement analytics",
    ],
    openGraph: {
        title: "White Papers — In-Depth Research for M&A & Due Diligence | SpaceNexus",
        description: "Download in-depth white papers on AI-powered due diligence, VDR security, document automation, and deal workflow best practices.",
        url: "https://spacenexus.net/resources/white-papers",
        type: "website",
    },
};

type WhitePaper = {
    title: string;
    category: string;
    description: string;
    contents: string[];
    icon: string;
    accent: string;
    image?: string;
};

const whitePapers: WhitePaper[] = [
    {
        title: "The Complete Guide to AI-Powered Due Diligence",
        category: "Artificial Intelligence",
        description:
            "How AI is reshaping document review, redaction, and Q&A in M&A. A practical framework for adopting AI without sacrificing control, accuracy, or compliance.",
        contents: [
            "Where AI delivers the biggest diligence gains",
            "Redaction, extraction, and classification workflows",
            "Keeping humans in the loop and audit-ready",
            "Measuring accuracy and reviewer productivity",
            "Implementation roadmap and common pitfalls",
        ],
        icon: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z",
        accent: "from-[#2563eb] to-[#7c3aed]",
        image: "/spacenexus/images/AI-Powered Due Diligence White Paper.png",
    },
    {
        title: "Virtual Data Room Security & Compliance in 2026",
        category: "Security",
        description:
            "A technical overview of encryption, access controls, audit trails, and compliance requirements every deal team should evaluate when selecting a VDR.",
        contents: [
            "Encryption at rest and in transit",
            "Role-based access, ethical walls, and view-only mode",
            "Audit trails, watermarking, and access expiration",
            "Mapping controls to SOC 2, GDPR, and HIPAA",
            "Vendor due diligence checklist",
        ],
        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
        accent: "from-[#1e3a8a] to-[#2563eb]",
        image: "/spacenexus/images/SpaceNexus Virtual Data Room Security.png",
    },
    {
        title: "Accelerating M&A with Automated Document Categorization",
        category: "Automation",
        description:
            "Reduce weeks of manual indexing to hours. Learn how intelligent tagging and folder structuring improve buyer experience and deal velocity.",
        contents: [
            "The cost of manual document indexing",
            "How AI tagging and folder structuring work",
            "Designing a buyer-friendly data room index",
            "Reducing diligence follow-up requests",
            "Before-and-after deal timelines",
        ],
        icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z",
        accent: "from-[#4f46e5] to-[#2563eb]",
        image: "/spacenexus/images/AI Document Categorization Flow.png",
    },
    {
        title: "Buyer Engagement Analytics: Reading the Deal Signals",
        category: "Analytics",
        description:
            "Turn document-view activity into actionable intelligence. Understand which bidders are serious, where diligence stalls, and how to prioritize your outreach.",
        contents: [
            "Which engagement signals actually matter",
            "Separating serious bidders from browsers",
            "Detecting stalled diligence early",
            "Turning analytics into outreach priorities",
            "Benchmarking buyer activity across deals",
        ],
        icon: "M13 10V3L4 14h7v7l9-11h-7z",
        accent: "from-[#7c3aed] to-[#2563eb]",
        image: "/spacenexus/images/Buyer Engagement Analytics Dashboard.png",
    },
    {
        title: "NPL Portfolio Due Diligence: A Data-Driven Playbook",
        category: "NPL",
        description:
            "Loan-level data, collateral valuation, and pricing methodology for non-performing loan portfolios. A step-by-step framework for running efficient NPL diligence.",
        contents: [
            "Loan-level data collection and validation",
            "Collateral valuation methodology",
            "Legal status and enforcement review",
            "Portfolio metrics and pricing signals",
            "Running efficient NPL diligence end to end",
        ],
        icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
        accent: "from-[#2563eb] to-[#0ea5e9]",
        image: "/spacenexus/images/NPL White Paper Analysis Dashboard.png",
    },
];

const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SpaceNexus White Papers",
    description: "In-depth white papers on AI-powered due diligence, VDR security, document automation, and deal workflows.",
    numberOfItems: whitePapers.length,
    itemListElement: whitePapers.map((wp, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: wp.title,
        description: wp.description,
        url: "https://spacenexus.net/resources/white-papers",
    })),
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Resources", item: "https://spacenexus.net/resources" },
        { "@type": "ListItem", position: 3, name: "White Papers", item: "https://spacenexus.net/resources/white-papers" },
    ],
};

export default function WhitePapersPage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa]">
            <Script id="white-papers-itemlist" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
            <Script id="white-papers-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <section className="pt-28 pb-16 bg-gradient-to-b from-white to-[#f8f9fa] border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                        <span>›</span>
                        <Link href="/resources" className="hover:text-[#2563eb] transition-colors">Resources</Link>
                        <span>›</span>
                        <span className="text-gray-900">White Papers</span>
                    </nav>
                    <p className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-4">Research Library</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">White Papers</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        In-depth, research-backed white papers on AI-powered due diligence, virtual data room security,
                        document automation, and deal workflow best practices — written for M&A, legal, and finance professionals.
                    </p>
                </div>
            </section>

            <section className="py-16 lg:py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whitePapers.map((wp) => (
                            <article
                                key={wp.title}
                                className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-[#2563eb]/40 hover:shadow-xl transition-all duration-300"
                            >
                                <div className={`relative h-40 bg-gradient-to-br ${wp.accent} overflow-hidden`}>
                                    {wp.image ? (
                                        <Image src={wp.image} alt={`${wp.title} cover`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                                    ) : (
                                        <>
                                            <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10" aria-hidden="true" />
                                            <div className="absolute right-10 top-4 w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm" aria-hidden="true" />
                                        </>
                                    )}
                                    {!wp.image && <div className="relative w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm text-white flex items-center justify-center">
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={wp.icon} />
                                        </svg>
                                    </div>}
                                </div>
                                <div className="flex flex-1 flex-col p-6">
                                    <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-2">{wp.category}</p>
                                    <h2 className="text-lg font-bold text-gray-900 leading-snug mb-3 group-hover:text-[#2563eb] transition-colors">
                                        {wp.title}
                                    </h2>
                                    <p className="text-sm text-gray-600 leading-relaxed flex-1">{wp.description}</p>
                                    <details className="group/details mt-5 border-t border-gray-100 pt-4">
                                        <summary className="flex items-center justify-between cursor-pointer list-none text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8] [&::-webkit-details-marker]:hidden">
                                            Read more
                                            <svg className="w-4 h-4 transition-transform duration-200 group-open/details:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                            </svg>
                                        </summary>
                                        <div className="mt-4">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">What&apos;s inside</p>
                                            <ul className="space-y-2">
                                                {wp.contents.map((c, ci) => (
                                                    <li key={ci} className="flex items-start gap-2 text-sm text-gray-600 leading-relaxed">
                                                        <span className="w-4 h-4 mt-0.5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                                                            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        </span>
                                                        {c}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </details>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gradient-to-br from-[#1e3a8a] to-[#2563eb]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Want a tailored deep dive?</h2>
                    <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                        Book a demo and our team will walk you through the frameworks in these white papers — applied to your specific deal workflow.
                    </p>
                    <Link href="/demo" className="inline-flex items-center px-8 py-3.5 bg-white text-[#2563eb] font-semibold rounded-full hover:bg-blue-50 transition-colors">
                        Request a demo →
                    </Link>
                </div>
            </section>

            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-08-01" />
            </div>
        </div>
    );
}
