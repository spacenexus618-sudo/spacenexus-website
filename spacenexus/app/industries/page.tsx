import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../components/LastUpdated";
import AnswerBlock from "../components/AnswerBlock";

export const metadata: Metadata = {
  title: "Industries — VDR Solutions by Sector",
  description: "Explore virtual data room workflows and evaluation considerations across supply chains, manufacturing, transportation, warehousing, rail logistics, mining, oil & gas, ports, road traffic, passenger terminals, business processes, asset management, marketing, social processes, defense, and transaction-oriented sectors.",
  keywords: [
    "VDR industry solutions",
    "virtual data room by industry",
    "data room sector solutions",
    "industry-specific VDR",
    "supply chain data room",
    "manufacturing data room",
    "transportation data room",
    "warehouse operations data room",
    "rail logistics data room",
    "mining and metals data room",
    "oil and gas data room",
    "ports and terminals data room",
    "road traffic data room",
    "passenger terminals data room",
    "business processes data room",
    "asset management data room",
    "marketing data room",
    "social processes data room",
    "defense data room",
  ],
  alternates: {
    canonical: "https://spacenexus.net/industries",
  },
  openGraph: {
    title: "Industries — VDR Solutions by Sector | SpaceNexus",
    description:
      "Explore virtual data room workflows and evaluation considerations across supply chains, manufacturing, transportation, warehousing, rail logistics, mining, oil & gas, ports, road traffic, passenger terminals, business processes, asset management, marketing, social processes, defense, and transaction-oriented sectors.",
    url: "https://spacenexus.net/industries",
    type: "website",
  },
};

