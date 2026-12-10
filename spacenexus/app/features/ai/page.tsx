import Link from "next/link";
import Script from "next/script";
import Image from "next/image";
import type { Metadata } from "next";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
  title: "AI Features | AI-Powered Virtual Data Room | SpaceNexus",
  description: "AI-powered VDR capabilities including document redaction, auto-categorization, structured Q&A workflows, smart document analysis, and buyer engagement analytics for M&A due diligence.",
  keywords: [
    "AI VDR platform",
    "machine learning virtual data room",
    "AI document redaction",
    "auto-categorization VDR",
    "structured Q&A workflows",
    "smart document analysis due diligence",
    "buyer engagement analytics",
  ],
  alternates: {
    canonical: "https://spacenexus.net/features/ai",
  },
  openGraph: {
    title: "AI Features | AI-Powered Virtual Data Room | SpaceNexus",
    description:
      "AI-powered virtual data room capabilities for M&A due diligence — document redaction, auto-categorization, structured Q&A, smart document analysis, and buyer engagement analytics.",
    url: "https://spacenexus.net/features/ai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Features — AI-Powered VDR | SpaceNexus",
    description:
      "AI-powered virtual data room with document redaction, auto-categorization, structured Q&A, smart document analysis, and buyer engagement analytics.",
  },
};

const capabilities: {
  number: string;
  title: string;
  description: string;
  details: string[];
  image?: string;
}[] = [
  {
    number: "01",
    title: "AI Document Redaction",
    description:
      "Automatically detect and redact personally identifiable information (PII), financial figures, and privileged content across PDFs, Word documents, and scanned files on every upload.",
    details: [
      "Auto-detect PII and sensitive data",
      "Redact financial figures and privileged info",
      "Supports PDF, Word, and scanned files",
      "Manual override and review controls",
    ],
    image: "/spacenexus/images/AI-Powered Document Redaction.png",
  },
  {
    number: "02",
    title: "Auto-Categorization",
    description:
      "AI automatically tags and organizes uploaded documents into relevant deal categories, reducing manual sorting and helping buyers find what they need faster.",
    details: [
      "Automatic document tagging",
      "Deal-category organization",
      "Reduces manual sorting",
      "Faster document discovery",
    ],
    image: "/spacenexus/images/AI-Powered Document Categorization Capability.png",
  },
  {
    number: "03",
    title: "Structured Q&A Workflows",
    description:
      "AI-assisted question routing and categorization across Legal, Finance, HR, and Tax workstreams. Track question status, control answer publishing, and maintain a full audit trail.",
    details: [
      "AI-assisted question routing",
      "Categorize by deal workstream",
      "Controlled answer publishing",
      "Full audit trail",
    ],
    image: "/spacenexus/images/Structured QA Workflow Dashboard.png",
  },
];

const aiFeatures = [
  {
    title: "Smart Document Analysis",
    description:
      "AI-powered full-text search and document preview across your entire data room. Surface relevant clauses, financial terms, and key dates without manual review.",
  },
  {
    title: "Buyer Engagement Analytics",
    description:
      "Track which buyers are most active, which documents they view, and how long they spend on each page — AI-surfaced engagement signals to prioritize serious bidders.",
  },
  {
    title: "Role-Based Permissions",
    description:
      "AI-enhanced granular access controls with ethical walls. Set folder-level permissions, time-limited access, and view-only modes to keep sensitive deal data protected.",
  },
];

const workflowSteps: { step: string; title: string; description: string; icon: string; image?: string }[] = [
  {
    step: "01",
    title: "Upload",
    description: "Drag and drop deal documents into the data room. PDFs, Word files, and scans are accepted.",
    icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12",
    image: "/spacenexus/images/Upload Deal Documents Interface.png",
  },
  {
    step: "02",
    title: "AI Processing",
    description: "AI reads every page — extracting text, tables, and key terms while scanning for sensitive data.",
    icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
    image: "/spacenexus/images/AI Document Processing Dashboard.png",
  },
  {
    step: "03",
    title: "Auto-Categorization",
    description: "Documents are automatically tagged and filed into the right deal categories and folders.",
    icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z",
    image: "/spacenexus/images/AI-Powered Document Categorization.png",
  },
  {
    step: "04",
    title: "AI Assist",
    description: "Ask questions, surface clauses, and get instant answers backed by your document set.",
    icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
    image: "/spacenexus/images/SpaceNexus AI Assist Agreement Summary.png",
  },
];

