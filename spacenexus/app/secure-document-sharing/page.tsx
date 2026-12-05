import Link from "next/link";
import type { Metadata } from "next";
import LastUpdated from "../components/LastUpdated";
import AnswerBlock from "../components/AnswerBlock";

export const metadata: Metadata = {
    title: "Safely Share Confidential Documents During a Business Sale | SpaceNexus",
    description: "Use a virtual data room to share sale documents with buyer-specific permissions, document activity history, audit records, watermarking, and due-diligence Q&A.",
    alternates: {
        canonical: "https://spacenexus.net/secure-document-sharing",
    },
    openGraph: {
        title: "Safely Share Confidential Documents During a Business Sale | SpaceNexus",
        description:
            "A practical guide to controlled buyer access, document activity, audit history, and due-diligence Q&A during a business sale.",
        url: "https://spacenexus.net/secure-document-sharing",
        type: "article",
    },
    twitter: {
        card: "summary_large_image",
        title: "Safely Share Confidential Documents During a Business Sale | SpaceNexus",
        description:
            "Use buyer-specific permissions, document activity history, audit records, watermarking, and due-diligence Q&A in a virtual data room.",
    },
    keywords: [
        "secure file-sharing platforms",
        "secure document sharing audit trail",
        "granular permissions file sharing",
        "role-based access control VDR",
        "document access tracking",
        "audit trail secure file sharing",
        "secure document sharing platform",
        "secure file sharing",
        "virtual data room permissions",
        "VDR audit trail",
        "secure document sharing during a business sale",
        "M&A buyer document access",
    ],
};

const emailProblems = [
    {
        problem: "No access control after send",
        detail:
            "Once an email leaves your inbox, you lose all control. Recipients can forward, copy, print, screenshot, or upload to anywhere — with no audit trail of where the document went.",
    },
    {
        problem: "Forwarded attachments leak constantly",
        detail:
            "Industry research shows that roughly 1 in 4 employees have forwarded a confidential document to an unauthorized recipient. Email has no technical safeguard against this.",
    },
    {
        problem: "No expiry or remote wipe",
        detail:
            "Sent emails and attachments sit indefinitely in recipient inboxes. If a recipient leaves the company or their device is compromised, you have no way to revoke access.",
    },
    {
        problem: "Phishing and account takeover",
        detail:
            "Email is the #1 attack vector for corporate breaches. Once an attacker has an executive's email, every confidential document in their sent history is exposed.",
    },
    {
        problem: "No compliance certification",
        detail:
            "Email has no SOC 2 Type II certification, no immutable audit trail, and no GDPR-compliant data processing agreement. Regulators and D&O insurers increasingly reject email-only workflows.",
    },
    {
        problem: "No version control",
        detail:
            "Email threads with multiple attachments create version confusion. \"Final_v3_actually_final_USE_THIS_ONE.pdf\" is a real problem in every email-based workflow.",
    },
];

const mustHaveFeatures = [
    {
        icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
        title: "End-to-end encryption",
        description:
            "AES-256 encryption at rest and TLS 1.3 in transit, with optional client-side encryption for the most sensitive documents. Look for SOC 2 Type II and ISO 27001 certification.",
    },
    {
        icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
        title: "Granular permission controls",
        description:
            "Set access at the document, folder, and page level. Time-bound access, view-only mode, download-disable, and per-user watermarking are baseline for serious document sharing.",
    },
    {
        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
        title: "NDA click-through enforcement",
        description:
            "Require every external recipient to electronically accept an NDA before viewing any document. The acceptance is timestamped and IP-bound — forming part of the transaction record.",
    },
    {
        icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
        title: "Tamper-evident audit trail",
        description:
            "Every view, download, print, and share action is logged with timestamp, IP, and identity. The audit trail satisfies legal discovery and regulatory requirements.",
    },
    {
        icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
        title: "Dynamic watermarking",
        description:
            "Every document a recipient downloads is automatically stamped with their name, email, IP, and timestamp. If a confidential document leaks, you can trace it back to the source.",
    },
    {
        icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        title: "Real-time engagement analytics",
        description:
            "See which recipients have viewed which documents, for how long, and how many times. Engagement analytics reveal which counterparties are most engaged.",
    },
    {
        icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
        title: "Full-text search with OCR",
        description:
            "Search across all shared documents in seconds. OCR processes scanned files and images, enabling natural-language queries across the entire shared repository.",
    },
    {
        icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-3 3v-3z",
        title: "Secure in-app messaging",
        description:
            "Discuss shared documents in threaded, auditable conversations. In-app messaging replaces email threads and keeps document discussions in one searchable place.",
    },
    {
        icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
        title: "Version control & audit log",
        description:
            "Every document version is preserved. Every change is logged. Recipients always see the latest version, but you can roll back or review any prior version at any time.",
    },
];

