import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import Image from "next/image";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
    title: "Academia — Virtual Data Rooms for Academic Research & Collaboration | SpaceNexus",
    description: "Virtual data rooms for academic research collaboration, student thesis and dissertation support, university partnerships, educational institution document sharing, academic publishing, and peer review.",
    alternates: { canonical: "https://spacenexus.net/resources/academia" },
    keywords: [
        "academic virtual data room", "university data room", "research collaboration data room",
        "student thesis data room", "academic publishing VDR", "educational institution VDR",
        "research data sharing", "academia document sharing", "university partnership VDR",
    ],
    openGraph: {
        title: "Academia — Virtual Data Rooms for Academic Research & Collaboration",
        description: "Virtual data rooms for academic research collaboration, student thesis support, university partnerships, and academic publishing.",
        url: "https://spacenexus.net/resources/academia",
        type: "article",
    },
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Resources", item: "https://spacenexus.net/resources" },
        { "@type": "ListItem", position: 3, name: "Academia", item: "https://spacenexus.net/resources/academia" },
    ],
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How can universities use a virtual data room?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Universities can use virtual data rooms for research collaboration, student thesis and dissertation review, grant application management, intellectual property disclosure, faculty tenure documentation, and secure sharing of academic publications with peer reviewers.",
            },
        },
        {
            "@type": "Question",
            name: "What academic documents belong in a data room?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Common academic documents include research proposals, grant applications, thesis and dissertation drafts, journal submissions, peer review reports, IRB approvals, patent disclosures, conference abstracts, and collaborative research agreements.",
            },
        },
        {
            "@type": "Question",
            name: "Can SpaceNexus support peer review workflows?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. SpaceNexus provides controlled access, document watermarking, view-only mode, and access expiration for sharing journal submissions and peer review reports with editors and reviewers while protecting intellectual property.",
            },
        },
        {
            "@type": "Question",
            name: "Is student data protected in SpaceNexus data rooms?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. SpaceNexus provides AES-256 encryption, role-based access controls, audit trails, and dynamic watermarking to protect student records, thesis drafts, and research data in compliance with institutional privacy requirements.",
            },
        },
    ].map((item: { question: string; answer: string }) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
};

const academicUseCases = [
    {
        title: "Academic Research Collaboration",
        description:
            "Securely share research data, methodologies, and findings with co-investigators, partner institutions, and funding agencies. Role-based access controls ensure sensitive unpublished research stays protected while enabling collaboration.",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
    },
    {
        title: "Student Thesis & Dissertation",
        description:
            "Manage thesis and dissertation drafts through multiple review cycles with advisors and committee members. Version control, comment tracking, and access expiration keep the review process organized and confidential.",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        title: "University Partnerships",
        description:
            "Document university-industry partnerships, sponsored research agreements, and technology transfer office (TTO) filings. Maintain audit trails for compliance and reporting requirements.",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
    },
    {
        title: "Academic Publishing & Peer Review",
        description:
            "Share journal submissions, manuscript revisions, and peer review reports with editors and reviewers. Controlled access and watermarking protect intellectual property during the review process.",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        ),
    },
    {
        title: "Educational Institution Data Rooms",
        description:
            "Provide secure document repositories for colleges, schools, and educational organizations. Support accreditation documentation, board meeting materials, and administrative record sharing.",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        title: "Research Data Sharing",
        description:
            "Share raw datasets, analysis code, and reproducibility materials with reviewers and the broader research community. Granular permissions and download controls protect sensitive research data.",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
    },
];

