import Link from "next/link";
import type { Metadata } from "next";
import LastUpdated from "../../components/LastUpdated";

export const metadata: Metadata = {
  title: "Manage External User Access & Permissions | SpaceNexus",
  description: "Manage buyer and advisor roles, document permissions, time-limited access, and review external user activity in a SpaceNexus data room.",
  keywords: [
    "VDR permissions",
    "role-based access control VDR",
    "data room access management",
    "document level permissions",
    "IP whitelisting VDR",
    "external user access controls",
    "buyer permission management",
  ],
  alternates: {
    canonical: "https://spacenexus.net/features/users-permissions",
  },
  openGraph: {
    title: "Manage External User Access & Permissions | SpaceNexus",
    description:
      "Manage buyer and advisor roles, document permissions, time-limited access, and review external user activity in a SpaceNexus data room.",
    url: "https://spacenexus.net/features/users-permissions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flexible Permission Settings — Role-Based Access Control | Space Nexus VDR",
    description:
      "Custom roles, folder-level access restrictions, and granular document permissions — full access control for M&A data rooms.",
  },
};

const features = [
  {
    title: "Custom User Roles",
    description:
      "Create and manage custom user roles such as Admin, Buyer, Seller, Legal, and Finance. Assign the right level of access to each participant category without configuring permissions individually for every user.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Role-Based Permissions",
    description:
      "Configure role-based permissions for documents, folders, and Q&A activities. Set what each role can see and interact with across the entire data room without needing to adjust settings file by file.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Granular Action Controls",
    description:
      "Control specific actions for each role — viewing, uploading, editing, downloading, and deleting documents. Lock down sensitive files while giving collaborators exactly the access they need to do their work.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Folder & Document-Level Access",
    description:
      "Manage folder-level and document-level access restrictions independently. Restrict entire sections of the data room to specific roles, or apply finer controls to individual sensitive files within shared folders.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
  },
  {
    title: "Custom Access Rules",
    description:
      "Apply custom permission rules beyond standard role templates. Configure exceptions, time-limited access windows, and deal-specific restrictions to meet complex transaction requirements.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      </svg>
    ),
  },
  {
    title: "Enterprise-Grade Security",
    description:
      "Maintain data security and compliance with enterprise-grade access controls. Ensure that users can only access the documents and actions relevant to their responsibilities — enforced at every level.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
];

