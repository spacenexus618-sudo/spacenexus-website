"use client";

import { useState } from "react";

type TutorialVideoProps = {
  id: string;
  title: string;
  className?: string;
};

export default function TutorialVideo({ id, title, className = "" }: TutorialVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className={`relative aspect-video w-full shrink-0 overflow-hidden bg-black ${className}`}>
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          {/* YouTube serves the matching thumbnail for each video ID. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={`${title} video thumbnail`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/25 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform hover:scale-105">
              <svg className="ml-1 h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l10-6.5z" />
              </svg>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
