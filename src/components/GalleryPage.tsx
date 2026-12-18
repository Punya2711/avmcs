import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import { Navbar } from "./Navbar";
import { InfoModal } from "./InfoModal";
import { SiteFooter } from "./SiteFooter";
import { INFO_MODALS } from "../data/avmcsData";

/*
  Put photos in src/assets/gallery/ and name them  category_caption.jpg
  e.g. events_annual-day.jpg, students_orientation-session.jpg, achievements_visa-granted.jpg
*/
const modules = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const pretty = (s: string) => s.replace(/[-_]+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());

const PHOTOS = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => {
    const file = (path.split("/").pop() || "").replace(/\.[^.]+$/, "");
    const [cat, ...rest] = file.includes("_") ? file.split("_") : ["activities", file];
    return { src, category: pretty(cat), caption: pretty(rest.join(" ")) };
  });

const CATEGORIES = ["All", ...Array.from(new Set(PHOTOS.map((p) => p.category)))];

type InfoKey = "living-in-oz" | "useful-links";

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const [info, setInfo] = useState<InfoKey | null>(null);

  const shown = PHOTOS.filter((p) => filter === "All" || p.category === filter);

  const go = (page: "home" | "about" | "ielts", sectionId?: string) => {
    const path = page === "about" ? "/about" : page === "ielts" ? "/ielts" : "/";
    window.location.href = path + (sectionId ? `#${sectionId}` : "");
  };

  useEffect(() => {
    document.title = "Photo Gallery | AVMCS";
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % shown.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + shown.length) % shown.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, shown.length]);

  return (
    <div className="min-h-screen bg-white text-[#0B0958] overflow-x-clip">
      <Navbar customLogoUrl={null} currentPage="home" onNavigate={go} onOpenModal={(k) => setInfo(k)} />

      <main className="bg-gradient-to-b from-[#DCE8FF] via-[#EEF2FF]/70 to-white pt-32 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E60000] mb-3">AVMCS in action</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Photo Gallery</h1>
            <p className="mt-4 text-base sm:text-lg text-[#0B0958]/80">
              Moments from our events, student interactions, achievements and everyday work with clients.
            </p>
          </div>

          {PHOTOS.length > 0 && (
            <div className="mt-10 flex flex-wrap justify-center gap-2.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`rounded-full px-5 py-2 text-sm font-bold border transition-colors ${
                    filter === c ? "bg-[#0B0958] text-white border-[#0B0958]" : "bg-white text-[#0B0958] border-[#0B0958]/15 hover:border-[#E60000]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {PHOTOS.length === 0 ? (
            <div className="mt-14 mx-auto max-w-md rounded-3xl bg-white p-10 text-center shadow-lg">
              <ImageOff className="mx-auto h-10 w-10 text-[#E60000]" />
              <p className="mt-4 font-bold">No photos yet</p>
              <p className="mt-1 text-sm text-[#0B0958]/70">Add images to src/assets/gallery/ and they will appear here.</p>
            </div>
          ) : (
            <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-5">
              {shown.map((p, i) => (
                <figure key={p.src} className="mb-5 break-inside-avoid overflow-hidden rounded-[20px] bg-white shadow-[0_16px_40px_rgba(11,9,88,0.1)]">
                  <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden">
                    <img src={p.src} alt={p.caption || p.category} loading="lazy" className="w-full object-cover transition-transform duration-500 hover:scale-105" />
                  </button>
                  <figcaption className="px-4 py-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#E60000]">{p.category}</span>
                    {p.caption && <p className="text-sm font-bold">{p.caption}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </main>

      {open !== null && shown[open] && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#0B0958]/90 p-4" onClick={() => setOpen(null)}>
          <button type="button" aria-label="Close" className="absolute right-5 top-5 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"><X className="h-5 w-5" /></button>
          <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + shown.length) % shown.length); }} className="absolute left-3 sm:left-6 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"><ChevronLeft className="h-6 w-6" /></button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl">
            <img src={shown[open].src} alt={shown[open].caption} className="max-h-[80vh] w-auto rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center text-white font-bold">{shown[open].caption}</figcaption>
          </figure>
          <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % shown.length); }} className="absolute right-3 sm:right-6 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"><ChevronRight className="h-6 w-6" /></button>
        </div>
      )}

      <SiteFooter onNavigate={go} onOpenModal={(k) => setInfo(k)} />

      {info && (
        <InfoModal
          title={INFO_MODALS[info].title}
          lead={INFO_MODALS[info].lead}
          items={INFO_MODALS[info].items}
          onClose={() => setInfo(null)}
          onContact={() => go("home", "contact")}
        />
      )}
    </div>
  );
};