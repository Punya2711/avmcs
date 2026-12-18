import React, { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { InfoModal } from "./InfoModal";
import { SiteFooter } from "./SiteFooter";
import { VideoCarousel } from "./VideoCarousel";
import { INFO_MODALS } from "../data/avmcsData";

const modules = import.meta.glob("../assets/images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

/* A photo is picked up automatically when its file name starts with the "key", e.g. sudhanva.jpg or sushma.png */
const photoFor = (key: string) =>
  Object.entries(modules).find(([path]) => (path.split("/").pop() || "").toLowerCase().startsWith(key))?.[1];

const GROUPS = [
  {
    title: "Meet the Team",
    members: [
      { name: "Prutha Vasanth", role: "Head of Operations", key: "purtha" },
      { name: "Poonam Pradeep", role: "Senior Student Counsellor", key: "poonam" },
      { name: "Sowmya Shetty", role: "Student Counsellor", key: "sowmya" },
      { name: "Sudhanva Srikantha", role: "Certified IELTS Trainer", key: "sudhanva" },
    ],
  },
  {
    title: "Bangalore",
    members: [{ name: "Sushma Kattaya", role: "Head of Operations", key: "sushma" }],
  },
];

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

type InfoKey = "living-in-oz" | "useful-links";

export const MediaPage: React.FC = () => {
  const [info, setInfo] = useState<InfoKey | null>(null);
  useEffect(() => { document.title = "Media | AVMCS"; }, []);

  const go = (page: "home" | "about" | "ielts", sectionId?: string) => {
    const path = page === "about" ? "/about" : page === "ielts" ? "/ielts" : "/";
    window.location.href = path + (sectionId ? `#${sectionId}` : "");
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#0B0958]">
      <Navbar customLogoUrl={null} currentPage="home" onNavigate={go} onOpenModal={(k) => setInfo(k)} />

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#D5E3FF] via-[#EEF2FF] to-white pb-16 pt-36 text-center">
        <div aria-hidden="true" className="media-orb pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-[#2430A8]/20 blur-3xl" />
        <div aria-hidden="true" className="media-orb media-orb-b pointer-events-none absolute -right-16 top-40 h-72 w-72 rounded-full bg-[#FF5A4E]/25 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4">
          <p className="media-hero-item text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E60000]">AVMCS Media</p>
          <h1 className="media-hero-item mt-3 text-5xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#E60000] bg-clip-text text-transparent">Media</h1>
          <p className="media-hero-item mt-5 text-base sm:text-xl text-[#0B0958]/80">The people behind AVMCS, in pictures and in video.</p>
          <div className="media-hero-item mt-8 flex flex-wrap justify-center gap-3">
            <a href="#image-gallery" className="rounded-full px-7 py-3 text-sm font-bold pill-btn pill-btn-primary">Image Gallery</a>
            <a href="#media-videos" className="rounded-full px-7 py-3 text-sm font-bold pill-btn pill-btn-outline">Video Gallery</a>
          </div>
        </div>
      </header>

      {/* Image gallery: team */}
      <section id="image-gallery" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#E60000]">Image Gallery</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Our Team</h2>
          </div>

          {GROUPS.map((g) => (
            <div key={g.title} className="mb-16 last:mb-0">
              <div className="mb-8 flex items-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#0B0958]/20" />
                <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#2430A8]">{g.title}</h3>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#0B0958]/20" />
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                {g.members.map((m) => {
                  const src = photoFor(m.key);
                  return (
                    <article key={m.key} className="team-card group relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B0958] via-[#1C2790] to-[#2430A8] shadow-[0_24px_60px_rgba(11,9,88,0.2)] ring-1 ring-white/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_80px_rgba(230,0,0,0.25)] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
                      {src ? (
                        <img src={src} alt={`${m.name}, ${m.role}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
                          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 text-3xl font-extrabold ring-1 ring-white/30">{initials(m.name)}</span>
                          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">Photo coming soon</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0958]/90 via-[#0B0958]/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-500 group-hover:-translate-y-1">
                        <span className="mb-2 block h-1 w-10 rounded-full bg-[#E60000] transition-all duration-500 group-hover:w-20" />
                        <h4 className="text-xl font-extrabold">{m.name}</h4>
                        <p className="text-sm font-semibold text-white/85">{m.role}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video gallery */}
      <section id="media-videos" className="overflow-hidden bg-gradient-to-b from-white via-[#EEF2FF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#E60000]">Watch &amp; Learn</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Video Gallery</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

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