const faqs = [
  {
    question: "What AI features does SpaceNexus include?",
    answer:
      "SpaceNexus includes AI-powered document redaction, auto-categorization of uploaded documents, structured Q&A workflows with category-based routing, smart full-text document search, buyer engagement analytics, and role-based permissions.",
  },
  {
    question: "Does SpaceNexus offer AI document redaction?",
    answer:
      "Yes. AI-powered document redaction is included across all plans. The AI automatically detects and redacts PII, financial figures, and privileged information across PDFs, Word documents, and scanned files on every upload.",
  },
  {
    question: "How does auto-categorization work?",
    answer:
      "Uploaded documents are automatically tagged and organized into relevant deal categories by AI, reducing manual sorting and helping buyers find relevant documents faster.",
  },
  {
    question: "Can AI help with Q&A during due diligence?",
    answer:
      "Yes. SpaceNexus provides AI-assisted question routing and categorization across Legal, Finance, HR, and Tax workstreams, with controlled answer publishing and a full audit trail.",
  },
  {
    question: "Does SpaceNexus provide buyer engagement analytics?",
    answer:
      "Yes. AI-surfaced engagement signals track which buyers are most active, which documents they view, and how long they spend on each page to help prioritize serious bidders.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function AIPage() {
  return (
    <main className="pt-20 lg:pt-24">
      <Script
        id="ai-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
              { "@type": "ListItem", position: 2, name: "Features", item: "https://spacenexus.net/features" },
              { "@type": "ListItem", position: 3, name: "AI Features", item: "https://spacenexus.net/features/ai" },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-4">
                <span className="w-8 h-8 rounded bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center">
                  Ai
                </span>
                AI-Powered Data Room
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                AI Features for Faster Due Diligence
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg lg:max-w-none">
                SpaceNexus applies AI to document redaction, categorization, Q&A workflows,
                and buyer engagement — so your deal team can focus on the transaction, not
                manual document sorting.
              </p>
              <Link
                href="/demo"
                className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25"
              >
                Request a Demo
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="order-1 lg:order-2 relative">
              <Image
                src="/spacenexus/images/AI-Powered Due Diligence.png"
                alt="AI-Powered Due Diligence — Due Diligence Report"
                width={1200}
                height={800}
                className="w-full max-w-full rounded-3xl shadow-2xl shadow-purple-500/20 object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core AI Capabilities */}
      <section className="py-20 lg:py-28 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core AI Capabilities</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              AI features built directly into the SpaceNexus virtual data room to accelerate
              M&A, fundraising, and legal due diligence.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {capabilities.map((cap) => (
              <div
                key={cap.number}
                className="relative bg-white rounded-3xl p-8 border border-gray-200 hover:border-indigo-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {cap.number}
                </div>
                {cap.image && (
                  <div className="mb-6 mt-2 rounded-2xl overflow-hidden border border-gray-100 bg-gradient-to-br from-indigo-50 to-purple-50">
                    <Image
                      src={cap.image}
                      alt={`${cap.title} — SpaceNexus AI capability`}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{cap.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{cap.description}</p>
                <ul className="space-y-2">
                  {cap.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-2 h-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - 4-Step Workflow */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl -translate-y-1/2 opacity-60" />
          <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl -translate-y-1/2 opacity-60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Workflow</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how SpaceNexus AI transforms document handling across your deal workflow — from upload to insight.
            </p>
          </div>

          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-0.5 bg-gradient-to-r from-[#2563eb]/0 via-[#2563eb]/30 to-[#7c3aed]/0" aria-hidden="true" />
            {workflowSteps.map((item, i) => (
              <div
                key={item.step}
                className="group relative bg-white rounded-2xl border border-gray-200 p-6 pt-8 shadow-sm hover:border-[#7c3aed]/40 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
              >
                {item.image ? (
                  <div className="relative z-10 mb-5 rounded-xl overflow-hidden border border-gray-100 bg-gradient-to-br from-indigo-50 to-purple-50">
                    <Image
                      src={item.image}
                      alt={`${item.title} — SpaceNexus AI workflow step`}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                ) : (
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#7c3aed] text-white flex items-center justify-center mb-5 shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={item.icon} />
                    </svg>
                  </div>
                )}
                <h3 className="relative z-10 text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="relative z-10 text-sm text-gray-600 leading-relaxed">{item.description}</p>
                {i < workflowSteps.length - 1 && (
                  <span className="lg:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 text-[#7c3aed]/60" aria-hidden="true">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Powered Deal Tools */}
      <section className="py-20 lg:py-28 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">AI-Powered Deal Tools</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Additional AI capabilities that support secure, efficient deal workflows.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  {i === 0 ? (
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ) : i === 1 ? (
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ) : (
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 p-8 lg:p-12 overflow-hidden shadow-2xl shadow-indigo-500/25">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 relative z-10">
              Ready to See AI-Powered Due Diligence?
            </h2>
            <p className="text-indigo-100 mb-8 max-w-xl mx-auto relative z-10">
              Schedule a personalized demo to explore how SpaceNexus AI features can
              accelerate your deal workflow.
            </p>
            <Link
              href="/demo"
              className="relative z-10 inline-flex items-center px-8 py-4 text-base font-semibold text-indigo-600 bg-white hover:bg-gray-100 rounded-full transition-all duration-200 shadow-lg"
            >
              Request a Demo
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#f8f9fa] rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-6 text-center border-t border-gray-100 mt-8">
        <LastUpdated date="2026-08-01" />
      </div>
    </main>
  );
}