const industries = [
  {
    name: "Private Equity",
    href: "/industries/private-equity",
    description:
      "Explore document and review needs across buy-side diligence, portfolio activity, exits, and LP communications.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    color: "purple",
  },
  {
    name: "Investment Banking",
    href: "/industries/investment-banking",
    description:
      "Review document-access and diligence considerations across M&A, capital markets, and restructuring.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
    color: "blue",
  },
  {
    name: "Law Firms",
    href: "/industries/law-firms",
    description:
      "Explore document-sharing considerations for transaction diligence, client matters, and external counsel.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
        />
      </svg>
    ),
    color: "amber",
  },
  {
    name: "Real Estate",
    href: "/industries/real-estate",
    description:
      "Review common document workflows for property acquisitions, dispositions, and portfolio transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
    color: "emerald",
  },
  {
    name: "Life Sciences",
    href: "/industries/life-sciences",
    description:
      "Explore document-review needs in licensing, partnerships, and other confidential life-sciences transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      </svg>
    ),
    color: "rose",
  },
  {
    name: "Technology",
    href: "/industries/technology",
    description:
      "Review diligence topics for technology transactions, including product, financial, and intellectual-property materials.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    color: "cyan",
  },
  {
    name: "Energy & Infrastructure",
    href: "/industries/energy-infrastructure",
    description:
      "Explore information-sharing considerations for energy, infrastructure, and asset transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    color: "orange",
  },
  {
    name: "Corporate Development",
    href: "/industries/corporate-development",
    description:
      "Review document-coordination needs for acquisitions, divestitures, and strategic transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    color: "indigo",
  },
  {
    name: "Supply Chains",
    href: "/industries/supply-chains",
    description:
      "Review document-sharing and diligence considerations across logistics, procurement, and end-to-end supply chain transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 12.75c0 1.268.48 2.438 1.242 3.293.79.89 1.858 1.395 3.007 1.395h.014c1.134 0 2.202-.504 2.993-1.395C10.678 15.188 11.16 14.017 11.25 12.75c0-1.268-.482-2.438-1.243-3.293-.79-.89-1.858-1.395-3.007-1.395h-.014c-1.134 0-2.202.504-2.993 1.395C2.482 10.312 2 11.483 2 12.75zM16.5 6.75c0-1.268.482-2.438 1.243-3.293.79-.89 1.858-1.395 3.007-1.395h.014c1.134 0 2.202.504 2.993 1.395.79.89 1.243 2.025 1.243 3.293s-.482 2.438-1.243 3.293c-.79.89-1.858 1.395-3.007 1.395h-.014c-1.134 0-2.202-.504-2.993-1.395-.761-.855-1.243-2.025-1.243-3.293zM21 12.75c0 1.268-.48 2.438-1.242 3.293-.79.89-1.858 1.395-3.007 1.395h-.014c-1.134 0-2.202-.504-2.993-1.395C13.322 15.188 12.84 14.017 12.75 12.75c0-1.268.482-2.438 1.243-3.293.79-.89 1.858-1.395 3.007-1.395h.014c1.134 0 2.202.504 2.993 1.395C20.518 10.312 21 11.483 21 12.75z"
        />
      </svg>
    ),
    color: "slate",
  },
  {
    name: "Manufacturing",
    href: "/industries/manufacturing",
    description:
      "Explore document workflows for manufacturing plant acquisitions, supplier agreements, and industrial equipment transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    color: "gray",
  },
  {
    name: "Transportation",
    href: "/industries/transportation",
    description:
      "Review document access and review needs across freight, fleet, and transportation company transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16.5V13.75c0-.621.778-1.125 1.75-1.125h.213c2.227 0 3.227 1.014 3.227 1.125v2.75c0 .621-.778 1.125-1.75 1.125h-.213c-.972 0-1.75-.504-1.75-1.125zM12 7.25c.227 0 .42.091.557.23l.222.222a1 1 0 011.444 0l2.556 2.556c.39.39.39 1.024 0 1.414a1 1 0 01-1.414 0l-.222-.222a1 1 0 00-1.444 0L10 9.922a1 1 0 00-.444-.23c-.227 0-.42-.091-.557-.23l-2.5-2.5c-.39-.39-.39-1.024 0-1.414A1 1 0 017.5 4.75c.227 0 .42.091.557.23L10 7.25z"
        />
      </svg>
    ),
    color: "zinc",
  },
  {
    name: "Warehouse Operations",
    href: "/industries/warehouse-operations",
    description:
      "Explore document-sharing considerations for warehouse acquisitions, logistics-center transactions, and inventory operations.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    color: "stone",
  },
  {
    name: "Rail Logistics",
    href: "/industries/rail-logistics",
    description:
      "Review diligence topics for rail operator transactions, freight corridors, and infrastructure agreements.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    color: "red",
  },
  {
    name: "Mining & Metals",
    href: "/industries/mining-metals",
    description:
      "Explore document workflows for mining assets, mineral rights, and metals processing transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    color: "green",
  },
  {
    name: "Oil & Gas",
    href: "/industries/oil-gas",
    description:
      "Review document-sharing and compliance needs across oil, gas, and energy-resource transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    color: "lime",
  },
  {
    name: "Ports & Terminals",
    href: "/industries/ports-terminals",
    description:
      "Explore document workflows for port authority transactions, terminal concessions, and maritime logistics.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21-3.582 4-8 4S0 9.21 0 7V7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 0c0-2.21-3.582-4-8-4S0 9.21 0 7V7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 0c0 2.21-3.582 4-8 4S4 9.21 4 7z"
        />
      </svg>
    ),
    color: "yellow",
  },
  {
    name: "Road Traffic",
    href: "/industries/road-traffic",
    description:
      "Review diligence considerations for road infrastructure, tolling, and traffic-management transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 17v-2m0 0V5m0 7h6m-6 0h.01M9 16h.01"
        />
      </svg>
    ),
    color: "fuchsia",
  },
  {
    name: "Passenger Terminals",
    href: "/industries/passenger-terminals",
    description:
      "Explore document-sharing needs for airport terminal, station, and transit-hub concession transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    color: "pink",
  },
  {
    name: "Business Processes",
    href: "/industries/business-processes",
    description:
      "Review process-documentation and workflow-review considerations across operational transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
    color: "violet",
  },
  {
    name: "Asset Management",
    href: "/industries/asset-management",
    description:
      "Explore document workflows for asset fund transactions, portfolio reporting, and investor reporting.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    color: "teal",
  },
  {
    name: "Marketing",
    href: "/industries/marketing",
    description:
      "Review document-sharing and campaign-documentation considerations for marketing-agency transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    color: "sky",
  },
  {
    name: "Social Processes",
    href: "/industries/social-processes",
    description:
      "Explore document-sharing considerations for community, membership, and social-impact transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    color: "orange",
  },
  {
    name: "Defense",
    href: "/industries/defense",
    description:
      "Review document-handling and security considerations for defense and government contracting transactions.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    color: "cyan",
  },
];

