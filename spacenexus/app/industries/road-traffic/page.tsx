import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
  title: "Road Traffic Data Room | SpaceNexus",
  description: "Virtual data room for road infrastructure, tolling, and traffic-management transactions. SOC 2 certified.",
  keywords: ["road traffic data room", "tolling diligence", "traffic management data room", "road infrastructure M&A"],
  alternates: { canonical: "https://spacenexus.net/industries/road-traffic" },
  openGraph: {
    title: "Road Traffic Data Room | SpaceNexus",
    description: "Virtual data room for road infrastructure and traffic-management transactions.",
    url: "https://spacenexus.net/industries/road-traffic",
    type: "website",
  },
};

const capabilities = [
  { title: "Road Infrastructure Diligence", description: "Organize road network records, tolling agreements, and infrastructure documentation for road traffic transactions.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m0 0V5m0 7h6m-6 0h.01M9 16h.01" /></svg>) },
  { title: "Tolling & Concession Agreements", description: "Manage toll road contracts, concession agreements, and traffic-management documentation during due diligence.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16.5V13.75c0-.621.778-1.125 1.75-1.125h.213c2.227 0 3.227 1.014 3.227 1.125v2.75c0 .621-.778 1.125-1.75 1.125h-.213c-.972 0-1.75-.504-1.75-1.125z" /></svg>) },
  { title: "Traffic Management Records", description: "Share traffic monitoring, signal systems, and traffic-management documentation with potential acquirers and partners.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>) },
  { title: "Safety & Compliance", description: "Securely share road safety audits, traffic compliance records, and regulatory filings for road traffic deals.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>) },
  { title: "Fleet & Asset Operations", description: "Document vehicle fleet records, road asset inventories, and traffic-management workflows.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>) },
];

const serviceSchema = {
  "@context": "https://schema.org", "@type": "Service", name: "Road Traffic Virtual Data Room",
  description: "Virtual data room for road infrastructure, tolling, and traffic-management transactions. SOC 2 certified.",
  url: "https://spacenexus.net/industries/road-traffic", serviceType: "Virtual Data Room",
  provider: { "@type": "Organization", name: "SpaceNexus", url: "https://spacenexus.net" },
  areaServed: { "@type": "Place", name: "Worldwide" },
  audience: { "@type": "BusinessAudience", audienceType: "Traffic management executives, tolling operators, and road infrastructure deal teams" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://spacenexus.net/industries" },
    { "@type": "ListItem", position: 3, name: "Road Traffic", item: "https://spacenexus.net/industries/road-traffic" },
  ],
};

const faqs = [
  { question: "What road traffic documents belong in a data room?", answer: "Road network records, tolling agreements, traffic management documentation, safety audits, and compliance filings are commonly shared in road traffic data rooms." },
  { question: "Can I control access to traffic and tolling data?", answer: "Yes. SpaceNexus provides role-based access controls, dynamic watermarking, view-only mode, and access expiration for traffic and tolling documentation." },
  { question: "What transactions use road traffic data rooms?", answer: "Toll road acquisitions, traffic management deals, road infrastructure concessions, tolling operator transactions, and traffic system partnerships." },
];

export default function RoadTrafficPage() {
  return (
    <>
      <Script id="road-traffic-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="road-traffic-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main className="pt-20 lg:pt-24">
        <Script id="rt-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }) }} />
        <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#f8f9fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Link href="/industries" className="inline-flex items-center text-sm text-gray-600 hover:text-[#2563eb] mb-6 transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>All Industries</Link>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-700 text-sm font-medium mb-4">Road Traffic</div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Secure Data Rooms for Road Traffic</h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">Manage road infrastructure, tolling, and traffic-management transactions with a platform built for road traffic diligence requirements.</p>
                <Link href="/demo" className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">Request a Demo<svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-3xl" />
                <div className="relative bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-fuchsia-100 text-fuchsia-600 flex items-center justify-center"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m0 0V5m0 7h6m-6 0h.01M9 16h.01" /></svg></div>
                    <div><h3 className="font-semibold text-gray-900">Road Traffic Transactions</h3><p className="text-sm text-gray-600">Traffic-ready document management</p></div>
                  </div>
                  <div className="space-y-3">{["Road Infrastructure Diligence","Tolling & Concession Agreements","Traffic Management Records","Safety & Compliance","Fleet & Asset Operations"].map((item, i) => (<div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><svg className="w-5 h-5 text-fuchsia-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg><span className="text-sm text-gray-700">{item}</span></div>))}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 lg:py-24 bg-[#f8f9fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900 mb-4">Purpose-Built for Road Traffic</h2><p className="text-lg text-gray-600 max-w-2xl mx-auto">Features designed for the unique documentation and compliance requirements of road traffic and tolling transactions.</p></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{capabilities.map((capability, index) => (<div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"><div className="w-12 h-12 rounded-xl bg-fuchsia-50 text-fuchsia-600 flex items-center justify-center mb-4">{capability.icon}</div><h3 className="text-lg font-semibold text-gray-900 mb-2">{capability.title}</h3><p className="text-gray-600 text-sm leading-relaxed">{capability.description}</p></div>))}</div>
          </div>
        </section>
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-bold text-gray-900 mb-8">Why Organizations Choose Space Nexus for Road Traffic</h2><div className="prose prose-lg max-w-none text-gray-600"><p className="mb-6">Road traffic transactions involve extensive documentation across road networks, tolling systems, traffic operations, and compliance records. SpaceNexus provides a secure environment to share tolling agreements, traffic management records, and road infrastructure documentation while maintaining complete access control.</p><p className="mb-6">Every document access, download, and modification is logged with full audit trails, supporting regulatory compliance for road traffic deals.</p><p className="mb-6">Structured Q&A workflows and engagement analytics help deal teams track which buyers are most active and which documents receive the most attention.</p></div></div>
        </section>
        <section className="py-16 lg:py-24 bg-[#f8f9fa]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Ready to Support Your Road Traffic Transactions?</h2><p className="text-gray-600 mb-8">See how SpaceNexus can help with your next road traffic or tolling deal.</p><Link href="/demo" className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">Request a Demo<svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link></div>
        </section>
        <section className="py-14 lg:py-20 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Related VDR Resources</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Road Traffic — related resources</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/solutions/mergers-and-acquisitions-vdr" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Toll road acquisition M&A.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">M&A virtual data room →</h3></Link>
              <Link href="/features/security-compliance" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Traffic compliance records.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Security & compliance →</h3></Link>
              <Link href="/solutions/secure-document-sharing-for-legal" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Concession contract handling.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Secure document sharing →</h3></Link>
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

