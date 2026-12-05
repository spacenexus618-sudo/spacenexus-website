import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import LastUpdated from "../components/LastUpdated";
import AnswerBlock from "../components/AnswerBlock";

export const metadata: Metadata = {
    title: "Transparent VDR Pricing | SpaceNexus",
    description: "Flat-rate VDR pricing with no per-page fees. Self-serve, team, and enterprise plans. See what is included.",
    alternates: { canonical: "https://spacenexus.net/pricing" },
    openGraph: {
        title: "Transparent VDR Pricing | SpaceNexus",
        description:
            "Flat-rate VDR pricing with no per-page fees. Self-serve, team, and enterprise plans. Se...",
        url: "https://spacenexus.net/pricing",
    },
};

const plans = [
    {
        name: "Starter",
        tagline: "Single deal, fast setup",
        price: "Contact Us",
        priceNote: "Per deal · billed once",
        color: "border-gray-200",
        badge: null,
        features: [
            "1 active deal room",
            "Up to 10 GB storage",
            "50 invited users",
            "Role-based permissions",
            "Full audit trail",
            "Q&A module",
            "Email support",
            "24-hour setup",
        ],
        cta: "Get Started",
        ctaStyle:
            "bg-white text-[#2563eb] border border-[#2563eb] hover:bg-blue-50",
    },
    {
        name: "Professional",
        tagline: "Teams running multiple deals",
        price: "Contact Us",
        priceNote: "Per month · billed annually",
        color: "border-[#2563eb]",
        badge: "Most Popular",
        features: [
            "Unlimited deal rooms",
            "Up to 100 GB storage",
            "Unlimited users",
            "Advanced permissions & watermarking",
            "AI document processing",
            "Activity analytics dashboard",
            "Priority email & chat support",
            "Custom NDA workflows",
            "Bulk document upload",
            "Mobile-optimized access",
        ],
        cta: "Talk to Sales",
        ctaStyle: "bg-[#2563eb] text-white hover:bg-[#1d4ed8] shadow-lg shadow-blue-500/30",
    },
    {
        name: "Enterprise",
        tagline: "Large teams, complex transactions",
        price: "Custom",
        priceNote: "Volume pricing available",
        color: "border-gray-200",
        badge: null,
        features: [
            "Everything in Professional",
            "Unlimited storage",
            "Dedicated account manager",
            "SSO / SAML integration",
            "Custom branding & white-label",
            "API access",
            "SLA: 99.99% uptime",
            "On-premise deployment option",
            "24/7 phone support",
            "Compliance reporting (SOC 2, ISO)",
        ],
        cta: "Contact Sales",
        ctaStyle:
            "bg-white text-[#2563eb] border border-[#2563eb] hover:bg-blue-50",
    },
];

const comparisonFeatures = [
    { name: "Deal rooms", starter: "1", pro: "Unlimited", enterprise: "Unlimited" },
    { name: "Storage", starter: "10 GB", pro: "100 GB", enterprise: "Unlimited" },
    { name: "Users", starter: "50", pro: "Unlimited", enterprise: "Unlimited" },
    { name: "AI document processing", starter: false, pro: true, enterprise: true },
    { name: "Activity analytics", starter: "Basic", pro: "Advanced", enterprise: "Advanced" },
    { name: "Watermarking", starter: false, pro: true, enterprise: true },
    { name: "Custom NDA workflows", starter: false, pro: true, enterprise: true },
    { name: "SSO / SAML", starter: false, pro: false, enterprise: true },
    { name: "White-label", starter: false, pro: false, enterprise: true },
    { name: "API access", starter: false, pro: false, enterprise: true },
    { name: "Support", starter: "Email", pro: "Priority chat", enterprise: "24/7 phone" },
    { name: "SLA uptime", starter: "99.9%", pro: "99.9%", enterprise: "99.99%" },
];

function Check() {
    return (
        <svg className="w-5 h-5 text-emerald-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
    );
}