const colorClasses: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  purple: {
    bg: "bg-purple-50",
    text: "text-purple-600",
    border: "border-purple-200",
  },
  blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  amber: {
    bg: "bg-amber-50",
    text: "text-amber-600",
    border: "border-amber-200",
  },
  emerald: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    border: "border-emerald-200",
  },
  rose: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-200" },
  cyan: { bg: "bg-cyan-50", text: "text-cyan-600", border: "border-cyan-200" },
  orange: {
    bg: "bg-orange-50",
    text: "text-orange-600",
    border: "border-orange-200",
  },
  indigo: {
    bg: "bg-indigo-50",
    text: "text-indigo-600",
    border: "border-indigo-200",
  },
  slate: {
    bg: "bg-slate-50",
    text: "text-slate-600",
    border: "border-slate-200",
  },
  gray: {
    bg: "bg-gray-50",
    text: "text-gray-600",
    border: "border-gray-200",
  },
  zinc: {
    bg: "bg-zinc-50",
    text: "text-zinc-600",
    border: "border-zinc-200",
  },
  stone: {
    bg: "bg-stone-50",
    text: "text-stone-600",
    border: "border-stone-200",
  },
  red: {
    bg: "bg-red-50",
    text: "text-red-600",
    border: "border-red-200",
  },
  green: {
    bg: "bg-green-50",
    text: "text-green-600",
    border: "border-green-200",
  },
  lime: {
    bg: "bg-lime-50",
    text: "text-lime-600",
    border: "border-lime-200",
  },
  yellow: {
    bg: "bg-yellow-50",
    text: "text-yellow-600",
    border: "border-yellow-200",
  },
  fuchsia: {
    bg: "bg-fuchsia-50",
    text: "text-fuchsia-600",
    border: "border-fuchsia-200",
  },
  pink: {
    bg: "bg-pink-50",
    text: "text-pink-600",
    border: "border-pink-200",
  },
  violet: {
    bg: "bg-violet-50",
    text: "text-violet-600",
    border: "border-violet-200",
  },
  teal: {
    bg: "bg-teal-50",
    text: "text-teal-600",
    border: "border-teal-200",
  },
  sky: {
    bg: "bg-sky-50",
    text: "text-sky-600",
    border: "border-sky-200",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Virtual Data Room for Industries",
  description: "Information about virtual data room workflows and evaluation considerations across transaction-oriented industries.",
  url: "https://spacenexus.net/industries",
  serviceType: "Virtual Data Room",
  provider: {
    "@type": "Organization",
    name: "SpaceNexus",
    url: "https://spacenexus.net",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://spacenexus.net/industries" },
  ],
};

