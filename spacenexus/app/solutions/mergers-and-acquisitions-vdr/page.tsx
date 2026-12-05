import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import type { Metadata } from "next";
import LastUpdated from "../../components/LastUpdated";
import AnswerBlock from "../../components/AnswerBlock";

export const metadata: Metadata = {
    title: "M&A Virtual Data Room Software",
    description: "Explore M&A virtual data room workflows for sell-side and buy-side diligence, including transaction roles, document organization, access questions, Q&A ownership, and evaluation criteria.",
    alternates: {
        canonical: "https://spacenexus.net/solutions/mergers-and-acquisitions-vdr",
    },
    openGraph: {
        title: "M&A Virtual Data Room Software | SpaceNexus",
        description: "Explore M&A virtual data room workflows, document organization, access questions, Q&A ownership, and evaluation criteria.",
        url: "https://spacenexus.net/solutions/mergers-and-acquisitions-vdr",
    },
    keywords: [
        "M&A VDR",
        "virtual data room mergers acquisitions",
        "M&A due diligence software",
        "sell-side data room",
        "buy-side due diligence",
        "M&A data room software",
        "merger acquisition virtual data room",
    ],
};

const stages = [
    {
        stage: "1",
        title: "Deal Preparation",
        description: "The seller and its advisers identify the materials in scope, assign document owners, and prepare a reviewable index. Sensitive information may require additional review before it is shared.",
        features: ["Agree on workstreams and document owners", "Track source, version, and review status", "Identify information that needs review before disclosure"],
        color: "bg-blue-50 border-blue-200 text-blue-700",
        dot: "bg-blue-500",
    },
    {
        stage: "2",
        title: "Bidder Access Planning",
        description: "Define which participants need access, who approves it, and what each group may view or download. Confirm how a provider handles identity checks, confidentiality steps, and access changes.",
        features: ["List bidder groups and approval owners", "Set document-level access requirements", "Record NDA and access-change procedures"],
        color: "bg-purple-50 border-purple-200 text-purple-700",
        dot: "bg-purple-500",
    },
    {
        stage: "3",
        title: "Due Diligence & Q&A",
        description: "During diligence, questions move between bidders, advisers, and subject-matter experts. Establish a consistent process for review, ownership, approval, and communicating final responses.",
        features: ["Group questions by diligence workstream", "Assign an owner and internal review step", "Track status, deadlines, and supporting materials"],
        color: "bg-orange-50 border-orange-200 text-orange-700",
        dot: "bg-orange-500",
    },
    {
        stage: "4",
        title: "Activity Review & Closing Handoff",
        description: "Before a transaction closes, review outstanding questions, document gaps, participant access, and the records that need to be retained or transferred under the parties' process.",
        features: ["Reconcile open questions and missing materials", "Review available activity records with the provider", "Document retention and closing-handoff requirements"],
        color: "bg-green-50 border-green-200 text-green-700",
        dot: "bg-green-500",
    },
];

const evaluationCriteria = [
    { title: "Document organization", desc: "Ask how folders, versions, ownership, and review status are handled for your deal." },
    { title: "Participant access", desc: "Confirm how bidder groups, approvals, access changes, and download rules work." },
    { title: "Question management", desc: "Review how questions are assigned, approved, answered, and retained." },
    { title: "Activity and exports", desc: "Ask what activity records are available, how they can be reviewed, and what can be exported." },
    { title: "Sensitive information", desc: "Confirm what review or redaction tools are available and what remains a manual responsibility." },
    { title: "Plan and data terms", desc: "Verify current pricing, plan limits, support, retention, and data-handling terms in writing." },
];

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "M&A Virtual Data Room",
    description: "Information about evaluating virtual data room workflows for mergers and acquisitions due diligence.",
    url: "https://spacenexus.net/solutions/mergers-and-acquisitions-vdr",
    serviceType: "Virtual Data Room",
    provider: {
        "@type": "Organization",
        name: "SpaceNexus",
        url: "https://spacenexus.net",
    },
};