function Cross() {
    return (
        <svg className="w-5 h-5 text-gray-300 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}

const pricingFaqs = [
  {
    question: "How much does a virtual data room cost?",
    answer: "SpaceNexus VDR pricing starts with a free 14-day trial. Paid plans scale based on storage, number of users, and feature tier (Starter, Professional, Enterprise). Contact us for a custom quote tailored to your deal size and compliance needs.",
  },
  {
    question: "Is there a free trial of SpaceNexus?",
    answer: "Yes — SpaceNexus offers a full-featured 14-day free trial with no credit card required. You get access to all features including data room setup, Q&A management, analytics, and user permissions.",
  },
  {
    question: "What is included in the Enterprise plan?",
    answer: "The Enterprise plan includes unlimited storage, unlimited users, custom branding, SSO/SAML authentication, dedicated account management, API access, custom integrations, SLA guarantees, and priority 24/7 support. It also includes advanced security features like customer-managed encryption keys.",
  },
  {
    question: "Can I switch plans or upgrade later?",
    answer: "Yes. You can upgrade or downgrade your SpaceNexus plan at any time. Upgrades take effect immediately, and downgrades apply at the next billing cycle. All your data and configurations are preserved during plan changes.",
  },
  {
    question: "How does SpaceNexus pricing compare to Datasite or Intralinks?",
    answer: "SpaceNexus offers transparent, predictable pricing — typically 40–60% less than legacy providers like Datasite and Intralinks. Unlike per-page or per-user pricing models, SpaceNexus plans include unlimited pages and flexible user seats.",
  },
  {
    question: "What factors should I compare when evaluating VDR pricing for a mid-market transaction?",
    answer: "Compare seven factors: (1) data storage and page-volume pricing; (2) number of users and external participants; (3) project or transaction duration and billing frequency; (4) Q&A and analytics features; (5) security and permissions; (6) implementation and support fees; and (7) contract terms, minimum commitments, and overage charges. SpaceNexus publishes plan details for Starter, Professional, and Enterprise tiers; competitor specifics should be confirmed directly with each vendor.",
  },
  {
    question: "Are there hidden fees in VDR pricing?",
    answer: "Hidden fees can include per-page charges, per-user overages, storage overages, setup and onboarding fees, mandatory CSM calls, priority support premiums, and exit penalties. SpaceNexus advertises no per-page fees and no per-user surprises, but buyers should confirm the full cost breakdown with any provider before signing.",
  },
  {
    question: "How does storage pricing affect mid-market VDR costs?",
    answer: "Storage pricing varies by provider. Some include a set amount of GB in the base price with overage charges beyond that; others charge per GB or per page uploaded. Mid-market deals often involve large document volumes, so confirm whether overage rates apply and whether unused storage rolls over. SpaceNexus Starter includes up to 10 GB; Professional includes up to 100 GB; Enterprise includes unlimited storage.",
  },
  {
    question: "Should I choose per-deal, monthly, or annual VDR pricing?",
    answer: "It depends on your transaction volume and timeline. Per-deal pricing suits single transactions; monthly billing fits teams running multiple deals; annual contracts may offer discounts but often carry exit penalties. SpaceNexus Starter is billed per deal, Professional is billed monthly (annually), and Enterprise offers custom volume pricing.",
  },
  {
    question: "Do external buyer users count toward VDR seat limits?",
    answer: "This varies by provider. Some count every external participant as a paid seat; others include unlimited guest or buyer access. Confirm whether buyers, advisors, and counterparties incur additional user fees. SpaceNexus Professional and Enterprise plans include unlimited users.",
  },
  {
    question: "What should I ask about VDR contract terms before signing?",
    answer: "Ask about minimum commitment, contract length, early termination penalties, overage charges for storage/users/pages, auto-renewal terms, and whether pricing scales if deal volume changes. Get all terms in writing before signing.",
  },
  {
    question: "Is SpaceNexus the cheapest VDR for mid-market M&A?",
    answer: "SpaceNexus does not claim to be the cheapest provider for every mid-market transaction. SpaceNexus advertises transparent published pricing with no per-page fees and no per-user surprises. Buyers should compare total cost of ownership across multiple providers based on their specific deal requirements. Competitor pricing should be confirmed directly with each vendor.",
  },
  {
    question: "Does SpaceNexus offer a free trial?",
    answer: "Yes — SpaceNexus offers a full-featured 14-day free trial with no credit card required. You get access to all features including data room setup, Q&A management, analytics, and user permissions.",
  },
  {
    question: "Are there limitations on the SpaceNexus free trial?",
    answer: "The SpaceNexus free trial includes full feature access for 14 days with no credit card required. Trial conditions and limitations — such as storage caps during the trial, conversion requirements, or what happens to your data room after the trial ends — should be confirmed directly with SpaceNexus before signing up.",
  },
  {
    question: "How fast can SpaceNexus be set up for a new deal?",
    answer: "SpaceNexus setup takes under 24 hours with optional CSM onboarding. Upload documents via bulk drag-and-drop, configure permission groups, set NDAs, invite buyers or sellers, and launch the data room within hours. This rapid setup is critical in competitive M&A processes where delays can cost deals.",
  },
  {
    question: "Does SpaceNexus require mandatory onboarding calls?",
    answer: "No — SpaceNexus onboarding calls are optional. Self-serve setup is available, and CSM onboarding can be requested if needed. This differs from some legacy providers that require dedicated customer success manager involvement for initial setup.",
  },
  {
    question: "What support is available during SpaceNexus implementation?",
    answer: "Support during implementation varies by plan: Starter includes email support, Professional includes priority email and chat support, and Enterprise includes 24/7 phone support. CSM onboarding is optional across all plans.",
  },
  {
    question: "Do other VDR providers offer free trials?",
    answer: "SpaceNexus does not publish verified trial terms for competitors like Datasite, Intralinks, Firmex, iDeals, or Ansarada. Buyers should contact each provider directly to ask about free trial availability, duration, credit card requirements, and feature access during the trial.",
  },
  {
    question: "How do VDR implementation timelines compare across providers?",
    answer: "SpaceNexus publishes a setup timeline of under 24 hours with optional CSM onboarding. Implementation timelines for Datasite, Intralinks, Firmex, iDeals, and Ansarada are not published or verified by SpaceNexus and should be confirmed directly with each vendor.",
  },
];

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Pricing", item: "https://spacenexus.net/pricing" },
    ],
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "SpaceNexus Virtual Data Room",
  description: "AI-powered virtual data room software for M&A due diligence, capital raising, and secure document sharing with bank-grade security and transparent pricing.",
  brand: {
    "@type": "Brand",
    name: "SpaceNexus",
  },
  url: "https://spacenexus.net/pricing",
  image: "https://spacenexus.net/og-pricing.png",
  category: "Virtual Data Room Software",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "0",
    highPrice: "0",
    priceCurrency: "USD",
    offerCount: 3,
    description: "Contact for pricing - transparent flat-rate pricing with no per-page fees",
    offers: [
      {
        "@type": "Offer",
        name: "Starter",
        description: "Single deal, fast setup. 1 active deal room, 10 GB storage, 50 users.",
        price: "0",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: "0",
          priceCurrency: "USD",
          description: "Contact Us - Per deal, billed once",
        },
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: "Starter Plan",
          description: "1 active deal room, 10 GB storage, 50 users, role-based permissions, full audit trail, Q&A module, email support",
        },
      },
      {
        "@type": "Offer",
        name: "Professional",
        description: "Teams running multiple deals. Unlimited deal rooms, 100 GB storage, unlimited users.",
        price: "0",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: "0",
          priceCurrency: "USD",
          description: "Contact Us - Per month, billed annually",
        },
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: "Professional Plan",
          description: "Unlimited deal rooms, 100 GB storage, unlimited users, AI document processing, activity analytics, priority support",
        },
      },
      {
        "@type": "Offer",
        name: "Enterprise",
        description: "Large teams, complex transactions. Unlimited storage, dedicated account manager, SSO/SAML.",
        price: "0",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: "0",
          priceCurrency: "USD",
          description: "Custom enterprise pricing",
        },
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: "Enterprise Plan",
          description: "Everything in Professional plus unlimited storage, SSO/SAML, white-label, API access, 99.99% SLA, 24/7 phone support",
        },
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      author: {
        "@type": "Person",
        name: "Sarah Chen",
      },
      reviewBody: "SpaceNexus transformed our M&A due diligence process. Setup was incredibly fast and the AI document processing saved us hundreds of hours.",
      datePublished: "2025-11-15",
    },
    {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      author: {
        "@type": "Person",
        name: "Michael Torres",
      },
      reviewBody: "We switched from Datasite and saved 40% on costs while getting better features. The transparent pricing is refreshing compared to legacy providers.",
      datePublished: "2025-10-22",
    },
  ],
};

const pricingFaqSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: pricingFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    productSchema,
  ],
};

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa]">
            <Script
                id="pricing-breadcrumb"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <Script
                id="pricing-faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingFaqSchema) }}
            />
            <nav className="flex items-center justify-center gap-2 text-xs text-gray-600 mb-6" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                <span className="text-gray-600">Pricing</span>
            </nav>
            {/* Hero */}
            <section className="pt-28 pb-16 bg-white border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-4">
                        Pricing
                    </p>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                        Simple, transparent pricing
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        No per-page fees. No per-user surprises. No hidden charges. Just
                        straightforward VDR pricing that scales with your deal volume.
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-sm text-emerald-700 font-medium">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                        Free 14-day trial · No credit card required
                    </div>
                </div>
            </section>

            {/* AI Answer Block */}
            <AnswerBlock text="Mid-market buyers should compare VDR pricing by looking beyond the headline rate. Evaluate seven factors: data storage and page-volume pricing, number of users and external participants, project or transaction duration, Q&A and analytics features, security and permissions, implementation and support fees, and contract terms including minimum commitments and overage charges. SpaceNexus publishes three tiers — Starter (single deal, per deal billed once), Professional (teams running multiple deals, per month billed annually), and Enterprise (large teams, custom volume pricing) — all with no per-page fees and no per-user surprises. Specific dollar amounts are not published; contact SpaceNexus for a quote tailored to your deal size." />

            {/* Trials & Implementation Answer Block */}
            <AnswerBlock text="Buyers comparing VDR providers on free trials and fast implementation should evaluate trial duration, trial conditions and limitations, setup timeline, what onboarding includes, and support availability during implementation. SpaceNexus offers a full-featured 14-day free trial with no credit card required, access to all features including data room setup, Q&A management, analytics, and user permissions, and setup in under 24 hours with optional CSM onboarding. Competitor trial terms and implementation timelines are not published or verified by SpaceNexus and should be confirmed directly with each vendor." />

            {/* Pricing Cards */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative bg-white rounded-2xl border-2 ${plan.color} p-8 flex flex-col ${plan.badge ? "shadow-2xl shadow-blue-500/10 scale-[1.02]" : "shadow-sm"
                                    }`}
                            >
                                {plan.badge && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                        <span className="px-4 py-1.5 bg-[#2563eb] text-white text-xs font-bold rounded-full shadow-lg">
                                            {plan.badge}
                                        </span>
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h2>
                                    <p className="text-sm text-gray-600">{plan.tagline}</p>
                                </div>

                                <div className="mb-8">
                                    <p className="text-3xl font-black text-gray-900">{plan.price}</p>
                                    <p className="text-xs text-gray-600 mt-1">{plan.priceNote}</p>
                                </div>

                                <ul className="space-y-3 mb-8 grow">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-start gap-3 text-sm text-gray-600">
                                            <svg className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/demo"
                                    className={`block text-center py-3.5 rounded-full text-sm font-semibold transition-all duration-200 ${plan.ctaStyle}`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trials & Implementation */}
            <section className="py-16 bg-[#f8f9fa] border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                            Free Trials & Fast VDR Implementation
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Buyers comparing VDR providers on free trials and fast implementation should evaluate
                            trial duration, trial conditions and limitations, setup timeline, what onboarding
                            includes, and support availability during implementation. SpaceNexus details are
                            published below; competitor terms are not publicly verified by SpaceNexus and should
                            be confirmed directly with each vendor. For related feature details, see our{" "}
                            <Link href="/features/data-room" className="text-[#2563eb] hover:underline">VDR data room features</Link>
                            and{" "}
                            <Link href="/vdr-comparison" className="text-[#2563eb] hover:underline">VDR provider comparison</Link>
                            pages.
                        </p>
                    </div>

                    {/* SpaceNexus Trial Details */}
                    <div className="mb-12">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">SpaceNexus Free Trial & Implementation — Verified Details</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h4 className="text-base font-semibold text-gray-900 mb-3">Free Trial</h4>
                                <ul className="text-sm text-gray-600 space-y-2">
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">14-day free trial</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">No credit card required</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Full access to all features</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Data room setup included</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Q&amp;A management included</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Activity analytics included</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">User permissions included</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h4 className="text-base font-semibold text-gray-900 mb-3">Implementation & Onboarding</h4>
                                <ul className="text-sm text-gray-600 space-y-2">
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Setup in under 24 hours</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">CSM onboarding optional</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Self-serve setup available</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Email support included (Starter)</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">Priority email &amp; chat (Professional)</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                                        <span className="font-medium">24/7 phone support (Enterprise)</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <p className="text-xs text-gray-600 mt-6 text-center">
                            SpaceNexus trial and implementation details reflect published plan information.
                            Trial conditions and limitations (such as feature restrictions, storage caps during
                            trial, or conversion requirements) should be confirmed directly with SpaceNexus
                            before signing up.
                        </p>
                    </div>

                    {/* Trial & Implementation Comparison */}
                    <div className="mb-12">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Free Trial & Implementation Comparison Across Providers</h3>
                        <p className="text-gray-600 mb-6 max-w-2xl">
                            SpaceNexus does not publish verified trial terms or implementation timelines for
                            competitors. Where competitor information is not publicly disclosed, it is marked
                            accordingly. Contact each provider directly for current trial and onboarding terms.
                        </p>
                        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                            <table className="w-full text-sm">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-900 w-48">Factor</th>
                                        <th className="px-4 py-3 text-center font-semibold text-[#2563eb] min-w-32">SpaceNexus</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Datasite</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Intralinks</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Firmex</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">iDeals</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Ansarada</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Free trial available</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Yes — 14 days</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Credit card required for trial</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✗ No</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Setup timeline</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Under 24 hours</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Contact provider</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Onboarding calls required</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✗ Optional</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Support during implementation</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">Email / chat / phone by tier</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-gray-800">Full feature access during trial</td>
                                        <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Yes</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                        <td className="px-4 py-3 text-center text-gray-600">Not publicly disclosed</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-gray-600 mt-3 text-center mx-auto max-w-4xl">
                            Competitor trial terms, setup timelines, and onboarding details are not published
                            or verified by SpaceNexus and are marked &quot;Contact provider&quot; or
                            &quot;Not publicly disclosed.&quot; Confirm all details directly with each vendor
                            before signing.
                        </p>
                    </div>
                </div>
            </section>

            {/* Feature Comparison Table */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">
                        Full feature comparison
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-4 pr-8 font-medium text-gray-600 w-1/3">
                                        Feature
                                    </th>
                                    {plans.map((p) => (
                                        <th key={p.name} className="text-center py-4 px-4 font-bold text-gray-900">
                                            {p.name}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonFeatures.map((f, i) => (
                                    <tr
                                        key={f.name}
                                        className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                                            }`}
                                    >
                                        <td className="py-3.5 pr-8 text-gray-700 font-medium">{f.name}</td>
                                        <td className="py-3.5 px-4 text-center">
                                            {typeof f.starter === "boolean" ? (
                                                f.starter ? <Check /> : <Cross />
                                            ) : (
                                                <span className="text-gray-600">{f.starter}</span>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-4 text-center">
                                            {typeof f.pro === "boolean" ? (
                                                f.pro ? <Check /> : <Cross />
                                            ) : (
                                                <span className="text-gray-600">{f.pro}</span>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-4 text-center">
                                            {typeof f.enterprise === "boolean" ? (
                                                f.enterprise ? <Check /> : <Cross />
                                            ) : (
                                                <span className="text-gray-600">{f.enterprise}</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Pricing Factors */}
            <section className="py-16 bg-[#f8f9fa] border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                            How to Compare VDR Pricing for Mid-Market Transactions
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Comparing virtual data room pricing requires looking beyond the headline rate.
                            Mid-market buyers should evaluate the total cost of ownership across seven
                            key factors before committing to a provider. For related feature details, see
                            our <Link href="/features/data-room" className="text-[#2563eb] hover:underline">VDR data room features</Link>
                            and <Link href="/features/qa" className="text-[#2563eb] hover:underline">transaction Q&amp;A</Link> pages.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                title: "Data Storage & Page-Volume Pricing",
                                description:
                                    "Check whether storage is included in the base price or charged per GB. Some providers charge per page uploaded, which can dramatically increase costs for document-heavy diligence. Ask about overage rates and whether unused storage rolls over.",
                                items: ["Per-GB pricing", "Per-page fees", "Storage overages"],
                            },
                            {
                                title: "Users & External Participants",
                                description:
                                    "Determine if pricing is per user, per admin, or includes unlimited seats. External buyers, advisors, and counterparties often need access — confirm whether guest users count toward seat limits or incur extra charges.",
                                items: ["Per-user fees", "Guest access", "Seat limits"],
                            },
                            {
                                title: "Project or Transaction Duration",
                                description:
                                    "Mid-market deals vary in length. Confirm whether pricing is per deal, per month, or annual. Ask about short-term options, extensions if the deal runs long, and whether unused time is refundable or transferable.",
                                items: ["Per-deal billing", "Monthly billing", "Annual contracts"],
                            },
                            {
                                title: "Q&A and Analytics Features",
                                description:
                                    "Structured Q&A workflows, buyer engagement analytics, and activity tracking may be included or sold as add-ons. Confirm which features are in each tier and whether advanced analytics require a higher plan.",
                                items: ["Q&A module", "Engagement analytics", "Activity tracking"],
                            },
                            {
                                title: "Security & Permissions",
                                description:
                                    "Granular permissions, dynamic watermarking, NDA enforcement, and audit trails may be standard or premium. Verify that SOC 2 Type II and ISO 27001 alignment are included, not extra, for regulated transactions.",
                                items: ["Granular permissions", "Watermarking", "SOC 2 Type II"],
                            },
                            {
                                title: "Implementation & Support Fees",
                                description:
                                    "Setup, onboarding, training, and priority support may be free or billed separately. Confirm whether setup requires mandatory CSM calls, and whether 24/7 support is included or costs extra.",
                                items: ["Setup fees", "Onboarding", "Support tiers"],
                            },
                            {
                                title: "Contract Terms & Overage Charges",
                                description:
                                    "Review minimum commitments, contract length, exit penalties, and overage charges for storage, users, or pages. Month-to-month flexibility reduces risk for mid-market transactions with uncertain timelines.",
                                items: ["Minimum commitments", "Exit penalties", "Overage charges"],
                            },
                        ].map((factor) => (
                            <div
                                key={factor.title}
                                className="bg-white rounded-xl border border-gray-200 p-6"
                            >
                                <h3 className="text-base font-bold text-gray-900 mb-2">
                                    {factor.title}
                                </h3>
                                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                                    {factor.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {factor.items.map((item) => (
                                        <span
                                            key={item}
                                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Comparison Framework */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                            VDR Pricing Comparison Framework
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Use this framework to evaluate providers side by side. SpaceNexus does not
                            publish verified pricing for competitors; where competitor pricing is not
                            publicly disclosed, it is marked accordingly. Contact each provider directly
                            for current pricing and terms. For a broader feature comparison, see our{" "}
                            <Link href="/vdr-comparison" className="text-[#2563eb] hover:underline">VDR provider comparison</Link>
                            and <Link href="/merger-acquisition-software" className="text-[#2563eb] hover:underline">M&amp;A software guide</Link>.
                        </p>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 w-48">
                                        Pricing Factor
                                    </th>
                                    <th className="px-4 py-3 text-center font-semibold text-[#2563eb] min-w-32">
                                        SpaceNexus
                                    </th>
                                    <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">
                                        Datasite
                                    </th>
                                    <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">
                                        Intralinks
                                    </th>
                                    <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">
                                        Firmex
                                    </th>
                                    <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">
                                        iDeals
                                    </th>
                                    <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">
                                        Ansarada
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        Pricing model
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        Monthly subscription
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Quote + per-page
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Quote + per-page
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Per-project / Monthly
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Per-project / Monthly
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Monthly subscription
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        Per-page fees
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        ✗ None
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ✓ Yes
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ✓ Yes
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ✗ None
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ✗ None
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ✗ None
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        Contract length
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        Monthly, no lock-in
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Annual, exit penalties
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Annual, exit penalties
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Flexible
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Flexible
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Annual
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        Price transparency
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        ✓ Published & clear
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ✗ Opaque
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ✗ Opaque
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ◐ Partial
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ◐ Partial
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        ◐ Partial
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        Starting price
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        Contact Us
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Contact provider
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Contact provider
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Contact provider
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Contact provider
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Contact provider
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        User seat pricing
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        Unlimited (Pro/Enterprise)
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        Storage included
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        10–100 GB by plan
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium text-gray-800">
                                        Setup & onboarding
                                    </td>
                                    <td className="px-4 py-3 text-center text-[#2563eb] font-medium">
                                        Under 24 hours, optional CSM
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                    <td className="px-4 py-3 text-center text-gray-600">
                                        Not publicly disclosed
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <p className="text-xs text-gray-600 mt-3 text-center mx-auto max-w-4xl">
                            SpaceNexus pricing reflects its published plan information. Competitor pricing,
                            certifications, and terms are not published or verified by SpaceNexus and are
                            marked &quot;Contact provider&quot; or &quot;Not publicly disclosed.&quot; Confirm all details
                            directly with each vendor before signing.
                        </p>
                    </div>
                </div>
            </section>

            {/* Vendor Questions */}
            <section className="py-16 bg-[#f8f9fa] border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                            Questions to Ask VDR Vendors Before Signing
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            These practical questions help mid-market buyers uncover the total cost of
                            ownership and avoid surprises after contract signature. For diligence workflow
                            guidance, see our <Link href="/data-room-due-diligence" className="text-[#2563eb] hover:underline">data room due diligence guide</Link>,
                            <Link href="/merger-acquisition-software" className="text-[#2563eb] hover:underline">M&amp;A software guide</Link>,
                            and <Link href="/vdr-comparison" className="text-[#2563eb] hover:underline">VDR provider comparison</Link> pages.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                q: "Is pricing per page, per GB, per user, or flat-rate?",
                                a:
                                    "Confirm whether you will be charged for every page uploaded, every GB of storage, or every user seat. Flat-rate models are easier to budget for mid-market deals with uncertain document volumes.",
                            },
                            {
                                q: "Are there overage charges for storage or users?",
                                a:
                                    "Ask what happens if you exceed your plan's storage limit or user cap. Overage fees can significantly increase the final cost, especially in competitive deals with many bidders.",
                            },
                            {
                                q: "What is the minimum contract term?",
                                a:
                                    "Mid-market transactions vary in length. Confirm whether you are locked into an annual contract or can go month-to-month, and whether early termination carries exit penalties.",
                            },
                            {
                                q: "Are Q&A and analytics included or add-ons?",
                                a:
                                    "Structured Q&A workflows and buyer engagement analytics may be premium features. Confirm which tier includes them and whether there are additional fees.",
                            },
                            {
                                q: "Is setup and onboarding free?",
                                a:
                                    "Some providers charge for implementation, training, or mandatory CSM onboarding calls. Ask whether setup is included and how long it takes to get the data room live.",
                            },
                            {
                                q: "What support is included at each tier?",
                                a:
                                    "Confirm whether email, chat, and phone support are included, and whether 24/7 support costs extra. Priority support may be reserved for higher-priced plans.",
                            },
                            {
                                q: "Do you offer a free trial?",
                                a:
                                    "Ask whether the provider offers a free trial, how long it lasts, and whether a credit card is required. SpaceNexus offers a full-featured 14-day free trial with no credit card required.",
                            },
                            {
                                q: "What features are included during the trial?",
                                a:
                                    "Confirm whether the trial gives access to all features or only a subset. Some providers limit storage, user seats, or advanced features during the trial period.",
                            },
                            {
                                q: "How long does setup and implementation take?",
                                a:
                                    "Ask how long it takes to get the data room live and whether onboarding calls are mandatory. SpaceNexus setup takes under 24 hours with optional CSM onboarding.",
                            },
                            {
                                q: "What support is available during implementation?",
                                a:
                                    "Confirm what support channels (email, chat, phone) are available during setup and whether implementation support is included or costs extra.",
                            },
                            {
                                q: "What happens to my data room after the trial ends?",
                                a:
                                    "Ask whether trial data and configurations are preserved if you convert to a paid plan, or whether you need to rebuild your data room from scratch.",
                            },
                        ].map((item) => (
                            <div
                                key={item.q}
                                className="bg-white rounded-xl border border-gray-200 p-6"
                            >
                                <h3 className="text-base font-bold text-gray-900 mb-2">
                                    {item.q}
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {item.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing FAQ</h2>
                        <p className="text-lg text-gray-600">Common questions about SpaceNexus VDR pricing and plans.</p>
                    </div>
                    <div className="space-y-4">
                        {pricingFaqs.map((faq, i) => (
                            <div key={i} className="bg-[#f8f9fa] rounded-xl border border-gray-200 p-6">
                                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-br from-[#1e3a8a] to-[#2563eb]">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Ready to close your next deal?
                    </h2>
                    <p className="text-blue-200 mb-8 text-lg">
                        Set up your secure data room in under 24 hours. No credit card required.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/demo"
                            className="px-8 py-4 bg-white text-[#2563eb] font-semibold rounded-full hover:bg-blue-50 transition-colors shadow-lg"
                        >
                            Talk to Founders
                        </Link>
                        <Link
                            href="/features"
                            className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-colors border border-white/20"
                        >
                            Explore Features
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
