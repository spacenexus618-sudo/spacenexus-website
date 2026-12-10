import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
    title: "Articles — AI, Simulation & Industry Insights | SpaceNexus",
    description: "Read the latest articles on virtual data rooms, M&A due diligence, AI in deal-making, and industry insights from SpaceNexus.",
    alternates: { canonical: "https://spacenexus.net/resources/articles" },
    keywords: [
        "VDR articles", "M&A insights", "AI in deal-making", "virtual data room blog",
        "due diligence articles", "industry insights", "SpaceNexus articles",
    ],
    openGraph: {
        title: "Articles — AI, Simulation & Industry Insights | SpaceNexus",
        description: "Read the latest articles on virtual data rooms, M&A due diligence, and industry insights.",
        url: "https://spacenexus.net/resources/articles",
        type: "website",
    },
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Resources", item: "https://spacenexus.net/resources" },
        { "@type": "ListItem", position: 3, name: "Articles", item: "https://spacenexus.net/resources/articles" },
    ],
};

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
    "Virtual Data Rooms": { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
    "M&A Due Diligence": { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100" },
    "AI & Simulation": { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-100" },
    "Industry Insights": { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100" },
};

const categories = [
    { name: "All Articles", count: 12 },
    { name: "Virtual Data Rooms", count: 4 },
    { name: "M&A Due Diligence", count: 3 },
    { name: "AI & Simulation", count: 2 },
    { name: "Industry Insights", count: 3 },
];

const articles = [
    {
        title: "How AI Is Transforming M&A Due Diligence in 2026",
        excerpt:
            "Artificial intelligence is reshaping how deal teams review documents, identify risks, and close transactions. Learn how AI-powered redaction, auto-categorization, and Q&A workflows accelerate due diligence.",
        category: "AI & Simulation",
        date: "Dec 01, 2026",
        readTime: "8 min read",
        author: "SpaceNexus Team",
        href: "/blog/ai-transforming-ma-due-diligence-2026",
    },
    {
        title: "Virtual Data Room vs. Physical Data Room: A Complete Comparison",
        excerpt:
            "Compare virtual data rooms with traditional physical data rooms across cost, security, accessibility, and deal timeline.",
        category: "Virtual Data Rooms",
        date: "Nov 15, 2026",
        readTime: "6 min read",
        author: "SpaceNexus Team",
        href: "/blog/vdr-vs-physical-data-room-comparison",
    },
    {
        title: "Preparing Your Data Room for M&A Due Diligence: A Step-by-Step Guide",
        excerpt:
            "A practical walkthrough for setting up a virtual data room for M&A — from folder structure and document indexing to buyer permissions and Q&A management.",
        category: "M&A Due Diligence",
        date: "Oct 28, 2026",
        readTime: "10 min read",
        author: "SpaceNexus Team",
        href: "/blog/preparing-data-room-ma-due-diligence",
    },
    {
        title: "Simulation in Deal-Making: Modeling Transaction Outcomes Before They Happen",
        excerpt:
            "How simulation technologies help deal teams model transaction scenarios, test buyer behavior, and predict deal outcomes before committing to a structure.",
        category: "AI & Simulation",
        date: "Oct 10, 2026",
        readTime: "7 min read",
        author: "SpaceNexus Team",
        href: "/blog/simulation-deal-making-transaction-outcomes",
    },
    {
        title: "Top 10 VDR Security Features Every Deal Team Should Know",
        excerpt:
            "From AES-256 encryption to dynamic watermarking and audit trails, here are the security features that protect sensitive documents during M&A, fundraising, and legal transactions.",
        category: "Virtual Data Rooms",
        date: "Sep 22, 2026",
        readTime: "5 min read",
        author: "SpaceNexus Team",
        href: "/blog/top-10-vdr-security-features",
    },
    {
        title: "Industry Insights: How Different Sectors Use Virtual Data Rooms",
        excerpt:
            "A look at how investment banking, private equity, law firms, life sciences, and real estate use VDRs differently.",
        category: "Industry Insights",
        date: "Sep 05, 2026",
        readTime: "9 min read",
        author: "SpaceNexus Team",
        href: "/blog/industry-insights-vdr-sectors",
    },
    {
        title: "Buyer Engagement Analytics: Reading Deal Room Signals",
        excerpt:
            "How engagement analytics reveal which buyers are most serious, which documents drive decisions, and when to follow up.",
        category: "M&A Due Diligence",
        date: "Aug 18, 2026",
        readTime: "6 min read",
        author: "SpaceNexus Team",
        href: "/blog/buyer-engagement-analytics-deal-room",
    },
    {
        title: "The Future of AI in Virtual Data Rooms",
        excerpt:
            "From predictive deal scoring to automated document classification, explore where AI is taking virtual data rooms and what it means for deal professionals.",
        category: "AI & Simulation",
        date: "Aug 02, 2026",
        readTime: "7 min read",
        author: "SpaceNexus Team",
        href: "/blog/future-ai-virtual-data-rooms",
    },
    {
        title: "Setting Up Role-Based Permissions in Your Data Room",
        excerpt:
            "A guide to configuring granular access controls, ethical walls, view-only modes, and time-limited access to keep sensitive deal documents protected.",
        category: "Virtual Data Rooms",
        date: "Jul 15, 2026",
        readTime: "5 min read",
        author: "SpaceNexus Team",
        href: "/blog/role-based-permissions-data-room",
    },
    {
        title: "Due Diligence Checklist: What to Review Before Closing",
        excerpt:
            "A comprehensive due diligence checklist covering financials, legal, operations, IP, and compliance — so nothing gets missed before signing.",
        category: "M&A Due Diligence",
        date: "Jun 28, 2026",
        readTime: "12 min read",
        author: "SpaceNexus Team",
        href: "/blog/due-diligence-checklist-closing",
    },
    {
        title: "Fundraising Data Rooms: What Investors Expect to See",
        excerpt:
            "What goes into a fundraising data room, how to organize investor materials, and the documents that help close your next funding round faster.",
        category: "Industry Insights",
        date: "Jun 10, 2026",
        readTime: "7 min read",
        author: "SpaceNexus Team",
        href: "/blog/fundraising-data-rooms-investors",
    },
    {
        title: "Legal Document Sharing Best Practices for Law Firms",
        excerpt:
            "How law firms use virtual data rooms for client matters, M&A diligence, and external counsel collaboration — with security and privilege considerations.",
        category: "Industry Insights",
        date: "May 22, 2026",
        readTime: "6 min read",
        author: "SpaceNexus Team",
        href: "/blog/legal-document-sharing-law-firms",
    },
];

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How often are new articles published?",
            acceptedAnswer: { "@type": "Answer", text: "SpaceNexus publishes new articles weekly on virtual data rooms, M&A due diligence, AI in deal-making, and industry insights." },
        },
        {
            "@type": "Question",
            name: "Can I subscribe to new articles?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Subscribe to our newsletter to receive new articles, guides, and product updates directly in your inbox." },
        },
    ],
};

