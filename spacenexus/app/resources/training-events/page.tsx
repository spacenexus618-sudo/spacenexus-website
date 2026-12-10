import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training & Events | SpaceNexus",
  description:
    "Explore SpaceNexus video tutorials, product walkthroughs, and request a live product session for your team.",
  alternates: { canonical: "https://spacenexus.net/resources/training-events" },
  openGraph: {
    title: "Training & Events | SpaceNexus",
    description:
      "Learn SpaceNexus with on-demand tutorials and request a product walkthrough for your team.",
    url: "https://spacenexus.net/resources/training-events",
    type: "website",
  },
};

const learningTracks = [
  {
    label: "Full walkthrough",
    videoId: "Y-26yBbAINA",
    title: "SpaceNexus Enterprise Data Room (VDR) — Complete Product Walkthrough",
    description: "See a full overview of the SpaceNexus virtual data room and its deal workflow.",
    href: "https://youtu.be/Y-26yBbAINA",
    link: "Watch on YouTube",
    accent: "bg-blue-50 text-blue-700",
  },
  {
    label: "Security · Short",
    videoId: "ZjQ9C1KNjB4",
    title: "Secure Your Documents with SpaceNexus VDR",
    description: "A quick look at protecting and sharing documents in the SpaceNexus VDR.",
    href: "https://youtube.com/shorts/ZjQ9C1KNjB4",
    link: "Watch on YouTube",
    accent: "bg-violet-50 text-violet-700",
  },
  {
    label: "Deal workflows · Short",
    videoId: "H1XqeoB6ZIQ",
    title: "How to Start a New Deal Using SpaceNexus?",
    description: "Watch a short walkthrough of starting a deal in SpaceNexus.",
    href: "https://youtube.com/shorts/H1XqeoB6ZIQ",
    link: "Watch on YouTube",
    accent: "bg-emerald-50 text-emerald-700",
  },
];

export default function TrainingEventsPage() {
  return (
    <main className="pt-20 lg:pt-24">
      <section className="border-b border-gray-100 bg-gradient-to-b from-white to-[#f4f8fc] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-10 flex items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#2563eb]">Home</Link>
            <span aria-hidden="true">›</span>
            <span>Resources</span>
            <span aria-hidden="true">›</span>
            <span className="text-gray-900">Training &amp; Events</span>
          </nav>
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#2563eb]">Learn SpaceNexus</p>
            <h1 className="mb-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Training &amp; Events</h1>
            <p className="text-lg leading-relaxed text-gray-600 sm:text-xl">
              Build confidence with SpaceNexus through short product tutorials and guided walkthroughs.
              Need a live session? Request a demo tailored to your deal workflow.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/tutorials" className="inline-flex items-center justify-center rounded-full bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700">
                Browse video tutorials
              </Link>
              <Link href="/demo" className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 hover:border-[#2563eb] hover:text-[#2563eb]">
                Request a live walkthrough
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#2563eb]">On-demand learning</p>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Watch SpaceNexus training videos</h2>
            </div>
            <Link href="/tutorials" className="text-sm font-semibold text-[#2563eb] hover:underline">See all tutorials →</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {learningTracks.map((track) => (
              <article key={track.title} className="flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
                <a href={track.href} target="_blank" rel="noopener noreferrer" className="group relative mb-5 block aspect-video overflow-hidden rounded-xl bg-gray-100" aria-label={`Watch ${track.title} on YouTube`}>
                  <img src={`https://img.youtube.com/vi/${track.videoId}/hqdefault.jpg`} alt={`Video thumbnail: ${track.title}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/20" aria-hidden="true">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#2563eb] shadow-lg">
                      <svg className="ml-0.5 h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M6.5 4.8a.75.75 0 0 1 1.14-.64l8.1 5.2a.75.75 0 0 1 0 1.28l-8.1 5.2a.75.75 0 0 1-1.14-.64V4.8Z" /></svg>
                    </span>
                  </span>
                </a>
                <span className={`mb-5 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${track.accent}`}>{track.label}</span>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{track.title}</h3>
                <p className="mb-6 grow text-sm leading-relaxed text-gray-600">{track.description}</p>
                <a href={track.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563eb] hover:underline">
                  {track.link}<span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-[#f5f8fc] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#2563eb]">Live sessions</p>
            <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl">Request a session for your team</h2>
            <p className="max-w-3xl leading-relaxed text-gray-600">
              Public event dates are not listed here yet. Request a SpaceNexus walkthrough and tell us which workflows your team wants to cover.
            </p>
          </div>
          <Link href="/demo" className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700">
            Request a walkthrough <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#102447] to-[#2563eb] px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <h2 className="mb-3 text-2xl font-bold sm:text-3xl">Prefer to learn at your own pace?</h2>
              <p className="leading-relaxed text-blue-100">Watch the SpaceNexus product walkthroughs and focused tutorials whenever it suits your team.</p>
            </div>
            <Link href="/tutorials" className="mt-6 inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1d4ed8] hover:bg-blue-50 lg:mt-0">
              Open video library
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