const industryUseCases = [
    {
        title: "Legal & Law Firms",
        description:
            "Attorneys share privileged documents with clients, opposing counsel, and expert witnesses. Secure document sharing with NDA enforcement, privilege wall support, and immutable audit trails is essential.",
        link: "/solutions/secure-document-sharing-for-legal",
    },
    {
        title: "M&A and Transactional",
        description:
            "Sell-side and buy-side deal teams share financial models, contracts, and due diligence materials under strict access controls and ethical wall management between competing bidders.",
        link: "/solutions/mergers-and-acquisitions-vdr",
    },
    {
        title: "Healthcare & Life Sciences",
        description:
            "Healthcare providers share patient records, clinical trial data, and HIPAA-protected documents with external parties. Secure document sharing with BAAs and HIPAA-aligned controls is required.",
        link: "/industries/life-sciences",
    },
    {
        title: "Financial Services",
        description:
            "Banks, investment firms, and insurance companies share confidential financial documents, customer data, and regulatory filings with counterparties, auditors, and regulators.",
        link: "/industries/private-equity",
    },
    {
        title: "Board & Governance",
        description:
            "Corporate boards share confidential board materials, resolutions, and minutes with directors and advisors. Board portals provide secure sharing with D&O liability protection.",
        link: "/board-portal-software",
    },
    {
        title: "Real Estate Transactions",
        description:
            "Real estate professionals share property records, environmental reports, lease agreements, and title documents with buyers, lenders, and counsel during asset sales.",
        link: "/industries/real-estate",
    },
    {
        title: "Startup Fundraising",
        description:
            "Founders share cap tables, financials, and pitch materials with VC and angel investors during pre-seed through Series C rounds.",
        link: "/solutions/series-a-fundraising-data-room",
    },
    {
        title: "HR & Employee Documents",
        description:
            "HR teams share offer letters, employment contracts, and benefits documents with employees and external benefits providers — with audit trails for compliance.",
    },
];

const bestPractices = [
    {
        title: "Use a dedicated platform, not email",
        description:
            "Email is the #1 vector for data breaches and the #1 source of accidental document leaks. Use a dedicated secure document sharing platform for any confidential document exchange — including HR documents, contracts, financial reports, and board materials.",
    },
    {
        title: "Apply least-privilege access",
        description:
            "Give every recipient the minimum access they need. View-only when download isn't required. Time-bound access that auto-expires. Folder-level permissions that prevent folder traversal.",
    },
    {
        title: "Require NDAs before access",
        description:
            "Every external recipient should electronically accept an NDA before viewing any confidential document. The click-through acceptance is timestamped and IP-bound — forming part of the legal record.",
    },
    {
        title: "Enable dynamic watermarking",
        description:
            "Every downloaded document should be automatically watermarked with the recipient's name, email, IP, and timestamp. Visible watermarks deter leaks; forensic watermarks enable tracing if a leak occurs.",
    },
    {
        title: "Set document expiry",
        description:
            "Documents should automatically expire after a defined period (e.g., 30 days post-transaction). Expired access can be renewed by the sender, but the default is expiration — not indefinite access.",
    },
    {
        title: "Maintain a complete audit trail",
        description:
            "Every view, download, share, and print action should be logged with timestamp, IP, and user identity. The audit trail should be immutable and exportable for legal discovery or regulatory inquiry.",
    },
    {
        title: "Use MFA and SSO",
        description:
            "Require multi-factor authentication for all users. Integrate with enterprise SSO (Okta, Azure AD, Google Workspace) to enforce corporate authentication policies.",
    },
    {
        title: "Train users on secure sharing",
        description:
            "Even the best platform fails if users share documents via email or text. Train all employees on secure document sharing policies, the risks of email, and how to use the platform effectively.",
    },
    {
        title: "Monitor and audit sharing activity",
        description:
            "Regularly review sharing activity for unusual patterns — bulk downloads, access from unusual locations, sharing with unauthorized recipients. Set up alerts for high-risk activity.",
    },
    {
        title: "Plan for the worst case",
        description:
            "Even with strong controls, leaks can happen. Have a response plan: how to revoke access, how to identify the source, how to notify affected parties, and how to engage legal counsel if needed.",
    },
];

const selectionCriteria = [
    {
        title: "Security certifications",
        description:
            "Look for SOC 2 Type II, ISO 27001, and GDPR compliance. For healthcare, HIPAA with BAA support. For financial services, FINRA-aligned controls. The platform should produce audit reports on request.",
    },
    {
        title: "Encryption strength",
        description:
            "AES-256 encryption at rest and TLS 1.3 in transit are baseline. For the most sensitive documents, look for client-side encryption and customer-managed encryption keys (CMEK).",
    },
    {
        title: "Access control granularity",
        description:
            "Set permissions at the document, folder, and page level. Time-bound access, view-only modes, download-disable, and per-user watermarking are essential for sensitive content.",
    },
    {
        title: "Audit trail and compliance",
        description:
            "Immutable, exportable audit trails with timestamp, IP, and user identity for every view, download, share, and print action. The trail should be legally defensible.",
    },
    {
        title: "User experience",
        description:
            "If the platform is hard to use, users will route around it. Look for intuitive UX, mobile apps, and minimal friction for external recipients — who may use the platform only once.",
    },
    {
        title: "Integration and SSO",
        description:
            "SSO integration with Okta, Azure AD, and Google Workspace. Calendar integration. E-signature integration. CRM integration for M&A. The platform should fit your existing toolchain.",
    },
    {
        title: "Pricing transparency",
        description:
            "Per-document, per-user, or quote-only pricing can scale unpredictably. Look for transparent monthly or per-seat pricing that fits your usage without surprise overages.",
    },
    {
        title: "Customer support and onboarding",
        description:
            "Document sharing platforms handle sensitive content. Look for responsive support, dedicated onboarding, and clear escalation paths for security incidents.",
    },
];

