import React, { useState } from "react";
import { Play, Video } from "lucide-react";
import { RotatingCarousel } from "./RotatingCarousel";

/* Paste the YouTube video ID (the part after v= in the link) into youtubeId. Empty = "coming soon". */
export const VIDEOS = [
  { youtubeId: "", title: "Client Success Story" },
  { youtubeId: "", title: "Studying in Australia" },
  { youtubeId: "", title: "Visa Pathways Explained" },
  { youtubeId: "", title: "Life at AVMCS" },
];

export const VideoCarousel: React.FC = () => {
  const [playing, setPlaying] = useState<number | null>(null);
  return (
    <RotatingCarousel
      label="Video gallery"
      items={VIDEOS}
      intervalMs={6000}
      autoPause={playing !== null}
      onUserChange={() => setPlaying(null)}
      sizerClass="w-[80%] sm:w-[62%] lg:w-[56%] aspect-video"
      render={(v, active, i) => {
        const hasVideo = v.youtubeId.trim() !== "";
        return (
          <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B0958] via-[#1C2790] to-[#2430A8] shadow-[0_28px_70px_rgba(11,9,88,0.28)] ring-1 ring-white/50">
            {hasVideo && active && playing === i ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <>
                {hasVideo && <img src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" />}
                {!hasVideo && <Video className="absolute left-1/2 top-[38%] h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-white/20" />}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0958]/80 via-transparent to-transparent" />
                {hasVideo ? (
                  <button type="button" aria-label={`Play ${v.title}`} onClick={() => setPlaying(i)} className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E60000] text-white shadow-xl transition-transform hover:scale-110">
                    <Play className="ml-1 h-7 w-7" fill="currentColor" />
                  </button>
                ) : (
                  <p className="absolute left-1/2 top-[56%] -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">Video coming soon</p>
                )}
                <p className="absolute bottom-4 left-5 right-5 text-base sm:text-lg font-extrabold text-white">{v.title}</p>
              </>
            )}
          </div>
        );
      }}
    />
  );
};