const faqItems = [
    {
        question: "What is an M&A virtual data room?",
        answer: "An M&A virtual data room is an online workspace used to organize and share confidential transaction materials with approved participants during due diligence. Buyers and sellers should confirm access, question-management, reporting, and data-handling details with each provider.",
    },
    {
        question: "What documents are commonly included?",
        answer: "Depending on the transaction, diligence materials may include financial statements, corporate records, material contracts, intellectual property records, employee information, regulatory filings, customer and supplier information, and litigation or property documents. The parties and their advisers determine the appropriate scope.",
    },
    {
        question: "How should bidder access be planned?",
        answer: "List participant groups, identify who approves access, decide which materials each group may view or download, and document how access changes are reviewed. Confirm that a provider can support the specific controls your transaction requires.",
    },
    {
        question: "What should we ask during a VDR evaluation?",
        answer: "Ask the provider to demonstrate document organization, participant access changes, question assignment and approval, available activity records and exports, data-handling terms, plan limits, and support. Verify claims and pricing against current written documentation.",
    },
];

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://spacenexus.net/solutions" },
        { "@type": "ListItem", position: 3, name: "M&A Virtual Data Room", item: "https://spacenexus.net/solutions/mergers-and-acquisitions-vdr" },
    ],
};

export default function MAVDRPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <main className="pt-20 lg:pt-24">
            {/* Hero */}
            <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#f8f9fa]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-[#2563eb] text-xs font-semibold px-4 py-2 rounded-full mb-6">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                            </svg>
                            M&amp;A Solution
                        </div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            The Virtual Data Room Built for{" "}
                            <span className="text-[#2563eb]">Mergers &amp; Acquisitions</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                            Use this guide to map sell-side and buy-side diligence workflows, organize transaction materials, plan participant access, and identify what to verify when evaluating a virtual data room.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/demo" className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">
                                Request M&amp;A Demo
                                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                            <Link href="/features" className="inline-flex items-center px-8 py-4 text-base font-semibold text-gray-700 border border-gray-200 hover:border-[#2563eb]/40 rounded-full transition-all duration-200">
                                Explore Features
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <AnswerBlock text="An M&A virtual data room is used to organize confidential transaction documents, manage participant access, coordinate diligence questions, and review available activity records. Confirm specific controls, data practices, support, and pricing directly with each provider." />

            {/* Deal Stages */}
            <section className="py-16 lg:py-20 bg-[#f8f9fa]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            A typical M&amp;A data-room workflow
                        </h2>
                        <p className="text-gray-600 max-w-xl mx-auto">
                            Transaction teams commonly plan these stages from preparation through closing. Responsibilities and tools vary by deal and provider.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                        {stages.map((s) => (
                            <div key={s.stage} className={`rounded-2xl border p-7 ${s.color}`}>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`w-8 h-8 rounded-full ${s.dot} text-white text-sm font-bold flex items-center justify-center`}>{s.stage}</span>
                                    <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">{s.description}</p>
                                <ul className="space-y-1.5">
                                    {s.features.map((f) => (
                                        <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                                            <svg className="w-4 h-4 text-[#2563eb] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    </div>
                </section>

                {/* SpaceNexus capabilities by M&amp;A diligence stage */}
                <section className="py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">How SpaceNexus supports each M&amp;A diligence stage</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Verified product capabilities mapped to the diligence stages buyers and sellers manage in a data room.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    stage: "Deal preparation",
                                    caps: ["Organize documents by workstream", "Bulk upload with AI auto-categorization", "Set NDA click-through enforcement"],
                                },
                                {
                                    stage: "Bidder access planning",
                                    caps: ["Granular folder, document, and page permissions", "Dynamic watermarking on downloads", "Ethical walls between bidder groups"],
                                },
                                {
                                    stage: "Due diligence &amp; Q&amp;A",
                                    caps: ["Structured Q&amp;A with routing and audit trail", "OCR full-text search across 100+ file types", "Real-time buyer engagement analytics"],
                                },
                                {
                                    stage: "Activity review &amp; closing",
                                    caps: ["Tamper-evident audit trail of all access events", "Export Q&amp;A and activity records", "SOC 2 Type II certified environment"],
                                },
                            ].map((item) => (
                                <div key={item.stage} className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                    <h3 className="text-base font-bold text-gray-900 mb-3">{item.stage}</h3>
                                    <ul className="space-y-2 text-sm text-gray-600">
                                        {item.caps.map((cap) => (
                                            <li key={cap} className="flex items-start gap-2">
                                                <span className="w-4 h-4 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5 text-[10px]">✓</span>
                                                {cap}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Dashboard screenshot */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-5">What to evaluate in an M&amp;A VDR</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Ask providers to demonstrate the steps that matter to your transaction. Use these criteria to compare workflow fit, verify current availability, and record any plan or data-handling limits.
                            </p>
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {evaluationCriteria.map((criterion) => (
                                    <div key={criterion.title} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <p className="text-sm font-bold text-gray-900 mb-1">{criterion.title}</p>
                                        <p className="text-xs text-gray-600 leading-relaxed">{criterion.desc}</p>
                                    </div>
                                ))}
                            </div>
                            <Link href="/demo" className="inline-flex items-center px-7 py-3 text-sm font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/20">
                                Discuss your workflow
                                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                        <div className="relative">
                            <div className="bg-gray-800 rounded-t-xl px-4 py-3 flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-yellow-400" /><div className="w-3 h-3 rounded-full bg-green-400" />
                                <div className="flex-1 bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-600 ml-3">app.spacenexus.net / deals</div>
                            </div>
                            <div className="border border-gray-200 border-t-0 rounded-b-xl overflow-hidden shadow-2xl shadow-gray-900/10">
                                <Image src="/spacenexus/screenshots/vdr-deals.png" alt="SpaceNexus deal management interface" width={1200} height={675} className="w-full h-auto" />
                            </div>
                            <div className="absolute -inset-4 bg-blue-500/10 blur-2xl rounded-3xl -z-10" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-[#f8f9fa]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">M&amp;A VDR evaluation FAQs</h2>
                    <div className="space-y-4">
                        {faqItems.map((faq) => (
                            <article key={faq.question} className="rounded-xl border border-gray-200 bg-white p-6">
                                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related Links */}
            <section className="py-10 bg-white border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <p className="text-sm font-semibold text-gray-700 mb-4">Continue exploring</p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link href="/ma-data-room-providers" className="text-sm font-semibold text-[#2563eb] hover:underline">
                            M&amp;A Data Room Providers (2026 Ranking) →
                        </Link>
                        <span className="text-gray-300">|</span>
                        <Link href="/virtual-data-room-providers" className="text-sm font-semibold text-[#2563eb] hover:underline">
                            All Data Room Providers →
                        </Link>
                        <span className="text-gray-300">|</span>
                        <Link href="/solutions/ma-document-sharing" className="text-sm font-semibold text-[#2563eb] hover:underline">
                            M&amp;A Document Sharing →
                        </Link>
                        <span className="text-gray-300">|</span>
                        <Link href="/competitors/datasite-alternative" className="text-sm font-semibold text-[#2563eb] hover:underline">
                            SpaceNexus vs Datasite →
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-[#f8f9fa]">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Review your M&amp;A diligence workflow</h2>
                    <p className="text-gray-600 mb-8">Discuss transaction stages, participant groups, required records, and the questions you need to verify in a product evaluation.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/demo" className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">Request a Demo</Link>
                        <Link href="/pricing" className="inline-flex items-center px-8 py-4 text-base font-semibold text-gray-700 border border-gray-200 hover:border-[#2563eb]/40 rounded-full transition-all duration-200">View Pricing</Link>
                    </div>
                </div>
            </section>
                    {/* Related VDR Resources */}
            <section className="py-14 lg:py-20 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Related VDR Resources</p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Continue exploring VDR resources</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Link
                            href="/industries/investment-banking"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">M&A advisory workflows, multi-bidder processes, and pitch materials.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">For investment banks →</h3>
                        </Link>
                        <Link
                            href="/industries/private-equity"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Buy-side due diligence and sell-side portfolio exits.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">For private equity →</h3>
                        </Link>
                        <Link
                            href="/industries/law-firms"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Matter-specific document exchange and coordination topics for legal teams.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">For law firms →</h3>
                        </Link>
                        <Link
                            href="/ma-data-room-providers"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Comparison information for providers serving M&amp;A transactions.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">M&A data room providers (2026) →</h3>
                        </Link>
                        <Link
                            href="/checklists/due-diligence-checklist"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">A due diligence checklist organized around common workstreams.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">M&A due diligence checklist →</h3>
                        </Link>
                        <Link
                            href="/features/data-room"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Review current information about data-room features.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">VDR data room features →</h3>
                        </Link>
                        <Link
                            href="/features/qa"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Feature</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Q&amp;A workflow overview →</h3>
                        </Link>
                        <Link
                            href="/security"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Security</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Security information →</h3>
                        </Link>
                    </div>
                
            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-12-03" />
            </div></div>
            </section>

</main>
        </>
    );
}