const faqItems = [
    {
        question: "What is secure document sharing?",
        answer:
            "Secure document sharing is the controlled exchange of confidential files using access permissions and a record of document activity. Available controls vary by platform. For a business sale, a virtual data room can keep buyer access, diligence documents, activity history, and Q&A in one transaction workspace.",
    },
    {
        question: "How is secure document sharing different from cloud storage?",
        answer:
            "Secure document sharing platforms are purpose-built for confidential document exchange with external parties. Cloud storage platforms like Google Drive, Dropbox, and OneDrive are designed for internal file storage and collaboration — they lack the NDA enforcement, granular permission controls, dynamic watermarking, and compliance-grade audit trails that secure document sharing requires. The two can complement each other (cloud storage for internal docs, secure sharing for external) but they are not substitutes.",
    },
    {
        question: "What are the most secure document sharing methods?",
        answer:
            "For a business sale, a virtual data room is designed to manage external buyer access more centrally than email attachments: teams can assign roles and document permissions, review activity history, use watermarking, and manage diligence Q&A. SpaceNexus documents these capabilities for its data room. No access control or watermark can prevent every screenshot, photograph, or other form of external copying.",
    },
    {
        question: "Is Dropbox or Google Drive secure enough for confidential documents?",
        answer:
            "Cloud services differ in their external-sharing permissions, activity records, and available safeguards. For an M&A process, compare the exact controls and audit history you need; a virtual data room is designed to organize buyer access, document activity, and diligence Q&A in one transaction workspace.",
    },
    {
        question: "How much does secure document sharing software cost?",
        answer:
            "Secure document sharing pricing varies by provider. Modern platforms like SpaceNexus use transparent monthly subscription pricing with no per-document or per-user overages. Enterprise VDRs like Datasite and Intralinks use quote-only pricing that can run into the tens of thousands of dollars per deal. Consumer cloud storage is cheaper but lacks the security features for confidential content. When comparing costs, account for security features included, audit trail quality, and compliance certifications.",
    },
    {
        question: "What features should secure document sharing software have?",
        answer:
            "Secure document sharing software must include: (1) end-to-end encryption (AES-256 at rest, TLS 1.3 in transit); (2) SOC 2 Type II and ISO 27001 certification; (3) granular permission controls at the document, folder, and page level; (4) NDA click-through enforcement; (5) tamper-evident audit trail logging every action; (6) dynamic per-viewer watermarking; (7) time-bound access and document expiry; (8) secure in-app messaging and threaded discussions; (9) full-text OCR search; (10) MFA and SSO support; and (11) compliance certifications for your industry (HIPAA, FINRA, GDPR, etc.).",
    },
    {
        question: "Is secure document sharing the same as a virtual data room (VDR)?",
        answer:
            "They overlap significantly. A VDR is a type of secure document sharing platform designed for one-time transactions like M&A and fundraising. A general secure document sharing platform can be used for ongoing document exchange (legal, board, HR, healthcare) and one-time transactions alike. Some platforms (like SpaceNexus) combine both capabilities — secure ongoing document sharing plus VDR functionality for transactions — in a single platform.",
    },
    {
        question: "How do I share a confidential document securely?",
        answer:
            "For a business sale, place the approved document in the transaction data room, invite each buyer and advisor under the appropriate role, and grant only the folder or document access needed for their diligence. Apply available download or print restrictions and watermarking to sensitive files, handle questions in the Q&A workflow, and review access history. Avoid relying on email attachments for controlled buyer access.",
    },
    {
        question: "What is the most secure way to send a document?",
        answer:
            "During a business sale, share confidential documents through a virtual data room with named buyer access, least-privilege permissions, activity records, and a diligence Q&A process rather than sending attachments. SpaceNexus documents role-based permissions, document activity, audit history, and dynamic watermarking. These controls improve oversight but do not prevent screenshots or all external copying.",
    },
    {
        question: "Which secure file-sharing platforms provide audit trails and granular permissions?",
        answer: "Purpose-built virtual data rooms can combine role-based permissions, document activity, and audit history. SpaceNexus documents custom roles, folder/document/page-level permissions, buyer activity monitoring, downloadable audit reports, and dynamic watermarking. Capabilities in general cloud-sharing tools vary by provider and configuration.",
    },
    {
        question: "Does SpaceNexus provide an audit trail for document access?",
        answer: "SpaceNexus documents timestamped activity and audit history for data-room actions, with a downloadable audit report shown on its Security & Compliance page. Deal teams can use these records to review access and support internal diligence oversight; their legal or regulatory sufficiency depends on the transaction and applicable requirements.",
    },
    {
        question: "Can I set different permissions for different folders and documents?",
        answer: "Yes. SpaceNexus supports granular permissions at the folder, document, and page level. You can restrict entire sections of the data room to specific roles, or apply finer controls to individual sensitive files within shared folders. Time-limited access windows and deal-specific restrictions are also supported through custom access rules.",
    },
    {
        question: "How does dynamic watermarking protect shared documents?",
        answer: "SpaceNexus documents dynamic, viewer-specific watermarks that can display recipient details and an access timestamp. Watermarks can deter casual redistribution and help identify a copy, but they do not prevent screenshots, photographs, or all external copying. Download restrictions are also documented for user groups.",
    },
    {
        question: "What user roles does SpaceNexus support for access control?",
        answer: "SpaceNexus supports custom user roles including Admin, Buyer, Seller, Legal, and Finance. Each role can have distinct viewing, uploading, editing, downloading, and deleting rights across documents, folders, and Q&A activities. Role-based permissions eliminate the need to configure settings file by file.",
    },
    {
        question: "How should I give buyers and advisors access during a business sale?",
        answer: "Create or use separate buyer and advisor roles, then grant each group only the folders and documents needed for its review. SpaceNexus documents role-based and folder/document-level permissions; review and adjust access as the sale process advances.",
    },
    {
        question: "How can a deal team review buyer activity and diligence questions?",
        answer: "Use the data room's activity history to review document access and engagement, and manage diligence questions through the Q&A workflow. SpaceNexus documents buyer activity analytics and Q&A features. These records help the team coordinate follow-up, but they are not an automatic diligence-completion score or proof of buyer intent.",
    },
    {
        question: "Can a virtual data room prevent buyers from taking screenshots?",
        answer: "No. Permissions, download or print restrictions, and dynamic watermarks can reduce exposure and improve traceability, but they cannot prevent every screenshot, photograph, or other external capture. Treat these controls as deterrents and safeguards, not a guarantee against copying.",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Secure Document Sharing — The 2026 Guide",
    description:
        "A guide to secure document sharing, including how to control buyer access and manage document activity and diligence Q&A during a business sale.",
    author: { "@type": "Organization", name: "SpaceNexus", url: "https://spacenexus.net" },
    publisher: { "@type": "Organization", "@id": "https://spacenexus.net/#organization", name: "SpaceNexus", url: "https://spacenexus.net" },
    datePublished: "2026-06-25",
    dateModified: "2026-06-25",
    mainEntityOfPage: "https://spacenexus.net/secure-document-sharing",
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Secure Document Sharing", item: "https://spacenexus.net/secure-document-sharing" },
    ],
};

