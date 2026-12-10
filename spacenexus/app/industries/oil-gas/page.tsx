import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
  title: "Oil & Gas Data Room | SpaceNexus",
  description: "Virtual data room for oil, gas, and energy-resource transactions, exploration rights, and infrastructure diligence. SOC 2 certified.",
  keywords: ["oil and gas data room", "energy diligence", "exploration rights data room", "oil gas M&A"],
  alternates: { canonical: "https://spacenexus.net/industries/oil-gas" },
  openGraph: {
    title: "Oil & Gas Data Room | SpaceNexus",
    description: "Virtual data room for oil, gas, and energy-resource transactions.",
    url: "https://spacenexus.net/industries/oil-gas",
    type: "website",
  },
};

const capabilities = [
  { title: "Energy Asset Diligence", description: "Organize exploration rights, drilling records, and energy infrastructure documentation for oil and gas transactions.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>) },
  { title: "Exploration Rights Agreements", description: "Manage oil and gas leases, exploration permits, and resource extraction documentation during due diligence.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>) },
  { title: "Infrastructure Records", description: "Share pipeline, refinery, and energy infrastructure documentation with potential acquirers and partners.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>) },
  { title: "Environmental & Safety", description: "Securely share environmental impact assessments, spill response plans, and energy safety records.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>) },
  { title: "Reserves & Production", description: "Document reserve estimates, production data, and energy-resource development workflows.", icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>) },
];

const serviceSchema = {
  "@context": "https://schema.org", "@type": "Service", name: "Oil & Gas Virtual Data Room",
  description: "Virtual data room for oil, gas, and energy-resource transactions, exploration rights, and infrastructure diligence. SOC 2 certified.",
  url: "https://spacenexus.net/industries/oil-gas", serviceType: "Virtual Data Room",
  provider: { "@type": "Organization", name: "SpaceNexus", url: "https://spacenexus.net" },
  areaServed: { "@type": "Place", name: "Worldwide" },
  audience: { "@type": "BusinessAudience", audienceType: "Energy executives, oil and gas operators, and resource deal teams" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://spacenexus.net/industries" },
    { "@type": "ListItem", position: 3, name: "Oil & Gas", item: "https://spacenexus.net/industries/oil-gas" },
  ],
};

const faqs = [
  { question: "What oil and gas documents belong in a data room?", answer: "Exploration rights, drilling records, lease agreements, infrastructure documentation, environmental assessments, and reserve estimates are commonly shared in oil and gas data rooms." },
  { question: "Can I protect exploration and reserve data?", answer: "Yes. SpaceNexus provides view-only mode, dynamic watermarking, download restrictions, and access expiration to protect exploration rights and reserve documentation." },
  { question: "What transactions use oil and gas data rooms?", answer: "Energy asset acquisitions, exploration rights deals, oil and gas field transactions, pipeline transactions, and resource development partnerships." },
];

export default function OilGasPage() {
  return (
    <>
      <Script id="oil-gas-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="oil-gas-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main className="pt-20 lg:pt-24">
        <Script id="og-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }) }} />
        <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#f8f9fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Link href="/industries" className="inline-flex items-center text-sm text-gray-600 hover:text-[#2563eb] mb-6 transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>All Industries</Link>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-lime-100 text-lime-700 text-sm font-medium mb-4">Oil & Gas</div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Secure Data Rooms for Oil & Gas</h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">Manage oil, gas, and energy-resource transactions, exploration rights, and infrastructure diligence with a platform built for energy transaction requirements.</p>
                <Link href="/demo" className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">Request a Demo<svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-lime-50 to-yellow-50 rounded-3xl" />
                <div className="relative bg-white rounded-2xl border border-gray-200 shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-lime-100 text-lime-600 flex items-center justify-center"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></div>
                    <div><h3 className="font-semibold text-gray-900">Oil & Gas Transactions</h3><p className="text-sm text-gray-600">Energy-ready document management</p></div>
                  </div>
                  <div className="space-y-3">{["Energy Asset Diligence","Exploration Rights Agreements","Infrastructure Records","Environmental & Safety","Reserves & Production"].map((item, i) => (<div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><svg className="w-5 h-5 text-lime-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg><span className="text-sm text-gray-700">{item}</span></div>))}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 lg:py-24 bg-[#f8f9fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12"><h2 className="text-3xl font-bold text-gray-900 mb-4">Purpose-Built for Oil & Gas</h2><p className="text-lg text-gray-600 max-w-2xl mx-auto">Features designed for the unique documentation and compliance requirements of oil, gas, and energy-resource transactions.</p></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{capabilities.map((capability, index) => (<div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"><div className="w-12 h-12 rounded-xl bg-lime-50 text-lime-600 flex items-center justify-center mb-4">{capability.icon}</div><h3 className="text-lg font-semibold text-gray-900 mb-2">{capability.title}</h3><p className="text-gray-600 text-sm leading-relaxed">{capability.description}</p></div>))}</div>
          </div>
        </section>
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-bold text-gray-900 mb-8">Why Organizations Choose Space Nexus for Oil & Gas</h2><div className="prose prose-lg max-w-none text-gray-600"><p className="mb-6">Energy transactions involve extensive documentation across exploration rights, drilling records, infrastructure systems, and environmental compliance records. SpaceNexus provides a secure environment to share oil and gas leases, reserve estimates, and infrastructure documentation while maintaining complete access control.</p><p className="mb-6">Every document access, download, and modification is logged with full audit trails, supporting environmental compliance and regulatory review for energy deals.</p><p className="mb-6">Structured Q&A workflows and engagement analytics help deal teams track which buyers are most active and which documents receive the most attention.</p></div></div>
        </section>
        <section className="py-16 lg:py-24 bg-[#f8f9fa]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Ready to Support Your Oil & Gas Transactions?</h2><p className="text-gray-600 mb-8">See how SpaceNexus can help with your next energy transaction.</p><Link href="/demo" className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">Request a Demo<svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link></div>
        </section>
        <section className="py-14 lg:py-20 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Related VDR Resources</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Oil & Gas — related resources</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/solutions/mergers-and-acquisitions-vdr" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Energy asset M&A.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">M&A virtual data room →</h3></Link>
              <Link href="/features/security-compliance" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Environmental records.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Security & compliance →</h3></Link>
              <Link href="/solutions/secure-document-sharing-for-legal" className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"><p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Exploration rights handling.</p><h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Secure document sharing →</h3></Link>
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

