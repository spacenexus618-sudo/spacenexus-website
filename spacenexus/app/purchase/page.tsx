import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Purchase SpaceNexus | Choose a VDR Plan",
  description:
    "Compare SpaceNexus Starter, Professional, and Enterprise options, then request a quote or start a free 14-day trial.",
  alternates: { canonical: "https://spacenexus.net/purchase" },
  openGraph: {
    title: "Purchase SpaceNexus | Choose a VDR Plan",
    description:
      "Choose the SpaceNexus plan for your deal workflow and request pricing from the team.",
    url: "https://spacenexus.net/purchase",
    type: "website",
  },
};

const plans = [
  {
    name: "Starter",
    fit: "One transaction",
    price: "Per deal · billed once",
    description: "A focused room for a single deal or fundraising process.",
    features: ["1 active deal room", "Up to 10 GB storage", "Up to 50 invited users", "Q&A and audit trail"],
    cta: "Get a Starter quote",
    style: "border-gray-200",
  },
  {
    name: "Professional",
    fit: "Teams with multiple deals",
    price: "Monthly · billed annually",
    description: "More room for teams running multiple transactions in parallel.",
    features: ["Unlimited deal rooms", "Up to 100 GB storage", "Unlimited users", "AI processing and analytics"],
    cta: "Get a Professional quote",
    style: "border-[#2563eb] ring-1 ring-[#2563eb]/20",
  },
  {
    name: "Enterprise",
    fit: "Complex requirements",
    price: "Custom volume pricing",
    description: "Tailored options for larger organizations and complex requirements.",
    features: ["Everything in Professional", "Unlimited storage", "SSO and API access", "Dedicated account support"],
    cta: "Talk to Enterprise sales",
    style: "border-gray-200",
  },
];

export default function PurchasePage() {
  return (
    <main className="pt-20 lg:pt-24">
      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#111820] py-16 text-white lg:min-h-[500px] lg:py-20">
        <div className="absolute inset-0 opacity-30" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_52%_55%,rgba(15,111,160,0.34),transparent_54%)]" />
          <div className="absolute left-1/2 top-1/2 h-[34rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-cyan-700/25 shadow-[0_0_100px_rgba(6,112,160,0.12)]" />
          <div className="absolute left-1/2 top-1/2 h-[27rem] w-[45rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-blue-700/20" />
          <div className="absolute left-1/2 top-1/2 h-[18rem] w-[35rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-cyan-700/20" />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <nav className="absolute left-4 top-0 text-left text-sm text-gray-300 sm:left-6 lg:left-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Purchase</span>
          </nav>
          <div className="mx-auto max-w-3xl pt-8">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-cyan-300">SpaceNexus purchase</p>
            <h1 className="mb-5 text-4xl font-bold sm:text-5xl">Secure deal rooms, wherever your team works</h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-300">
              SpaceNexus works with deal teams across regions. Choose a plan below and contact our team for a quote.
            </p>
            <div className="mt-8 inline-flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-7 py-4 sm:flex-row sm:gap-3">
              <span className="text-sm text-gray-300">Buying for a team?</span>
              <span className="text-sm font-semibold text-white">Get plan guidance from SpaceNexus</span>
              <a href="#quick-quote" className="text-sm font-semibold text-cyan-300 hover:text-white">Choose a plan ↓</a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#edf3f9] py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.5fr] lg:gap-12 lg:px-8">
          <aside className="pt-4 lg:pt-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#2563eb]">Direct purchase</p>
            <h2 className="mb-5 text-3xl font-semibold text-gray-900">Where to buy?</h2>
            <h3 className="mb-3 text-lg font-semibold text-gray-900">SpaceNexus sales team</h3>
            <p className="mb-6 leading-relaxed text-gray-600">
              Purchase directly from SpaceNexus. Tell us about your deal volume and requirements, and our team can help you select a plan and provide a quote.
            </p>
            <a href="mailto:contact@spacenexus.net" className="mb-2 block text-sm font-medium text-[#2563eb] hover:underline">contact@spacenexus.net</a>
            <Link href="/demo" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
              Contact sales <span aria-hidden="true">→</span>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-gray-500">
              Still evaluating? Try SpaceNexus free for 14 days, with no credit card required.
            </p>
          </aside>

          <div id="quick-quote" className="relative z-10 -mt-4 rounded-2xl bg-white p-6 shadow-xl shadow-slate-900/15 sm:p-8 lg:-mt-24 lg:p-10">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#2563eb]">Plan selection</p>
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Get a quick quote</h2>
              </div>
              <p className="text-sm text-gray-500">Select the plan that best fits your team.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {plans.map((plan, index) => (
                <article key={plan.name} className={`flex flex-col rounded-xl border bg-gray-50 p-5 ${plan.style}`}>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#2563eb] shadow-sm" aria-hidden="true">
                    {index === 0 ? (
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0H5z" /></svg>
                    ) : index === 1 ? (
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 7h18M5 7V5a2 2 0 012-2h10a2 2 0 012 2v2M5 7v12a2 2 0 002 2h10a2 2 0 002-2V7M9 11h6m-6 4h6" /></svg>
                    ) : (
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 21h18M5 21V7l8-4v18m0-13h6v13M8 10h2m-2 4h2m-2 4h2m7-5h1m-1 4h1" /></svg>
                    )}
                  </div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">{plan.fit}</p>
                  <h3 className="mb-1 text-lg font-bold text-gray-900">{plan.name}</h3>
                  <p className="mb-3 text-xs font-medium text-gray-500">{plan.price}</p>
                  <p className="mb-4 min-h-[3.75rem] text-sm leading-relaxed text-gray-600">{plan.description}</p>
                  <ul className="mb-6 grow space-y-2 text-xs leading-relaxed text-gray-600">
                    {plan.features.map((feature) => <li key={feature} className="flex gap-2"><span className="text-emerald-600" aria-hidden="true">✓</span><span>{feature}</span></li>)}
                  </ul>
                  <Link href="/demo" className="mt-auto inline-flex min-h-11 items-center justify-center rounded-lg bg-[#2563eb] px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700">
                    {plan.cta}
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
              <p className="text-sm text-gray-600">Need to compare every feature and plan limit?</p>
              <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563eb] hover:text-blue-800">
                Compare SpaceNexus plans <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
