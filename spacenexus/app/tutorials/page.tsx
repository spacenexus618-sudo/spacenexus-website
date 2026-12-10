import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import LastUpdated from "../components/LastUpdated";
import TutorialVideoLibrary from "./TutorialVideoLibrary";

export const metadata: Metadata = {
    title: "SpaceNexus Videos | Tutorials & Walkthroughs",
    description: "Watch SpaceNexus video walkthroughs and short tutorials.",
    alternates: { canonical: "https://spacenexus.net/tutorials" },
    keywords: ["VDR video tutorials", "SpaceNexus tutorials", "data room tutorial", "VDR feature walkthrough", "M&A data room training", "VDR platform demo"],
    openGraph: {
        title: "SpaceNexus Videos | Tutorials & Walkthroughs",
        description: "Watch SpaceNexus video walkthroughs and short tutorials.",
        url: "https://spacenexus.net/tutorials",
    },
};

const videos = [
    {
        id: "Y-26yBbAINA",
        title: "SpaceNexus Enterprise Data Room (VDR) — Complete Product Walkthrough",
        type: "Full video",
        category: "Product walkthrough",
        url: "https://youtu.be/Y-26yBbAINA",
    },
    {
        id: "ZjQ9C1KNjB4",
        title: "Secure Your Documents with SpaceNexus VDR",
        type: "YouTube Short",
        category: "Security",
        url: "https://youtube.com/shorts/ZjQ9C1KNjB4",
    },
    {
        id: "H1XqeoB6ZIQ",
        title: "How to Start a New Deal Using SpaceNexus?",
        type: "YouTube Short",
        category: "Deal workflows",
        url: "https://youtube.com/shorts/H1XqeoB6ZIQ",
    },
];

const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SpaceNexus Video Tutorials",
    description: "SpaceNexus video walkthroughs and short videos.",
    numberOfItems: videos.length,
    itemListElement: videos.map((video, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: video.title,
        url: video.url,
    })),
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://spacenexus.net" },
        { "@type": "ListItem", position: 2, name: "Tutorials", item: "https://spacenexus.net/tutorials" },
    ],
};

export default function TutorialsIndexPage() {
    return (
        <div className="min-h-screen bg-[#f8f9fa]">
            <Script id="tutorials-itemlist" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
            <Script id="tutorials-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <section className="pt-28 pb-16 bg-gradient-to-b from-white to-[#f8f9fa] border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                        <span aria-hidden="true">›</span>
                        <span className="text-gray-900">Tutorials</span>
                    </nav>
                    <p className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider mb-4">Video Library</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Videos</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">Watch the full walkthrough and two quick YouTube Shorts from SpaceNexus.</p>
                </div>
            </section>

            <section className="py-12 sm:py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <TutorialVideoLibrary videos={videos} />
                </div>
            </section>

            {/* Last Updated */}
            <div className="py-6 text-center border-t border-gray-100 mt-8">
                <LastUpdated date="2026-12-10" />
            </div>
        </div>
    );
}