export default function ArticlesPage() {
    return (
        <div className="min-h-screen bg-white">
            <Script id="articles-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <Script id="articles-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            {/* Hero Section */}
            <section className="py-24 lg:py-32 bg-gray-50 border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <nav className="flex items-center gap-2 justify-center text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                        <span className="mx-1 text-gray-400">›</span>
                        <Link href="/resources" className="hover:text-[#2563eb] transition-colors">Resources</Link>
                        <span className="mx-1 text-gray-400">›</span>
                        <span className="text-gray-900 font-medium">Articles</span>
                    </nav>
                    <p className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-4">Knowledge Hub</p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">Articles</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Insights on virtual data rooms, M&A due diligence, AI in deal-making, and industry trends from the SpaceNexus team.
                    </p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="py-12 bg-white border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {categories.map((cat) => (
                            <Link
                                key={cat.name}
                                href="#"
                                className="px-4 py-2 rounded-full text-sm font-medium border transition-colors
                                    ${cat.name === 'All Articles'
                                        ? 'bg-[#2563eb] text-white border-[#2563eb]'
                                        : 'bg-white text-gray-700 border-gray-200'}"
                            >
                                {cat.name} <span className="text-xs font-normal ml-1 opacity-80">({cat.count})</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Articles Grid */}
            <section className="py-20 lg:py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        {articles.map((article, i) => (
                            <article
                                key={i}
                                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
                            >
                                <div className="flex items-center gap-2.5 mb-4">
                                    <span
                                        className={`px-2.5 py-1 rounded text-xs font-semibold border ${categoryColors[article.category].bg} ${categoryColors[article.category].text} ${categoryColors[article.category].border}`}
                                    >
                                        {article.category}
                                    </span>
                                    <span className="w-px h-3 bg-gray-200 mx-1" />
                                    <span className="text-xs text-gray-500">{article.date}</span>
                                    <span className="w-px h-3 bg-gray-200 mx-1" />
                                    <span className="text-xs text-gray-500">{article.readTime}</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
                                    {article.title}
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-5">
                                    {article.excerpt}
                                </p>
                                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                                    <Link href={article.href} className="text-sm font-semibold text-[#2563eb]">Read article →</Link>
                                    <a href={article.href} className="text-xs text-gray-500">{article.author}</a>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-16 flex justify-center gap-2">
                        <span className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-900 bg-gray-50 border border-gray-200">1</span>
                        <Link href="#" className="px-3 py-1.5 rounded-lg text-sm text-gray-600 border border-gray-200 hover:border-[#2563eb]/50 hover:text-[#2563eb] transition-colors">2</Link>
                        <Link href="#" className="px-3 py-1.5 rounded-lg text-sm text-gray-600 border border-gray-200 hover:border-[#2563eb]/50 hover:text-[#2563eb] transition-colors">3</Link>
                        <Link href="#" className="px-3 py-1.5 rounded-lg text-sm text-gray-600 border border-gray-200 hover:border-[#2563eb]/50 hover:text-[#2563eb] transition-colors">Next →</Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-3">
                        {[
                            {
                                question: "How often are new articles published?",
                                answer: "SpaceNexus publishes new articles weekly on virtual data rooms, M&A due diligence, AI in deal-making, and industry insights.",
                            },
                            {
                                question: "Can I subscribe to new articles?",
                                answer: "Yes. Subscribe to our newsletter to receive new articles, guides, and product updates directly in your inbox.",
                            },
                        ].map((item, i) => (
                            <details key={i} className="group bg-[#f8f9fa] rounded-xl border border-gray-200 overflow-hidden">
                                <summary className="flex items-center justify-between p-4 cursor-pointer text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
                                    {item.question}
                                    <span className="shrink-0 ml-2 text-gray-600 group-open:rotate-180 transition-transform">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                                    </span>
                                </summary>
                                <p className="p-4 pt-0 text-sm text-gray-600 leading-relaxed">{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-08-01" />
            </div></div>
    );
}
