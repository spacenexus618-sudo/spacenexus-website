"use client";

import { useState } from "react";
import TutorialVideo from "./TutorialVideo";

type TutorialVideoItem = {
  id: string;
  title: string;
  type: string;
  category: string;
  url: string;
};

const categories = [
  "All videos",
  "Product walkthrough",
  "Security",
  "Deal workflows",
];

export default function TutorialVideoLibrary({ videos }: { videos: TutorialVideoItem[] }) {
  const [activeCategory, setActiveCategory] = useState("All videos");
  const visibleVideos = activeCategory === "All videos"
    ? videos
    : videos.filter((video) => video.category === activeCategory);

  return (
    <>
      <div className="mb-8 border-b border-gray-200">
        <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="Video categories">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="tutorial-video-results"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 border-b-2 px-4 py-4 text-sm font-medium transition-colors sm:px-6 ${
                  isActive
                    ? "border-[#2563eb] bg-[#2563eb] text-white"
                    : "border-transparent text-gray-600 hover:border-blue-200 hover:text-[#2563eb]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div id="tutorial-video-results" role="tabpanel" className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        {visibleVideos.map((video) => (
          <article key={video.id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <TutorialVideo id={video.id} title={video.title} className="mx-auto max-w-[380px]" />
            <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#2563eb]">{video.type}</p>
              <h2 className="min-w-0 break-words text-base font-semibold leading-snug text-gray-900 sm:text-lg [overflow-wrap:anywhere]">{video.title}</h2>
              <a href={video.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex pt-3 text-sm font-semibold text-[#2563eb] hover:underline">
                Open on YouTube <span aria-hidden="true" className="ml-1">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      {visibleVideos.length === 0 && (
        <p className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-600">
          No videos in this category yet.
        </p>
      )}
    </>
  );
}
