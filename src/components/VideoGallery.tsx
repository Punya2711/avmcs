import React from "react";
import { createPortal } from "react-dom";
import { VideoCarousel } from "./VideoCarousel";
import { useMountPoint } from "./useMountPoint";

export const VideoGallery: React.FC = () => {
  const host = useMountPoint(() => {
    const why = document.getElementById("why-avmcs");
    return why && why.parentElement ? { parent: why.parentElement, before: why } : null;
  });
  if (!host) return null;

  return createPortal(
    <section id="video-gallery" className="overflow-hidden bg-gradient-to-b from-white via-[#EEF2FF] to-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#E60000]">Watch &amp; Learn</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0958]">Video Gallery</h2>
        </div>
        <VideoCarousel />
      </div>
    </section>,
    host
  );
};