const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://spacenexus.net/#organization",
    name: "SpaceNexus",
    url: "https://spacenexus.net",
};

function CheckIcon() {
    return (
        <svg className="w-4 h-4 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}

export default function SecureDocumentSharingPage() {
    return (
        <>
            <script id="sds-org" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
            <script id="sds-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script id="sds-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script id="sds-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <main className="pt-20 lg:pt-24">

                {/* Hero */}
                <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#f8f9fa]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center">
                            <nav className="flex items-center justify-center gap-2 text-xs text-gray-600 mb-6">
                                <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                <span className="text-gray-600">Secure Document Sharing</span>
                            </nav>
                            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-[#2563eb] text-xs font-semibold px-4 py-2 rounded-full mb-6">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                2026 Complete Guide
                            </div>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                                Secure Document Sharing{" "}
                                <span className="text-[#2563eb]">— The 2026 Guide</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                                For a business sale, a virtual data room gives sellers and advisors a controlled place to share confidential documents, manage buyer access, and coordinate diligence. This guide explains the safeguards to use and their limits.
                            </p>
                            <p className="text-sm text-gray-600 mb-10">
                                16-minute read &nbsp;·&nbsp; Last updated: June 25, 2026 &nbsp;·&nbsp; Covers: features, use cases, best practices, FAQ
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <a href="#features" className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25 min-h-[44px] min-w-[44px] sm:min-h-auto sm:min-w-auto">
                                    See Must-Have Features
                                    <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                    </svg>
                                </a>
                                <a href="#email-problems" className="inline-flex items-center px-8 py-4 text-base font-semibold text-gray-700 border border-gray-200 hover:border-[#2563eb]/40 rounded-full transition-all duration-200 min-h-[44px] min-w-[44px] sm:min-h-auto sm:min-w-auto">
                                    Why Email Fails
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <AnswerBlock text="For a business sale, the safer approach is to place confidential documents in a virtual data room and give each buyer and advisor named, least-privilege access. Use role and document permissions, available download or print controls, dynamic watermarks, activity history, and the room's Q&A workflow to coordinate diligence. These safeguards improve control and traceability but cannot prevent screenshots or every form of external copying." />

                <AnswerBlock text="Law firms can share sensitive transaction documents with clients, counterparties, and external advisors through a virtual data room with named-user access, role-based and document-level permissions, download and printing restrictions, dynamic watermarks, activity monitoring, audit history, and a structured Q&A workflow. Ending online access affects future access only — it cannot erase copies already downloaded or prevent screenshots and other external capture." />

                <section className="py-14 bg-white">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">A secure document-sharing workflow for a business sale</h2>
                            <p className="text-gray-600 leading-relaxed">
                                Sellers can stage disclosure, deal teams can review access and open diligence questions, and advisors can work within their assigned permissions. Treat buyer engagement as an operational signal, not proof of intent or an automatic measure of diligence completion.
                            </p>
                        </div>
                        <ol className="grid md:grid-cols-2 gap-5">
                            {[
                                {
                                    title: "1. Organize the approved diligence materials",
                                    description: "Keep transaction documents in a central data room, grouped by diligence topic, and review sensitive content before inviting external users.",
                                },
                                {
                                    title: "2. Give each buyer and advisor appropriate access",
                                    description: "Use buyer or advisor roles and grant access only to the folders and documents each group needs. Adjust permissions as disclosure progresses.",
                                },
                                {
                                    title: "3. Apply available document safeguards",
                                    description: "Use dynamic watermarks and configure documented download or print restrictions where appropriate. These controls do not prevent screenshots, photographs, or all external copying.",
                                },
                                {
                                    title: "4. Manage diligence questions in one workflow",
                                    description: "Log buyer questions and information requests in Q&A, assign them to the responsible team member, and review their status. Product documentation does not confirm a separate automated document-request checklist.",
                                },
                                {
                                    title: "5. Review activity and update access",
                                    description: "Review buyer document activity, Q&A status, and the available audit history to coordinate follow-up. Revisit permissions when buyer access needs change; access controls cannot retrieve copies already saved externally.",
                                },
                            ].map((step) => (
                                <li key={step.title} className="rounded-2xl border border-gray-200 bg-[#f8f9fa] p-5">
                                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                                </li>
                            ))}
                        </ol>
                        <p className="text-sm text-gray-600 mt-6">
                            Related product details: <Link href="/features/data-room" className="text-[#2563eb] hover:underline">data room</Link>,{" "}
                            <Link href="/features/users-permissions" className="text-[#2563eb] hover:underline">user permissions</Link>,{" "}
                            <Link href="/features/security-compliance" className="text-[#2563eb] hover:underline">security controls</Link>,{" "}
                            <Link href="/features/activity-analytics" className="text-[#2563eb] hover:underline">buyer activity analytics</Link>,{" "}
                            <Link href="/features/qa" className="text-[#2563eb] hover:underline">Q&amp;A management</Link>, and{" "}
                            <Link href="/solutions/mergers-and-acquisitions-vdr" className="text-[#2563eb] hover:underline">M&amp;A VDR workflows</Link>.
                        </p>
                    </div>
                </section>

                {/* Verified capabilities for legal document sharing */}
                <section id="legal-document-sharing-capabilities" className="py-16 lg:py-20 bg-[#f8f9fa] scroll-mt-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Verified Capabilities</p>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Verified capabilities for legal document sharing</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                SpaceNexus documents the following capabilities for protecting sensitive transaction documents shared
                                with clients, counterparties, and external advisors. SpaceNexus does not provide legal advice, and
                                these controls do not constitute a guarantee of legal or regulatory compliance.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Controlled External Access</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Grant named-user access to clients, counterparties, and external advisors through role-based
                                    permissions. Each external recipient sees only the documents and folders they are authorized to view.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Named-user access</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Custom roles (Admin, Buyer, Seller, Legal, Finance)</li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Role-Based &amp; Document-Level Permissions</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Set permissions at the folder, document, and page level. Restrict entire sections of the data room
                                    to specific roles, or apply finer controls to individual sensitive files within shared folders.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Folder-, document-, and page-level permissions</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Time-limited access windows</li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Confidential Viewing &amp; Watermarking</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    View-only access lets recipients read documents online without downloading, editing, or printing.
                                    Dynamic viewer-specific watermarks display recipient details and an access timestamp. Watermarks
                                    deter redistribution and support traceability but do not prevent screenshots or external copying.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> View-only mode</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Dynamic per-viewer watermarks</li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Download &amp; Printing Restrictions</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Downloads and printing can be disabled at the document, folder, or user-group level. These controls
                                    govern actions inside the platform; they cannot retrieve copies already saved externally.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Per-document download control</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Per-document print control</li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Document Activity Monitoring</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Activity analytics record document views, downloads, unique viewers, and time spent, plus timestamped
                                    user activity. Use these engagement signals to inform follow-up, not as proof of intent.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Views, downloads, unique viewers</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Time-on-page metrics</li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Audit History &amp; Access Records</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Audit history records data-room events such as logins, document views, downloads, prints, permission
                                    changes, and Q&amp;A exchanges with timestamps, IP addresses, and user identities. Reports can be exported.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Timestamped activity history</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Exportable audit reports</li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Secure Transaction Q&amp;A</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    A structured Q&A workflow centralizes diligence questions, links them to documents, assigns owners,
                                    tracks status (Open, Answered, Urgent), and logs every exchange in the audit trail — replacing
                                    scattered email threads.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Structured Q&amp;A with status tracking</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Q&amp;A audit trail</li>
                                </ul>
                            </div>
                        </div>
                        <p className="text-xs text-gray-600 mt-6 text-center">
                            Capabilities reflect SpaceNexus product documentation. Watermarking deters unauthorized distribution but does
                            not prevent screenshots, photographs, or all external copying. Access controls cannot erase copies already
                            downloaded outside the platform.
                        </p>
                    </div>
                </section>

                {/* Law firm document-sharing workflow */}
                <section id="law-firm-workflow" className="py-16 lg:py-20 bg-white scroll-mt-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">Law firm document-sharing workflow</h2>
                            <p className="text-gray-600 leading-relaxed">
                                A law firm can organize transaction documents, grant client and counterparty access, manage permissions,
                                monitor activity, and revoke access within a virtual data room. SpaceNexus does not provide legal advice;
                                counsel remains responsible for confidentiality obligations and applicable professional rules.
                            </p>
                        </div>
                        <ol className="grid md:grid-cols-2 gap-5">
                            {[
                                {
                                    title: "1. Organize the transaction documents",
                                    description: "Upload and structure deal documents in secure folders aligned to the matter. Apply AI redaction to hide sensitive data before sharing with clients or counterparties.",
                                },
                                {
                                    title: "2. Grant client and counterparty access",
                                    description: "Invite each client, counterparty, or external advisor under an appropriate role. Grant only the folders and documents needed for their review.",
                                },
                                {
                                    title: "3. Manage permissions and safeguards",
                                    description: "Apply folder-, document-, and page-level permissions. Use view-only mode, download or print restrictions, and dynamic watermarks where appropriate.",
                                },
                                {
                                    title: "4. Coordinate through structured Q&amp;A",
                                    description: "Log questions and information requests in Q&A, assign them to the responsible team member, and track status. Keep discussions auditable instead of in scattered email.",
                                },
                                {
                                    title: "5. Monitor activity and revoke access",
                                    description: "Review document views, downloads, and timestamped activity records. When access is no longer needed, end or change a user&apos;s data-room access. Revoking access affects future online access only and cannot erase copies already downloaded.",
                                },
                            ].map((step) => (
                                <li key={step.title} className="rounded-2xl border border-gray-200 bg-[#f8f9fa] p-5">
                                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                                </li>
                            ))}
                        </ol>
                        <p className="text-sm text-gray-600 mt-6">
                            Related product details: <Link href="/features/data-room" className="text-[#2563eb] hover:underline">data room</Link>,{" "}
                            <Link href="/features/users-permissions" className="text-[#2563eb] hover:underline">user permissions</Link>,{" "}
                            <Link href="/features/security-compliance" className="text-[#2563eb] hover:underline">security controls</Link>,{" "}
                            <Link href="/features/activity-analytics" className="text-[#2563eb] hover:underline">activity monitoring</Link>,{" "}
                            <Link href="/features/qa" className="text-[#2563eb] hover:underline">transaction Q&amp;A</Link>.
                        </p>
                    </div>
                </section>

                {/* Legal transaction document sharing comparison */}
                <section id="legal-document-sharing-comparison" className="py-16 lg:py-20 bg-[#f8f9fa] scroll-mt-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Method Comparison</p>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Sharing legal transaction documents: email vs cloud vs VDR</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Law firms must balance client confidentiality with the need to share transaction documents with
                                counterparties and external advisors. The table below compares common approaches for legal
                                transaction documents against verified SpaceNexus capabilities.
                            </p>
                        </div>
                        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                            <table className="w-full text-sm">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-900 w-48">After access is granted</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Email attachments</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Ordinary cloud sharing</th>
                                        <th className="px-4 py-3 text-center font-semibold text-[#2563eb] min-w-32">VDR (SpaceNexus)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Controlled external access</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Recipient gets the attachment; no access control after send</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Link and role controls vary by provider</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Named-user access with custom roles</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Scope by user and document</td>
                                        <td className="px-4 py-3 text-center text-gray-600">No controls after delivery</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Provider-dependent</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Folder-, document-, and page-level permissions</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Confidential viewing &amp; watermarking</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not viewer-specific by default</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Provider-dependent</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">View-only mode; dynamic per-viewer watermarks</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Download &amp; printing restrictions</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Cannot control a delivered copy</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Provider-dependent</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Restrictions by document, folder, or group</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Document activity monitoring</td>
                                        <td className="px-4 py-3 text-center text-gray-600">No central document history</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Activity varies by service</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Views, downloads, and unique viewers logged</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Audit history &amp; access records</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Email records only</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Logging varies by service</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Timestamped history; exportable audit reports</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Secure Q&amp;A and communication</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Scattered email threads</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Usually handled separately</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Structured Q&amp;A linked to documents</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Changing or ending access</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Cannot recall a sent attachment</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Link controls vary; saved copies remain</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Change/end online access; future access only</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Downloaded copies &amp; screenshots</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Recipient may retain or capture a copy</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Controls cannot stop all copying</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Watermarks deter; cannot erase saved copies</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p className="text-xs text-gray-600 mt-3 text-center">
                                Email and cloud-sharing behavior varies by provider and configuration. SpaceNexus capabilities reflect its
                                product documentation. Watermarking deters unauthorized distribution but does not prevent screenshots,
                                photographs, or all external copying. Revoking access affects future online access only and cannot erase
                                copies already downloaded.
                            </p>
                        </div>
                    </div>
                </section>

                {/* What is secure document sharing */}
                <section className="py-14 bg-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">What is secure document sharing?</h2>
                        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-4">
                            <p>
                                Secure document sharing is the controlled exchange of confidential documents with internal or external recipients. Features vary by provider; for a sale process, teams typically look for named-user access, permissions, activity records, and a way to manage diligence questions together.
                            </p>
                            <p>
                                A virtual data room is designed for transactions such as M&amp;A, where sellers and advisors need to share materials with multiple buyer groups while maintaining oversight of access and questions.
                            </p>
                            <p>
                                SpaceNexus documents buyer and advisor permissions, document activity tracking, dynamic watermarking, audit history, and Q&amp;A features. Review the linked feature pages for the specific controls described; no technical control can eliminate every way a recipient might copy information.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Why Email Fails */}
                <section id="email-problems" className="py-16 lg:py-20 bg-[#f8f9fa] scroll-mt-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">The Problem</p>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why email fails for confidential documents</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Email is the most common method of sharing confidential documents — and the least secure. Here&apos;s why email-based document sharing creates unacceptable risk in 2026.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {emailProblems.map((item) => (
                                <div key={item.problem} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-start gap-3 mb-3">
                                        <XIcon />
                                        <h3 className="text-base font-bold text-gray-900">{item.problem}</h3>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed pl-7">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Must-Have Features */}
                <section id="features" className="py-16 lg:py-20 bg-white scroll-mt-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Feature Checklist</p>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Must-have features for secure document sharing</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                These nine capabilities are the baseline for any secure document sharing platform. Anything missing is a red flag for confidential content.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {mustHaveFeatures.map((feature) => (
                                <div key={feature.title} className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:border-[#2563eb]/20 transition-all">
                                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center mb-4">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feature.icon} />
                                        </svg>
                                    </div>
                                    <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Secure File Sharing & Granular Permissions */}
                <section id="secure-file-sharing-permissions" className="py-16 lg:py-20 bg-[#f8f9fa] scroll-mt-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Secure File Sharing</p>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Secure File Sharing & Granular Permissions</h2>
<p className="text-gray-600 max-w-2xl mx-auto">
    Which secure file-sharing platforms provide audit trails and granular permissions? This section explains the documented role-based permissions, user activity monitoring, document access history, and audit reports, and how these differ from other sharing approaches. For related capabilities, see <Link href="/features/security-compliance" className="text-[#2563eb] hover:underline">Security &amp; Compliance</Link>, <Link href="/features/users-permissions" className="text-[#2563eb] hover:underline">Users &amp; Permissions</Link>, <Link href="/features/data-room" className="text-[#2563eb] hover:underline">VDR Data Room Features</Link>, and <Link href="/solutions/mergers-and-acquisitions-vdr" className="text-[#2563eb] hover:underline">M&amp;A VDR Solutions</Link>.
</p>
                        </div>

                        {/* Permission Levels */}
                        <div className="grid md:grid-cols-3 gap-8 mb-12">
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Role-Based Access Control</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Create custom user roles (Admin, Buyer, Seller, Legal, Finance) and assign role-based permissions across documents, folders, and Q&A activities. Each role gets distinct viewing, uploading, editing, downloading, and deleting rights — so every counterparty sees only what they are authorized to see.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Custom roles (Admin, Buyer, Seller, Legal, Finance)</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Role-based permissions for docs, folders, Q&amp;A</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> No per-file individual configuration needed</li>
                                </ul>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Folder, Document &amp; Page-Level Permissions</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Set permissions independently at the folder, document, and page level. Restrict entire sections of the data room to specific roles, or apply finer controls to individual sensitive files within shared folders. Time-limited access windows and deal-specific restrictions are supported.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Folder-level access restrictions</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Document-level access controls</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Page-level permissions</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Time-limited access windows</li>
                                </ul>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">User Activity Monitoring</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Real-time engagement analytics show which recipients viewed which documents, for how long, and how many times. Per-user heatmaps reveal which counterparties are most engaged — critical intelligence during M&A negotiations.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Per-user view tracking</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Time-on-page analytics</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Engagement heatmaps</li>
                                </ul>
                            </div>
                        </div>

                        {/* Access Tracking */}
                        <div className="grid md:grid-cols-3 gap-8 mb-12">
                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Document Access Tracking</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Product documentation describes activity history for document access and permission changes, helping deal teams review who accessed materials and when.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> View/download/print logging</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Permission change tracking</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Version control with rollback</li>
                                </ul>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Audit History and Reports</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Timestamped audit history and a downloadable audit report are documented for security review. Teams can use these records for internal transaction oversight; legal or regulatory sufficiency depends on the matter.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Timestamped activity history</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Downloadable audit report</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Supports internal diligence oversight</li>
                                </ul>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Watermarking &amp; Download Restrictions</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                    Product documentation describes dynamic, viewer-specific watermarks and download controls for user groups. These safeguards can deter redistribution and support traceability, but cannot prevent screenshots, photographs, or every form of external copying.
                                </p>
                                <ul className="text-xs text-gray-500 space-y-2">
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Dynamic per-viewer watermarks</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Download disable per group</li>
                                    <li className="flex items-start gap-2"><span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span> Server-side rendered watermarks</li>
                                </ul>
                            </div>
                        </div>

                        {/* Software Category Comparison */}
                        <div className="mb-12">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Business Sale Document Sharing: Email vs Cloud vs VDR</h3>
                            <p className="text-gray-600 mb-6 max-w-2xl">
                                A virtual data room can centralize buyer access, document activity, and diligence Q&amp;A. Email and cloud-sharing controls vary; the table compares typical workflow differences with the SpaceNexus features documented in its product pages.
                            </p>
                            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold text-gray-900 w-48">Deal workflow</th>
                                            <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Email attachments</th>
                                            <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Ordinary cloud sharing</th>
                                            <th className="px-4 py-3 text-center font-semibold text-[#2563eb] min-w-32">VDR (SpaceNexus)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Buyer and advisor access</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Recipient gets the attachment</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Link and role controls vary</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Named users and custom roles</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Document permissions</td>
                                            <td className="px-4 py-3 text-center text-gray-600">No controls after delivery</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Provider-dependent</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Role and folder/document controls</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Document views and buyer activity</td>
                                            <td className="px-4 py-3 text-center text-gray-600">No central document history</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Activity varies by service</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Activity analytics and access history</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Diligence questions</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Scattered email threads</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Usually handled separately</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Q&amp;A workflow with status/assignment</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Watermarking</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Not viewer-specific by default</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Provider-dependent</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Dynamic viewer-specific watermarks</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Download and print limits</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Cannot control a delivered copy</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Provider-dependent</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Restrictions documented; configure where available</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Audit and activity history</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Email records only</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Logging varies by service</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Timestamped history and downloadable report</td>
                                        </tr>
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-gray-800">Copying outside the platform</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Can be forwarded or saved</td>
                                            <td className="px-4 py-3 text-center text-gray-600">Controls cannot stop all copying</td>
                                            <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Watermarks deter; screenshots remain possible</td>
                                        </tr>
                                    </tbody>
                                </table>
                                <p className="text-xs text-gray-600 mt-3 text-center">
                                    Email and cloud-sharing behavior varies by provider and configuration. SpaceNexus capabilities reflect its product documentation. Access, download, print, and watermark controls cannot prevent every screenshot, photograph, or external copy.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Use Cases by Industry */}
                <section className="py-16 lg:py-20 bg-[#f8f9fa]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Secure document sharing by industry</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Every industry handles confidential documents differently. Here are the most common secure document sharing use cases by sector.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                            {industryUseCases.map((uc) => (
                                <div key={uc.title} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md hover:border-[#2563eb]/20 transition-all flex flex-col">
                                    <h3 className="text-base font-bold text-gray-900 mb-2">{uc.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed mb-3 flex-1">{uc.description}</p>
                                    {uc.link && (
                                        <Link href={uc.link} className="text-xs font-semibold text-[#2563eb] hover:underline inline-flex items-center gap-1 mt-auto">
                                            Learn more
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Best Practices */}
                <section className="py-16 lg:py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">10 best practices for secure document sharing</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Even the best platform fails without the right processes. These ten best practices help you get the most out of any secure document sharing platform.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-5">
                            {bestPractices.map((bp, i) => (
                                <div key={bp.title} className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-start gap-3 mb-2">
                                        <span className="shrink-0 w-8 h-8 rounded-full bg-[#2563eb] text-white flex items-center justify-center text-sm font-bold">{i + 1}</span>
                                        <h3 className="text-base font-bold text-gray-900 pt-1">{bp.title}</h3>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed pl-11">{bp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Selection Criteria */}
                <section className="py-16 lg:py-20 bg-[#f8f9fa]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">How to choose a secure document sharing platform</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Use these eight criteria to evaluate any secure document sharing platform. Prioritize based on your specific industry, document sensitivity, and recipient types.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-5">
                            {selectionCriteria.map((c) => (
                                <div key={c.title} className="bg-white rounded-2xl border border-gray-100 p-6">
                                    <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-start gap-2">
                                        <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">✓</span>
                                        {c.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 leading-relaxed pl-7">{c.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-16 lg:py-20 bg-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                            Frequently asked questions about secure document sharing
                        </h2>
                        <div className="space-y-5">
                            {faqItems.map((item) => (
                                <div key={item.question} className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                    <h3 className="text-base font-bold text-gray-900 mb-3">{item.question}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{item.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Law firm FAQs */}
                <section id="law-firm-faqs" className="py-16 lg:py-20 bg-[#f8f9fa]">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                            Frequently asked questions about law firm document sharing
                        </h2>
                        <div className="space-y-5">
                            <div className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                <h3 className="text-base font-bold text-gray-900 mb-3">How can law firms keep client documents confidential when sharing with counterparties?</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Use a virtual data room with named-user access, role-based and document-level permissions,
                                    view-only mode, download and printing restrictions, and dynamic watermarks. Record every view
                                    and download in an audit history. SpaceNexus does not provide legal advice, and these controls
                                    do not guarantee confidentiality or compliance with professional rules — counsel remains
                                    responsible for applicable obligations.
                                </p>
                            </div>
                            <div className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                <h3 className="text-base font-bold text-gray-900 mb-3">Can external counsel and advisors be given separate access?</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Yes. SpaceNexus supports custom roles (Admin, Buyer, Seller, Legal, Finance) plus folder-,
                                    document-, and page-level permissions, so external counsel and advisors can be granted only
                                    the folders and documents needed for their review. Access can be adjusted as the matter advances.
                                </p>
                            </div>
                            <div className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                <h3 className="text-base font-bold text-gray-900 mb-3">Can I set different permissions for different documents?</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Yes. SpaceNexus documents granular permissions at the folder, document, and page level. You can
                                    restrict entire sections of the data room to specific roles, or apply finer controls to individual
                                    sensitive files within shared folders. Time-limited access windows are also supported.
                                </p>
                            </div>
                            <div className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                <h3 className="text-base font-bold text-gray-900 mb-3">Is there an audit trail of who accessed client documents?</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    SpaceNexus audit history records data-room events such as logins, document views, downloads,
                                    prints, permission changes, and Q&amp;A exchanges with timestamps, IP addresses, and user
                                    identities. Audit reports can be exported. The legal or regulatory sufficiency of these records
                                    depends on the matter and applicable requirements.
                                </p>
                            </div>
                            <div className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                <h3 className="text-base font-bold text-gray-900 mb-3">If I revoke a user&apos;s access, are downloaded copies deleted?</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    No. Ending or changing a user&apos;s data-room access affects future online access only. It cannot
                                    erase a copy a recipient previously downloaded or saved outside the platform, and it cannot
                                    prevent screenshots or other external capture. Download and print restrictions govern actions
                                    inside the platform only.
                                </p>
                            </div>
                            <div className="bg-[#f8f9fa] rounded-2xl border border-gray-100 p-6">
                                <h3 className="text-base font-bold text-gray-900 mb-3">Does SpaceNexus provide legal advice or guarantee compliance?</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    No. SpaceNexus is a document-sharing platform and does not provide legal advice. The platform
                                    documents security and access-control features; it does not guarantee legal or regulatory
                                    compliance. Counsel should evaluate whether the controls meet the requirements of a particular
                                    matter and applicable professional rules.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Related Links */}
                <section className="py-10 bg-[#f8f9fa] border-t border-gray-100">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <p className="text-sm font-semibold text-gray-700 mb-4">Continue exploring</p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <Link href="/solutions/secure-document-sharing-for-legal" className="text-sm font-semibold text-[#2563eb] hover:underline">
                                Secure Document Sharing for Legal →
                            </Link>
                            <span className="text-gray-300">|</span>
                            <Link href="/data-room-software" className="text-sm font-semibold text-[#2563eb] hover:underline">
                                Data Room Software →
                            </Link>
                            <span className="text-gray-300">|</span>
                            <Link href="/features/data-room" className="text-sm font-semibold text-[#2563eb] hover:underline">
                                VDR Data Room →
                            </Link>
                            <span className="text-gray-300">|</span>
                            <Link href="/features/security-compliance" className="text-sm font-semibold text-[#2563eb] hover:underline">
                                Security &amp; Compliance →
                            </Link>
                            <span className="text-gray-300">|</span>
                            <Link href="/features/qa" className="text-sm font-semibold text-[#2563eb] hover:underline">
                                Transaction Q&amp;A →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-[#f8f9fa]">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Stop sharing confidential documents over email
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Use a transaction data room to coordinate buyer permissions, document activity, and diligence Q&amp;A in one workspace.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/demo" className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">
                                Request a Live Demo
                                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                            <Link href="/pricing" className="inline-flex items-center px-8 py-4 text-base font-semibold text-gray-700 border border-gray-200 hover:border-[#2563eb]/40 rounded-full transition-all duration-200">
                                See Pricing
                            </Link>
                        </div>
                        <p className="text-sm text-gray-600 mt-6">SOC 2 Type II · ISO 27001 · GDPR Compliant · No credit card required · Cancel anytime</p>
                    </div>
                </section>
                        {/* Related VDR Resources */}
            <section className="py-14 lg:py-20 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Related VDR Resources</p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Continue exploring VDR resources</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Link
                            href="/legal-document-management"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">For legal teams.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Legal document management →</h3>
                        </Link>
                        <Link
                            href="/board-portal-software"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">For boards.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Board portal software →</h3>
                        </Link>
                        <Link
                            href="/solutions/secure-document-sharing-for-legal"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">For legal teams.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Secure document sharing for legal →</h3>
                        </Link>
                        <Link
                            href="/investor-due-diligence"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Investor communications.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Fundraising & investor DD →</h3>
                        </Link>
                        <Link
                            href="/best-data-room-for-startups"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">7 providers ranked.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Best data rooms for startups →</h3>
                        </Link>
                    </div>
                
            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-11-25" />
            </div></div>
            </section>

</main>
        </>
    );
}