const faqs = [
  {
    question: "Which industries are covered by these guides?",
    answer: "The guides cover investment banking, private equity, venture capital, law firms, corporate development, life sciences, technology, real estate, energy, supply chains, manufacturing, transportation, warehousing, rail logistics, mining, oil & gas, ports, road traffic, passenger terminals, business processes, asset management, marketing, social processes, and defense. They describe common workflows, not a guarantee of product fit.",
  },
  {
    question: "Does SpaceNexus provide industry-specific templates?",
    answer: "Template availability and contents can depend on the current product and plan. Confirm the specific templates, setup options, and limits with SpaceNexus before relying on them for a transaction.",
  },
  {
    question: "How do I assess security or regulatory fit?",
    answer: "Identify the requirements for your organization and transaction, then review current, scoped evidence with the provider and qualified advisers. A workflow guide is not a certification or compliance statement.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const transactionPaths = [
  {
    title: "M&A due diligence",
    description:
      "Map the parties, diligence workstreams, document access, and question-handling process before opening a deal room.",
    href: "/solutions/mergers-and-acquisitions-vdr",
    linkText: "Explore M&A workflows",
  },
  {
    title: "Fundraising",
    description:
      "Plan which investor materials to prepare, who should review them, and how to manage updates during a raise.",
    href: "/solutions/series-a-fundraising-data-room",
    linkText: "Explore fundraising workflows",
  },
  {
    title: "Legal document exchange",
    description:
      "Consider matter scope, participant roles, confidentiality, retention, and review requirements for external sharing.",
    href: "/solutions/law-firm-document-exchange",
    linkText: "Explore legal workflows",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Script
        id="industries-index-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="industries-index-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="pt-20 lg:pt-24">
      <Script
        id="ind-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-[#2563eb] text-sm font-medium mb-6">
            Industry Solutions
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Explore transaction workflows by industry
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Document sets, participants, and review requirements differ by
            sector and transaction. Use these guides to identify the workflow
            questions that matter, then verify product capabilities and terms
            for your specific needs.
          </p>
        </div>
      </section>

      <AnswerBlock text="SpaceNexus publishes guides to virtual data room workflows across investment banking, private equity, venture capital, legal, corporate development, life sciences, technology, real estate, energy, supply chains, manufacturing, transportation, warehousing, rail logistics, mining, oil & gas, ports, road traffic, passenger terminals, business processes, asset management, marketing, social processes, and defense. The guides help teams identify what to evaluate; confirm product capabilities, security evidence, and terms directly." />

      {/* Industries Grid */}
      <section className="py-16 lg:py-24 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry) => {
              const colors = colorClasses[industry.color];
              return (
                <Link
                  key={industry.name}
                  href={industry.href}
                  className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:border-gray-300 transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`w-14 h-14 rounded-xl ${colors.bg} ${colors.text} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    {industry.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-[#2563eb] transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {industry.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-[#2563eb] group-hover:gap-2 transition-all">
                    Learn more
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What to evaluate for your workflow
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Requirements differ by deal and organization. Confirm the
              product capabilities, evidence, and service terms that apply to
              your transaction.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Workflow requirements",
                description:
                  "List the document types, participant roles, review stages, and handoffs your process requires. Check which of these the provider currently supports.",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                    />
                  </svg>
                ),
              },
              {
                title: "Security and regulatory evidence",
                description:
                  "Review current, scoped security documentation with your security and legal reviewers. Do not infer certification or regulatory compliance from a product description.",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                ),
              },
              {
                title: "Support and service terms",
                description:
                  "Confirm onboarding, support availability, service commitments, retention, and any plan-specific limitations in the provider's current documentation and contract.",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                ),
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 mx-auto rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transaction paths */}
      <section className="py-16 lg:py-24 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Start with the transaction workflow
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Industry is one part of the decision. The transaction type helps
              define the participants, documents, access decisions, and review
              steps to plan.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {transactionPaths.map((path) => (
              <article
                key={path.href}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {path.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 mb-5">
                  {path.description}
                </p>
                <Link
                  href={path.href}
                  className="inline-flex items-center text-sm font-semibold text-[#2563eb] hover:underline"
                >
                  {path.linkText}
                  <span className="ml-1" aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Questions to resolve before choosing a provider
            </h3>
            <ul className="grid md:grid-cols-3 gap-4 text-sm leading-relaxed text-gray-700">
              <li>
                Which parties need access, and should their permissions differ?
                Review the{" "}
                <Link href="/features/users-permissions" className="font-medium text-[#2563eb] hover:underline">
                  permissions guide
                </Link>.
              </li>
              <li>
                How will reviewers submit questions and receive responses? See
                the{" "}
                <Link href="/features/qa" className="font-medium text-[#2563eb] hover:underline">
                  Q&amp;A feature information
                </Link>.
              </li>
              <li>
                What security evidence and contractual terms does your
                organization require? Start with the{" "}
                <Link href="/security" className="font-medium text-[#2563eb] hover:underline">
                  security information
                </Link>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-[#f8f9fa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
            Find the guide for your transaction
          </h2>
          <p className="text-gray-600 mb-8">
            Compare the relevant workflow guidance, then request a demonstration
            to confirm the current product fit.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25"
          >
            Request a Demo
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </section>
                {/* Related VDR Resources */}
            <section className="py-14 lg:py-20 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-wider mb-3">Related VDR Resources</p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Continue exploring VDR resources</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Link
                            href="/solutions/mergers-and-acquisitions-vdr"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">Most-popular VDR for M&A.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">M&A virtual data room →</h3>
                        </Link>
                        <Link
                            href="/solutions/investor-data-room"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">For fundraising teams.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Investor data room →</h3>
                        </Link>
                        <Link
                            href="/solutions/law-firm-document-exchange"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">For legal counsel.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Law firm document exchange →</h3>
                        </Link>
                        <Link
                            href="/checklists"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">M&A and Series A checklists.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Free due diligence checklists →</h3>
                        </Link>
                        <Link
                            href="/checklists/templates"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">8 downloadable templates.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Free DD templates (CSV) →</h3>
                        </Link>
                        <Link
                            href="/best-data-room-for-startups"
                            className="group block bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2563eb]/40 hover:shadow-md transition-all duration-200"
                        >
                            <p className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">7 providers ranked.</p>
                            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-[#2563eb] transition-colors leading-snug">Best data rooms for startups →</h3>
                        </Link>
                    </div>
                
            {/* FAQ */}
            <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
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

            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-12-03" />
            </div></div>
            </section>

</main>
    </>
  );
}