const faqItems = [
  {
    question: "Can I revoke a buyer's access after inviting them?",
    answer:
      "SpaceNexus documentation describes changing role and document permissions and setting time-limited access windows. The pages reviewed do not specify a dedicated one-click user-revocation workflow, so confirm the exact deactivation process before relying on it. Permission changes affect future data-room access, not copies already downloaded.",
  },
  {
    question: "Does revoking data-room access delete files already downloaded?",
    answer:
      "No. Ending or changing access to the data room does not erase a file a recipient previously downloaded or copied elsewhere. Download and print restrictions apply to actions within the platform; they cannot retrieve external copies.",
  },
  {
    question: "Do dynamic watermarks prevent screenshots or copying?",
    answer:
      "No. SpaceNexus documents viewer-specific watermarks intended to deter redistribution and support traceability. Watermarks do not prevent screenshots, photographs, or every form of external copying.",
  },
  {
    question: "How can I monitor external buyer and advisor activity?",
    answer:
      "SpaceNexus documents activity analytics for document views and downloads, including unique viewers and time spent, plus timestamped user activity and audit history. Deal teams can use these records to review engagement and coordinate follow-up; they are not proof of buyer intent.",
  },
  {
    question: "Can I restrict downloads and printing for external users?",
    answer:
      "SpaceNexus product documentation describes download and print controls at document, folder, and user-group levels. These restrictions govern access through the data room and do not prevent screenshots or control copies saved outside the platform.",
  },
  {
    question: "How do buyers and sellers collaborate securely in a VDR?",
    answer:
      "Buyers and sellers collaborate through role-based access, structured Q&amp;A, document-level permissions, activity monitoring, and audit trails. Sellers control which folders and documents each buyer can view or download. Buyers submit questions linked to specific documents, and sellers respond through the Q&amp;A workflow. All access events are logged in the audit trail. SpaceNexus documents these capabilities; SpaceNexus does not provide legal advice or guarantee confidentiality.",
  },
  {
    question: "Can sellers control what buyers see and download?",
    answer:
      "Yes. SpaceNexus documents granular permissions at the folder, document, and page level, with custom roles including Buyer and Seller. Sellers can restrict access to specific folders and documents, disable downloads and printing where appropriate, and apply dynamic watermarks. Download and print restrictions govern actions within the platform and cannot retrieve copies already saved externally.",
  },
  {
    question: "How does Q&amp;A work between buyers and sellers during a transaction?",
    answer:
      "Buyers submit questions through structured Q&amp;A, linked to specific documents. Questions can be routed to subject-matter experts, assigned owners, and tracked with status labels such as Open, Answered, and Urgent. Q&amp;A exchanges are logged in the audit trail with timestamps and user identities. SpaceNexus documents these Q&amp;A capabilities; sellers remain responsible for the substance and accuracy of their responses.",
  },
  {
    question: "Is buyer activity monitored during collaboration?",
    answer:
      "Yes. SpaceNexus documents activity analytics for document views and downloads, including unique viewers and time spent, plus timestamped user activity and audit history. Deal teams can use these records to review engagement and coordinate follow-up; they are not proof of buyer intent.",
  },
  {
    question: "What audit trail is kept for buyer-seller collaboration?",
    answer:
      "SpaceNexus audit history records data-room events such as logins, document views, downloads, prints, permission changes, and Q&amp;A exchanges with timestamps, IP addresses, and user identities. Audit reports can be exported for review. The legal or regulatory sufficiency of these records depends on the transaction and applicable requirements.",
  },
];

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
    { "@type": "ListItem", position: 2, name: "Features", item: "https://spacenexus.net/features" },
    { "@type": "ListItem", position: 3, name: "Flexible Permission Settings", item: "https://spacenexus.net/features/users-permissions" },
  ],
};

