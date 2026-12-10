import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
  title: "Mining & Metals Data Room | SpaceNexus",
  description: "Virtual data room for mining asset transactions, mineral rights agreements, and metals processing diligence. SOC 2 certified.",
  keywords: ["mining data room", "metals processing diligence", "mineral rights data room", "mining M&A"],
  alternates: { canonical: "https://spacenexus.net/industries/mining-metals" },
  openGraph: {
    title: "Mining & Metals Data Room | SpaceNexus",
    description: "Virtual data room for mining asset transactions and mineral rights agreements.",
    url: "https://spacenexus.net/industries/mining-metals",
    type: "website",
  },
};

const capabilities = [
  { title: "Mining Asset Diligence", description: "Organize mineral rights, exploration data, and mine asset documentation for mining and metals transactions.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>) },
  { title: "Mineral Rights Agreements", description: "Manage mineral rights contracts, mining concessions, and resource extraction documentation during due diligence.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>) },
  { title: "Metals Processing Records", description: "Share smelting, refining, and metals processing documentation with potential acquirers and partners.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>) },
  { title: "Environmental & Safety", description: "Securely share environmental impact assessments, reclamation plans, and mining safety records.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>) },
  { title: "Equipment & Reserves", description: "Document mining equipment, reserve estimates, and resource-development workflows.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>) },
];

const serviceSchema = {
  "@context": "https://schema.org", "@type": "Service", name: "Mining & Metals Virtual Data Room",
  description: "Virtual data room for mining asset transactions, mineral rights agreements, and metals processing diligence. SOC 2 certified.",
  url: "https://spacenexus.net/industries/mining-metals", serviceType: "Virtual Data Room",
  provider: { "@type": "Organization", name: "SpaceNexus", url: "https://spacenexus.net" },
  areaServed: { "@type": "Place", name: "Worldwide" },
  audience: { "@type": "BusinessAudience", audienceType: "Mining executives, metals processors, and resource deal teams" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://spacenexus.net/industries" },
    { "@type": "ListItem", position: 3, name: "Mining & Metals", item: "https://spacenexus.net/industries/mining-metals" },
  ],
};

const faqs = [
  { question: "What mining documents belong in a data room?", answer: "Mineral rights, exploration data, mine asset records, metals processing documentation, environmental assessments, and reserve estimates are commonly shared in mining data rooms." },
  { question: "Can I protect mineral rights and reserve data?", answer: "Yes. SpaceNexus provides view-only mode, dynamic watermarking, download restrictions, and access expiration to protect mineral rights and reserve documentation." },
  { question: "What transactions use mining data rooms?", answer: "Mine acquisitions, mineral rights deals, metals processing transactions, mining concessions, and resource development partnerships." },
];

export default function MiningMetalsPage() {
  return (
    <>
      <Script id="mining-metals-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="mining-metals-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main className="pt-20 lg:pt-24">
        <Script id="mm-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }) }} />
        <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#f8f9fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Link href="/industries" className="inline-flex items-center text-sm text-gray-600 hover:text-[#2563eb] mb-6 transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>All Industries</Link>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">Mining & Metals</div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Secure Data Rooms for Mining & Metals</h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">Manage mining asset transactions, mineral rights agreements, and metals processing diligence with a platform built for resource transaction requirements.</p>
                <Link href="/demo" className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">Request a Demo<svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-green-50 to-lime-50 rounded-3xl" />
                <div className="relative bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg></div>
                    <div><h3 className="font-semibold text-gray-900">Mining & Metals Transactions</h3><p className="text-sm text-gray-600">Resource-ready document management</p></div>
                  </div>
                  <div className="space-y-3">{["Mining Asset Diligence","Mineral Rights Agreements","Metals Processing Records","Environmental & Safety","Equipment & Reserves"].map((item, i) => (<div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg><span className="text-sm text-gray-700">{item}</span></div>))}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 lg:py-24 bg-[#f8f9fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900 mb-4">Purpose-Built for Mining & Metals</h2><p className="text-lg text-gray-600 max-w-2xl mx-auto">Features designed for the unique documentation and compliance requirements of mining and metals transactions.</p></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{capabilities.map((capability, index) => (<div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"><div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-4">{capability.icon}</div><h3 className="text-lg font-semibold text-gray-900 mb-2">{capability.title}</h3><p className="text-gray-600 text-sm leading-relaxed">{capability.description}</p></div>))}</div>
          </div>
        </section>
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-bold text-gray-900 mb-8">Why Organizations Choose Space Nexus for Mining & Metals</h2><div className="prose prose-lg max-w-none text-gray-600"><p className="mb-6">Mining transactions involve extensive documentation across mineral rights, exploration data, processing systems, and environmental compliance records. SpaceNexus provides a secure environment to share mineral rights contracts, reserve estimates, and processing documentation while maintaining complete access control.</p><p className="mb-6">Every document access, download, and modification is logged with full audit trails, supporting environmental compliance and regulatory review for mining deals.</p><p className="mb-6">Structured Q&A workflows and engagement analytics help deal teams track which buyers are most active and which documents receive the most attention.</p></div></div>
        </section>
        <section className="py-16 lg:py-24 bg-[#f8f9fa]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Ready to Support Your Mining & Metals Transactions?</h2><p className="text-gray-600 mb-8">See how SpaceNexus can help with your next mining or metals transaction.</p><Link href="/demo" className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">Request a Demo<svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link></div>
        </section>
        <section className="py-14 lg:py-20 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Related VDR Resources</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Mining & Metals — related resources</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/solutions/mergers-and-acquisitions-vdr" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Mine acquisition M&A.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">M&A virtual data room →</h3></Link>
              <Link href="/features/security-compliance" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Environmental records.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Security & compliance →</h3></Link>
              <Link href="/solutions/secure-document-sharing-for-legal" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Mineral rights handling.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Secure document sharing →</h3></Link>
            </div>
            <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2><div className="space-y-4">{faqs.map((faq, i) => (<div key={i} className="bg-[#f8f9fa] rounded-xl border border-gray-200 p-6"><h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3><p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p></div>))}</div></div>
            </section>
            <div className="py-6 text-center border-t border-gray-100 mt-8"><LastUpdated date="2026-08-01" /></div>
          </div>
        </section>
      </main>
    </>
  );
}

