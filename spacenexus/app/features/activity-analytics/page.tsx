import Link from "next/link";
import type { Metadata } from "next";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
  title: "Track Buyer Activity & Diligence Progress | SpaceNexus",
  description: "How can a deal team track buyer activity and diligence progress in one system? SpaceNexus VDR provides real-time engagement analytics, document view tracking, Q&A progress monitoring, and tamper-evident audit trails for M&A deal teams.",
  keywords: [
    "track buyer activity M&A due diligence",
    "buyer engagement tracking VDR",
    "diligence progress tracking",
    "deal team activity monitoring",
    "document view tracking data room",
    "M&A deal workflow tracking",
    "VDR activity analytics",
    "diligence progress monitoring",
  ],
  alternates: {
    canonical: "https://spacenexus.net/features/activity-analytics",
  },
  openGraph: {
    title: "Track Buyer Activity & Diligence Progress | SpaceNexus",
    description:
      "How can a deal team track buyer activity and diligence progress in one system? Real-time engagement analytics, document view tracking, Q&A progress monitoring, and audit trails.",
    url: "https://spacenexus.net/features/activity-analytics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Track Buyer Activity & Diligence Progress | SpaceNexus",
    description:
      "How can a deal team track buyer activity and diligence progress in one system? SpaceNexus VDR provides real-time engagement analytics and audit trails for M&A deal teams.",
  },
};

const features = [
  {
    title: "Overall Metrics Overview",
    description:
      "View top-level engagement metrics at a glance — total views, downloads, unique viewers, and time spent. Understand deal momentum with numbers that actually matter.",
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
          d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Document Popularity & Engagement",
    description:
      "Analyze which documents are most viewed, most downloaded, and most time-consuming. Identify which materials are driving buyer interest and which need more attention.",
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
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "User Activity Tracking",
    description:
      "Track individual user actions — uploads, downloads, and document views — with timestamps. Know exactly who did what and when across your entire data room.",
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
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
  },
  {
    title: "Buyer Engagement Monitoring",
    description:
      "Review buyer participation and engagement scores between bidder groups. Use these activity signals to inform follow-up, not as a definitive measure of buyer intent.",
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
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    title: "Engagement Heatmaps",
    description:
      "Visualize activity patterns with engagement heatmaps to see when users are active and which time periods have the most data-room activity.",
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
          d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
        />
      </svg>
    ),
  },
  {
    title: "Export Analytics Reports",
    description:
      "Export analytics and activity reports for presentations, investor updates, or compliance reviews. Download data in structured formats for deeper analysis outside the platform.",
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
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
];

const galleryScreenshots = [
  {
    src: "/spacenexus/screenshots/anlytics-douementviews.jpeg",
    caption: "Document Views",
  },
  {
    src: "/spacenexus/screenshots/anelectics-useractiviy.jpeg",
    caption: "User Activity Log",
  },
  {
    src: "/spacenexus/screenshots/anlytics-buyerinsights.jpeg",
    caption: "Buyer Insights",
  },
  {
    src: "/spacenexus/screenshots/anlytics-enagementheatmap.jpeg",
    caption: "Engagement Heatmap",
  },
  {
    src: "/spacenexus/screenshots/anlytics-export.jpeg",
    caption: "Export & Reports",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
};

const faqItems = [
  {
    question: "How can a deal team track buyer activity and diligence progress in one system?",
    answer:
      "Use SpaceNexus to review document activity and engagement analytics, manage diligence Q&A, and check deal-stage and open-question information in the deal dashboard. Activity records provide an audit history, while permissions help keep buyer groups' access separate. It does not replace a separately maintained document-request checklist or automatically certify diligence completion.",
  },
  {
    question: "What buyer document activity can SpaceNexus show?",
    answer:
      "Activity & Analytics covers views, downloads, unique viewers, time spent, document popularity, buyer participation, and engagement heatmaps. User activity records uploads, downloads, and views with timestamps, and analytics reports can be exported. These are engagement signals for follow-up, not proof of a buyer's intent.",
  },
  {
    question: "How can deal teams follow diligence questions and answers?",
    answer:
      "The structured Q&A area centralizes deal questions, tracks statuses such as Open, Answered, and Urgent, groups questions by department, and lets teams assign questions to a person or team. Responses and changes are part of the activity history.",
  },
  {
    question: "Can SpaceNexus track outstanding document requests or calculate diligence completion?",
    answer:
      "The published feature set supports document engagement, structured Q&A, and a deal dashboard with deal-stage and open-Q&A visibility. It does not document a separate document-request tracker or an automatically calculated diligence-completion percentage, so teams should keep any request checklist they use in its existing workflow.",
  },
  {
    question: "How do sellers, deal teams, and advisors collaborate?",
    answer:
      "Deal teams can use assigned Q&A questions to coordinate responses, review buyer and team activity, and use role-based permissions to control access to deal materials. Advisors can review activity history and export reports for transaction records.",
  },
  {
    question: "What does the activity history record?",
    answer:
      "SpaceNexus audit history records data-room events such as logins, document views, downloads, prints, permission changes, and Q&A exchanges with timestamps, IP addresses, and user identities. Audit logs and activity reports can be reviewed or exported for compliance and legal review.",
  },
];

const pageFaqSchema = {
  ...faqSchema,
  mainEntity: faqItems.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
    { "@type": "ListItem", position: 2, name: "Features", item: "https://spacenexus.net/features" },
    { "@type": "ListItem", position: 3, name: "Activity & Analytics", item: "https://spacenexus.net/features/activity-analytics" },
  ],
};