export default function AcademiaPage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa]">
            <Script id="academia-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <Script id="academia-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <section className="pt-28 pb-16 bg-gradient-to-b from-white to-[#f8f9fa] border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                        <span>›</span>
                        <Link href="/resources" className="hover:text-[#2563eb] transition-colors">Resources</Link>
                        <span>›</span>
                        <span className="text-gray-900">Academia</span>
                    </nav>
                    <p className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-4">Academic Resources</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Virtual Data Rooms for Academia</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">Secure document sharing and collaboration for universities, research institutions, students, and academic publishers — from thesis review to peer-reviewed publishing.</p>
                </div>
            </section>

            <section className="py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Academic Use Cases</h2>
                        <p className="text-gray-600 leading-relaxed mb-8 max-w-2xl">
                            SpaceNexus provides secure virtual data room environments tailored to
                            academic workflows — protecting unpublished research, managing peer
                            review, and supporting student thesis workflows across institutions.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6">
                            {academicUseCases.map((item, i) => (
                                <div key={i} className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300">
                                    {i === 0 ? (
                                        <Image
                                            src="/spacenexus/images/Collaborative Research in SpaceNexus VDR.png"
                                            alt="Academic Research Collaboration — students reviewing SpaceNexus VDR research data"
                                            width={800}
                                            height={600}
                                            className="w-full h-auto block mx-auto mb-6 rounded-xl shadow-lg"
                                            priority
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : i === 1 ? (
                                        <Image
                                            src="/spacenexus/images/Student Thesis & Dissertation Workspace.png"
                                            alt="Student Thesis & Dissertation — SpaceNexus VDR thesis and dissertation workspace"
                                            width={800}
                                            height={600}
                                            className="w-full h-auto block mx-auto mb-6 rounded-xl shadow-lg"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : i === 2 ? (
                                        <Image
                                            src="/spacenexus/images/University-Industry Collaboration Hub.png"
                                            alt="University Partnerships — SpaceNexus VDR connecting universities and industry partners with secure research collaboration"
                                            width={800}
                                            height={600}
                                            className="w-full h-auto block mx-auto mb-6 rounded-xl shadow-lg"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : i === 3 ? (
                                        <Image
                                            src="/spacenexus/images/SpaceNexus Academic Publishing Review.png"
                                            alt="Academic Publishing & Peer Review — SpaceNexus VDR manuscript submission, peer review, and revision management"
                                            width={800}
                                            height={600}
                                            className="w-full h-auto block mx-auto mb-6 rounded-xl shadow-lg"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : i === 4 ? (
                                        <Image
                                            src="/spacenexus/images/SpaceNexus Educational Data Rooms.png"
                                            alt="Educational Institution Data Rooms — SpaceNexus VDR secure document repositories for accreditation, board materials, and compliance"
                                            width={800}
                                            height={600}
                                            className="w-full h-auto block mx-auto mb-6 rounded-xl shadow-lg"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : i === 5 ? (
                                        <Image
                                            src="/spacenexus/images/Research Data Sharing Repository.png"
                                            alt="Research Data Sharing — SpaceNexus VDR research repository for datasets, analysis code, methodology, and reproducibility"
                                            width={800}
                                            height={600}
                                            className="w-full h-auto block mx-auto mb-6 rounded-xl shadow-lg"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : (
                                        <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
                                            {item.icon}
                                        </div>
                                    )}
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] rounded-2xl p-8 sm:p-12 text-center">
                        <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider mb-2">Get Started</p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Set Up Your Academic Data Room</h2>
                        <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl mx-auto">
                            Create a secure virtual data room for your research collaboration,
                            thesis review, or academic publishing workflow in under 24 hours.
                        </p>
                        <Link
                            href="/demo"
                            className="inline-flex items-center px-8 py-3.5 bg-white text-[#2563eb] font-semibold rounded-full hover:bg-blue-50 transition-colors"
                        >
                            Request a demo →
                        </Link>
                    </div>

                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-3">
                            {[
                                {
                                    question: "How can universities use a virtual data room?",
                                    answer:
                                        "Universities can use virtual data rooms for research collaboration, student thesis and dissertation review, grant application management, intellectual property disclosure, faculty tenure documentation, and secure sharing of academic publications with peer reviewers.",
                                },
                                {
                                    question: "What academic documents belong in a data room?",
                                    answer:
                                        "Common academic documents include research proposals, grant applications, thesis and dissertation drafts, journal submissions, peer review reports, IRB approvals, patent disclosures, conference abstracts, and collaborative research agreements.",
                                },
                                {
                                    question: "Can SpaceNexus support peer review workflows?",
                                    answer:
                                        "Yes. SpaceNexus provides controlled access, document watermarking, view-only mode, and access expiration for sharing journal submissions and peer review reports with editors and reviewers while protecting intellectual property.",
                                },
                                {
                                    question: "Is student data protected in SpaceNexus data rooms?",
                                    answer:
                                        "Yes. SpaceNexus provides AES-256 encryption, role-based access controls, audit trails, and dynamic watermarking to protect student records, thesis drafts, and research data in compliance with institutional privacy requirements.",
                                },
                            ].map((item, i) => (
                                <details key={i} className="group bg-white rounded-xl border border-gray-200 overflow-hidden">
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
                </div>
            </section>

            <section className="py-14 bg-white border-t border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-4">Related Resources</p>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Continue exploring</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        <Link
                            href="/solutions/mergers-and-acquisitions-vdr"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Solution</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">M&A Virtual Data Room →</h3>
                            <p className="text-xs text-gray-600 mt-2">Secure deal rooms for transactions.</p>
                        </Link>
                        <Link
                            href="/features/security-compliance"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Feature</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Security & Compliance →</h3>
                            <p className="text-xs text-gray-600 mt-2">Encryption, audit trails, and access controls.</p>
                        </Link>
                        <Link
                            href="/checklists/templates"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Templates</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Free DD Templates →</h3>
                            <p className="text-xs text-gray-600 mt-2">Downloadable due diligence templates.</p>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-08-01" />
            </div></div>
    );
}