export default function UsersPermissionsPage() {
  return (
    <main className="pt-20 lg:pt-24">
      <script
        id="users-permissions-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Features
              </Link>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-sm font-medium mb-4">
                Access Control
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Flexible Permission Settings
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                The Flexible Permission Settings section allows administrators to control user access
                across the platform. It provides role-based and granular permission management to ensure
                that users can only access the documents and actions relevant to their responsibilities.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Create and manage custom user roles such as Admin, Buyer, Seller, Legal, and Finance",
                  "Configure role-based permissions for documents, folders, and Q&A activities",
                  "Control actions like viewing, uploading, editing, downloading, and deleting documents",
                  "Manage folder-level and document-level access restrictions",
                  "Apply custom rules and enterprise-grade access controls to maintain data security and compliance",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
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
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Right: Screenshot */}
            <div className="relative">
              <div className="absolute -inset-4 bg-violet-500/10 blur-2xl rounded-3xl -z-10" />
              <div className="bg-gray-800 rounded-t-xl px-4 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-600 ml-3">
                  app.spacenexus.net / permissions
                </div>
              </div>
              <div className="border border-gray-200 border-t-0 rounded-b-xl overflow-hidden shadow-2xl shadow-gray-900/10">
                <img
                  src="/spacenexus/screenshots/flexible%20permisson%20settings.jpeg"
                  alt="SpaceNexus VDR Flexible Permission Settings — role-based access control"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Answer - Buyer/Seller Collaboration */}
      <section id="buyer-seller-collaboration" className="py-12 bg-[#2563eb]/5 border-b border-blue-100 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-blue-200 p-6 md:p-8">
            <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-3">
              Direct Answer
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Which VDR features matter most for secure buyer and seller collaboration?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Secure buyer and seller collaboration in a virtual data room depends on role-based and
              group-level permissions that let sellers control exactly which folders and documents each
              buyer can view or download, structured Q&A that keeps questions and answers tied to
              specific documents, dynamic watermarking and download restrictions that deter leakage,
              activity analytics that show which buyers are engaging with which materials, and
              tamper-evident audit trails that record every access event. These capabilities let buyers
              and sellers collaborate on confidential transaction documents without relying on email
              attachments or unsecured file-sharing tools. SpaceNexus documents custom roles including
              Buyer and Seller, folder- and document-level permissions, structured Q&amp;A with audit
              history, buyer activity analytics, dynamic watermarking, and download restrictions. Access
              controls affect future online access only — they cannot erase copies already downloaded or
              prevent screenshots and other external capture.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Answer */}
      <section id="protect-files-after-access" className="py-12 bg-[#2563eb]/5 border-b border-blue-100 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-blue-200 p-6 md:p-8">
            <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-3">
              Direct Answer
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              How do platforms protect confidential files after external users receive access?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Secure platforms protect confidential files after external users receive access by controlling
              what recipients can still do online: they can limit each buyer or advisor to role-based,
              document-level and folder-level permissions, disable downloads and printing, apply dynamic
              viewer-specific watermarks, and record every view and download for review. Changing or ending
              online access affects future access only — it cannot erase copies already downloaded or prevent
              screenshots and other external capture. For SpaceNexus, see{" "}
              <Link href="/features/data-room">data room permissions</Link>,{" "}
              <Link href="/features/security-compliance">download and print restrictions</Link>,{" "}
              <Link href="/features/activity-analytics">activity monitoring</Link>, and{" "}
              <Link href="/features/users-permissions">external user access controls</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How do platforms protect files after external users get access?
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            A virtual data room can limit each buyer&apos;s or advisor&apos;s online access by role and document,
            apply documented download and print controls, add viewer-specific watermarks, and record views
            and downloads for review. SpaceNexus documentation also describes time-limited access and
            permission changes. The pages reviewed do not describe a dedicated one-click revocation flow;
            changing online access cannot delete copies already downloaded or prevent screenshots and
            external copying.
          </p>

          {/* Verified capabilities */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Verified capabilities for protecting files after sharing</h3>
            <ul className="space-y-3 text-sm text-gray-600 leading-relaxed max-w-2xl">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Changing or ending external user access:</span>{" "}
                SpaceNexus documentation describes changing role and document permissions and setting
                time-limited access windows. A dedicated one-click user-revocation workflow is not specified
                in the reviewed pages. Changing online access affects future data-room access only.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">User-level and document-level permissions:</span>{" "}
                Custom roles (Admin, Buyer, Seller, Legal, Finance) plus folder-, document-, and page-level
                permissions let administrators grant each recipient only what they need.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Download and printing restrictions:</span>{" "}
                Downloads and printing can be disabled at the document, folder, or user-group level. These
                govern actions inside the platform; they cannot retrieve copies already saved externally.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Dynamic watermarking:</span>{" "}
                Viewer-specific dynamic watermarks display recipient details and an access timestamp.
                Watermarks deter redistribution and support traceability but do not prevent screenshots,
                photographs, or all external copying.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Monitoring document views and downloads:</span>{" "}
                Activity analytics record document views, downloads, unique viewers, and time spent, plus
                timestamped user activity and audit history.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Audit history and access records:</span>{" "}
                Audit history records data-room events such as logins, document views, downloads, prints,
                permission changes, and Q&amp;A exchanges with timestamps, IP addresses, and user identities.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Managing external buyer and advisor access:</span>{" "}
                Separate buyer and advisor roles grant each group only the folders and documents needed for
                review, with access adjusted as the sale process advances.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Structured Q&amp;A and question assignment:</span>{" "}
                SpaceNexus documents structured Q&amp;A workflows where questions can be routed to subject-matter
                experts, tracked with status labels, and logged in the audit trail. Q&amp;A exchanges are part of
                the recorded transaction history.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#2563eb]/10 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5">✓</span>
                <span className="font-medium text-gray-900">Document version management:</span>{" "}
                SpaceNexus documents version control with rollback, so document versions are preserved and prior
                versions can be reviewed. Every version change is logged as part of the audit trail.
              </li>
            </ul>
          </div>

          {/* Lifecycle */}
          <div className="mt-10 border-t border-gray-200 pt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Document-sharing lifecycle after external access</h3>
            <ol className="space-y-4 text-sm text-gray-600 leading-relaxed max-w-2xl list-decimal list-inside">
              <li className="mb-2"><span className="font-medium text-gray-900">Grant access.</span> Assign each buyer or advisor an appropriate role, then grant only the folders and documents needed for their review. Apply download or print restrictions and watermarking where appropriate.</li>
              <li className="mb-2"><span className="font-medium text-gray-900">Monitor activity.</span> Review document views and downloads, unique viewers, time spent, and timestamped activity records to guide follow-up with buyers and advisors.</li>
              <li className="mb-2"><span className="font-medium text-gray-900">Change permissions.</span> Update role or document permissions when access needs change, or use time-limited access windows. Permission changes affect future online access only.</li>
              <li><span className="font-medium text-gray-900">Revoke access.</span> End or change a user&apos;s data-room access to stop future online access. Revoking access cannot erase copies already downloaded or prevent screenshots and other external capture.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Precise Access Control at Every Level
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From top-level roles down to individual document actions — Space Nexus gives
              administrators full control over who sees what, and what they can do with it.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Screenshot */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Role-Based Permission Configuration</h2>
            <p className="text-gray-600 max-w-xl mx-auto text-sm">
              Configure exactly what each role can access — down to individual document actions and folder restrictions.
            </p>
          </div>
          <div className="relative">
            <div className="bg-gray-800 rounded-t-xl px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-600 ml-3">
                app.spacenexus.net / permissions / roles
              </div>
            </div>
            <div className="border border-gray-200 border-t-0 rounded-b-xl overflow-hidden shadow-xl shadow-gray-900/10">
              <img
                src="/spacenexus/screenshots/flexible%20permison%20-%20rolebsed.jpeg"
                alt="SpaceNexus VDR role-based permission configuration interface"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Buyer and Seller Collaboration Workflow
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Secure collaboration between buyers and sellers in a VDR follows a structured workflow
              from document preparation through access management and activity review. Each stage uses
              role-based permissions, Q&amp;A workflows, and audit trails to keep transaction materials
              protected.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Prepare and organize documents",
                description:
                  "Sellers upload and organize transaction documents into structured folders, apply permissions, and set up NDA enforcement before inviting any buyer.",
              },
              {
                step: "02",
                title: "Grant buyer access",
                description:
                  "Sellers assign each buyer an appropriate role and grant only the folders and documents needed for their review. Access is controlled at the folder, document, and page level.",
              },
              {
                step: "03",
                title: "Manage Q&amp;A and responses",
                description:
                  "Buyers submit questions through structured Q&amp;A, linked to specific documents. Sellers assign questions to subject-matter experts and track responses with status labels.",
              },
              {
                step: "04",
                title: "Monitor buyer engagement",
                description:
                  "Sellers review document views, downloads, unique viewers, and time spent using activity analytics. Engagement data guides follow-up but is not proof of buyer intent.",
              },
              {
                step: "05",
                title: "Update permissions and review activity",
                description:
                  "Sellers adjust role or document permissions as the transaction advances, using time-limited access windows. Audit trails record every access event for transaction records.",
              },
            ].map((step) => (
              <div key={step.step} className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{step.step.replace("0", "")}</span>
                </div>
                <p className="text-xs font-semibold text-violet-600 uppercase tracking-wider mb-2">
                  Step {step.step}
                </p>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-8 max-w-3xl mx-auto">
            Changing or expiring data-room access affects future online access only. It cannot remove a
            copy that an external user already downloaded, nor prevent screenshots or other external
            capture.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Access controls after sharing: ordinary file sharing vs VDR
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Collaboration on transaction documents differs significantly across sharing methods.
              The table below compares email attachments, ordinary cloud file-sharing, and VDR
              access controls for buyer and seller collaboration. SpaceNexus capabilities reflect
              its documented product features; downloaded copies and screenshots remain outside
              platform controls.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full min-w-[900px] text-sm bg-white">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-900 w-48">Collaboration aspect</th>
                  <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-700 min-w-32">Email attachments</th>
                  <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-700 min-w-32">Ordinary cloud sharing</th>
                  <th scope="col" className="px-4 py-3 text-left font-semibold text-violet-700 min-w-32">VDR (SpaceNexus documentation)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Controlled access for multiple buyers</th>
                  <td className="px-4 py-3 text-gray-600">Recipient gets the attachment; no access control after send.</td>
                  <td className="px-4 py-3 text-gray-600">Link and role controls vary by provider.</td>
                  <td className="px-4 py-3 text-gray-600">Custom roles (Admin, Buyer, Seller, Legal, Finance) plus folder- and document-level permissions.</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Structured Q&amp;A between buyers and sellers</th>
                  <td className="px-4 py-3 text-gray-600">Scattered email threads; no document-linked Q&amp;A.</td>
                  <td className="px-4 py-3 text-gray-600">Usually handled separately; no native Q&amp;A workflow.</td>
                  <td className="px-4 py-3 text-gray-600">Structured Q&amp;A with question routing, status tracking, and audit history documented.</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Downloads and printing</th>
                  <td className="px-4 py-3 text-gray-600">Cannot control a delivered copy.</td>
                  <td className="px-4 py-3 text-gray-600">Controls vary; they cannot govern copies already saved.</td>
                  <td className="px-4 py-3 text-gray-600">Download and print controls by document, folder, or user group documented.</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Views and downloads monitoring</th>
                  <td className="px-4 py-3 text-gray-600">No central document activity history.</td>
                  <td className="px-4 py-3 text-gray-600">Activity records vary by service.</td>
                  <td className="px-4 py-3 text-gray-600">Activity analytics and timestamped user activity documented.</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Watermarks and audit history</th>
                  <td className="px-4 py-3 text-gray-600">No viewer-specific watermarks or audit trail.</td>
                  <td className="px-4 py-3 text-gray-600">Availability and detail vary by provider.</td>
                  <td className="px-4 py-3 text-gray-600">Viewer-specific dynamic watermarks and timestamped audit history documented.</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Change or end online access</th>
                  <td className="px-4 py-3 text-gray-600">Cannot recall a sent attachment.</td>
                  <td className="px-4 py-3 text-gray-600">Link and account controls vary; a saved copy may remain.</td>
                  <td className="px-4 py-3 text-gray-600">Change role or document permissions; time-limited access documented. A dedicated one-click revoke flow is not specified in the reviewed pages.</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Downloaded copies and screenshots</th>
                  <td className="px-4 py-3 text-gray-600">Recipient may retain or capture a copy.</td>
                  <td className="px-4 py-3 text-gray-600">Controls cannot stop all copying.</td>
                  <td className="px-4 py-3 text-gray-600">Access controls cannot erase saved copies or prevent every screenshot or external capture.</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 text-left font-medium text-gray-800">Document version management</th>
                  <td className="px-4 py-3 text-gray-600">No version control; multiple file copies circulate.</td>
                  <td className="px-4 py-3 text-gray-600">Version handling varies by provider.</td>
                  <td className="px-4 py-3 text-gray-600">Version control with rollback documented; version changes logged in audit trail.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#f8f9fa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            FAQs about external user access
          </h2>
          <div className="space-y-5">
            {faqItems.map((item) => (
              <article key={item.question} className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-2">{item.question}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Features */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-violet-600 uppercase tracking-wider mb-4">
            Explore More Features
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Secure Data Room — Document Management", href: "/features/data-room" },
              { title: "Security & Compliance — Enterprise Protection", href: "/features/security-compliance" },
              { title: "Activity & Analytics — Buyer Intelligence", href: "/features/activity-analytics" },
              { title: "Transaction Q&amp;A — Due Diligence", href: "/features/qa" },
              { title: "Secure Document Sharing", href: "/secure-document-sharing" },
              { title: "M&A Virtual Data Room", href: "/solutions/mergers-and-acquisitions-vdr" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between p-5 bg-[#f8f9fa] border border-gray-200 rounded-xl hover:border-violet-300 hover:shadow-md transition-all duration-200"
              >
                <p className="text-sm font-medium text-gray-900 group-hover:text-violet-600 transition-colors">
                  {link.title}
                </p>
                <svg className="w-4 h-4 text-gray-600 group-hover:text-violet-600 transition-colors shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-[#f8f9fa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-3xl p-8 lg:p-12 border border-violet-100">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Take Full Control of User Access
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Schedule a personalized demo and see how Space Nexus gives you precise, role-based
              control over every document, folder, and action in your data room.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/demo"
                className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25"
              >
                Request a Demo
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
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