export default function ActivityAnalyticsPage() {
  return (
    <main className="pt-20 lg:pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageFaqSchema) }}
      />
      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <Link
                href="/features"
                className="inline-flex mr-7 items-center text-sm text-gray-600 hover:text-[#2563eb] mb-6 transition-colors"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Features
              </Link>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-4">
                Buyer Intelligence
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Activity & Analytics
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                The Activity & Analytics section provides insights into user
                interactions and document engagement within the Space Nexus
                platform. It helps deal teams monitor activity, track document
                views and downloads, analyze buyer engagement, and generate
                reports to better understand the progress of transactions.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "View overall metrics: views, downloads, unique viewers, and time spent",
                  "Analyze document popularity and engagement levels",
                  "Track user activity including uploads, downloads, and views",
                  "Monitor buyer engagement and participation",
                  "Visualize activity patterns through engagement heatmaps",
                  "Export analytics and activity reports for further analysis",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-gray-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-cyan-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3 h-3 text-cyan-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/demo"
                className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25"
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

            {/* Right: Hero Screenshot */}
            <div className="relative">
              <div className="absolute -inset-4 bg-cyan-500/10 blur-2xl rounded-3xl -z-10" />
              <div className="bg-gray-800 rounded-t-xl px-4 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-600 ml-3">
                  app.spacenexus.net / analytics
                </div>
              </div>
              <div className="border border-gray-200 border-t-0 rounded-b-xl overflow-hidden shadow-2xl shadow-gray-900/10">
                <img
                  src="/spacenexus/screenshots/aneletics-overview.jpeg"
                  alt="SpaceNexus VDR Activity & Analytics — engagement overview dashboard"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concise Answer */}
      <section id="track-buyer-activity" className="py-12 bg-[#2563eb]/5 border-b border-blue-100 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-blue-200 p-6 md:p-8">
            <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-3">
              Direct Answer
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              How can a deal team track buyer activity and diligence progress in one system?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              A deal team tracks buyer activity and diligence progress in SpaceNexus through a single
              platform that combines real-time engagement analytics, document view tracking, Q&amp;A
              progress monitoring, and tamper-evident audit logs. Instead of piecing together
              information from email threads, spreadsheets, and consumer file-sharing tools, sellers,
              deal teams, and advisors can review document activity, unanswered Q&amp;A, and deal-stage
              information alongside the transaction&apos;s audit history. Recorded access events include
              timestamps, IP addresses, and user identities. SpaceNexus does not document a native
              document-request checklist or automatic diligence-completion score, so teams should
              manage those items in their established workflow.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 lg:py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Connecting Buyer Analytics to Diligence Work
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Beyond document engagement, SpaceNexus provides structured Q&A, deal-stage
              visibility, and activity history to support the diligence process.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Q&A Tracking & Progress",
                description:
                  "Manage diligence questions in the structured Q&A area. Questions can be categorized, assigned, and tracked by status through response.",
                items: ["Question status", "Department categories", "Team or user assignment", "Response history"],
              },
              {
                title: "Deal Stage & Open Q&A Overview",
                description:
                  "Use the deal dashboard to review the transaction stage and open Q&A. A separate document-request checklist remains in the team's existing workflow.",
                items: ["Deal-stage overview", "Open Q&A visibility", "Transaction status", "Separate request-list workflow"],
              },
              {
                title: "Audit Logs & Activity History",
                description:
                  "Audit history records data-room events such as views, downloads, prints, permission changes, and Q&A exchanges. Reports can be exported for review.",
                items: ["Timestamped activity history", "Exportable logs and reports", "Permission change tracking", "Q&A exchange logging"],
              },
            ].map((cap) => (
              <div key={cap.title} className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-3">{cap.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{cap.description}</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  {cap.items.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Every Insight You Need to Move Deals Forward
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From top-level metrics to individual user actions — get complete
              visibility into how buyers engage with your data room.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How These Capabilities Help Manage an M&amp;A Transaction
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Sellers, deal teams, and advisors can use recorded buyer activity,
              structured Q&A, deal-stage visibility, and audit history to coordinate
              diligence. Engagement data is a signal to inform follow-up, not a
              substitute for judgment or a separate request checklist.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                role: "Sellers",
                description:
                  "Review document engagement and open Q&A to understand what buyers are reviewing and where questions remain. Use those signals to inform follow-up conversations, not as a definitive measure of buyer intent.",
                scenarios: [
                  "Review document views and downloads",
                  "See questions awaiting responses",
                  "Use engagement data to guide follow-up",
                ],
              },
              {
                role: "Deal Teams",
                description:
                  "Coordinate Q&A responses, review buyer and team activity, and check the deal stage and open questions in the dashboard. Keep document-request checklists in the workflow your team already uses.",
                scenarios: [
                  "Assign questions to owners",
                  "Review activity history",
                  "Check deal stage and open Q&A",
                ],
              },
              {
                role: "Advisors",
                description:
                  "Review recorded buyer activity and deal-room history with clients. Export activity reports for transaction records and use engagement patterns as one input to deal discussions.",
                scenarios: [
                  "Review timestamped activity records",
                  "Export reports for transaction records",
                  "Coordinate access through permissions",
                ],
              },
            ].map((role) => (
              <div key={role.role} className="bg-[#f8f9fa] rounded-2xl border border-gray-200 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-2">{role.role}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{role.description}</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  {role.scenarios.map((s) => (
                    <li key={s} className="flex items-start gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 lg:py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Tracking Deal Progress: Spreadsheets/Email vs Virtual Data Room
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Spreadsheets and email can track checklist items, but activity, questions,
              and access history may be spread across separate tools. SpaceNexus brings
              data-room activity, structured Q&amp;A, and deal-stage visibility together;
              teams should keep a separate document-request checklist if their process
              requires one.
            </p>
          </div>
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900 w-48">Capability</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-700 min-w-32">Spreadsheets &amp; Email</th>
                  <th className="px-4 py-3 text-center font-semibold text-[#2563eb] min-w-32">SpaceNexus VDR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Document view tracking</td>
                  <td className="px-4 py-3 text-center text-gray-600">Often manual or fragmented</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Per-user view logs</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Time spent per document</td>
                  <td className="px-4 py-3 text-center text-gray-600">Not consistently captured</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Time-on-page metrics</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Download tracking</td>
                  <td className="px-4 py-3 text-center text-gray-600">Scattered across tools</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Download event logging</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Q&amp;A progress tracking</td>
                  <td className="px-4 py-3 text-center text-gray-600">Scattered email threads</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Structured Q&amp;A workflow</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Deal stage &amp; open Q&amp;A overview</td>
                  <td className="px-4 py-3 text-center text-gray-600">Manual status updates</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Dashboard visibility</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Document-request checklist</td>
                  <td className="px-4 py-3 text-center text-gray-600">Manual checklist</td>
                  <td className="px-4 py-3 text-center text-gray-600">Keep in existing workflow</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Audit trail</td>
                  <td className="px-4 py-3 text-center text-gray-600">May be fragmented</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Tamper-evident logs</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Buyer engagement comparison</td>
                  <td className="px-4 py-3 text-center text-gray-600">Manual comparison</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ Buyer participation &amp; activity</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-800">Exportable reports</td>
                  <td className="px-4 py-3 text-center text-gray-600">Manual compilation</td>
                  <td className="px-4 py-3 text-center text-[#2563eb] font-medium">✓ One-click export</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-gray-600 mt-3 text-center">
              The comparison describes general workflow differences. SpaceNexus does
              not document a native document-request checklist or automatic diligence
              completion score.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              See Analytics in Detail
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See examples of document activity, buyer insights, and engagement reporting.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryScreenshots.map((shot, index) => (
              <div key={index} className="group">
                <div className="bg-gray-800 rounded-t-lg px-3 py-2 flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="border border-gray-200 border-t-0 rounded-b-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={shot.src}
                    alt={`Space Nexus Analytics — ${shot.caption}`}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
                <p className="text-sm text-gray-600 text-center mt-3">
                  {shot.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Common questions about tracking buyer activity and diligence progress with SpaceNexus.
            </p>
          </div>
          <div className="space-y-5">
            {faqItems.map((faq) => (
              <div key={faq.question} className="bg-[#f8f9fa] rounded-xl border border-gray-100 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Features */}
      <section className="py-12 bg-[#f8f9fa] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-4">
            Explore More Features
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Dashboard — Deal Command Center",
                href: "/features/dashboard",
              },
              {
                title: "Reports — Audit & Compliance",
                href: "/features/reports",
              },
              { title: "Q&A Management — Due Diligence", href: "/features/qa" },
              { title: "Security & Compliance", href: "/features/security-compliance" },
              { title: "VDR Data Room Features", href: "/features/data-room" },
              { title: "Users & Permissions", href: "/features/users-permissions" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between p-5 bg-white border border-gray-200 rounded-xl hover:border-cyan-300 hover:shadow-md transition-all duration-200"
              >
                <p className="text-sm font-medium text-gray-900 group-hover:text-cyan-700 transition-colors">
                  {link.title}
                </p>
                <svg
                  className="w-4 h-4 text-gray-600 group-hover:text-cyan-600 transition-colors shrink-0 ml-2"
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
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-8 lg:p-12 border border-cyan-100">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              See Who&apos;s Serious About Your Deal
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Book a demo and see how Space Nexus analytics helps you identify
              your most engaged buyers and track deal momentum in real time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
              <Link
                href="/features"
                className="inline-flex items-center px-8 py-4 text-base font-semibold text-gray-700 hover:text-gray-900 transition-colors"
              >
                View All Features
              </Link>
            </div>
          </div>
        
            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-08-01" />
            </div></div>
      </section>
    </main>
  );
}
