import React from "react";
import { MapPin, Phone, Plane } from "lucide-react";
import { AVMCSLogo } from "./AVMCSLogo";

interface SiteFooterProps {
  onNavigate: (page: "home" | "about" | "ielts", sectionId?: string) => void;
  onOpenModal: (key: "living-in-oz" | "useful-links") => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate, onOpenModal }) => {
  const links: [string, () => void][] = [
    ["Home", () => onNavigate("home")],
    ["About Us", () => onNavigate("about")],
    ["Visa", () => onNavigate("home", "visa-pathways")],
    ["IELTS", () => onNavigate("ielts")],
    ["Media", () => { window.location.href = "/media"; }],
    ["Photo Gallery", () => { window.location.href = "/gallery"; }],
    ["Reviews", () => onNavigate("home", "reviews")],
    ["Living in OZ", () => onOpenModal("living-in-oz")],
    ["Useful Links", () => onOpenModal("useful-links")],
    ["Contact", () => onNavigate("home", "contact")],
  ];
  const phones = [
    ["Sydney", "0412 462 344", "0412462344"],
    ["Sydney office", "+61 2 9893 9606", "+61298939606"],
    ["AVMCS Office", "+91 78922 84158", "+917892284158"],
    ["AVMCS Office", "+91 87489 80053", "+918748980053"],
    ["Delhi", "+91 97739 65873", "+919773965873"],
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0B0958] text-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(36,48,168,0.7),transparent_55%)]" />
      <div aria-hidden="true" className="footer-plane absolute top-7 left-0 z-10 flex items-center gap-3 pointer-events-none">
        <span className="w-16 sm:w-28 h-px bg-gradient-to-r from-transparent to-white/70" />
        <Plane className="w-7 h-7 text-[#FF5A4E] rotate-12" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-24 pb-8">
        <div className="grid gap-12 pb-14 lg:grid-cols-2">
          <div>
            <div className="inline-flex rounded-2xl bg-white p-4 shadow-xl"><AVMCSLogo className="h-14 w-auto" /></div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Australian Visa &amp; Migration Consultancy Services. Your trusted partner for
              international education, migration advice and global visa pathways.
            </p>
            <p className="mt-4 text-xs font-bold text-[#FF5A4E]">
              Registered Migration Agent · RMA 9683692
            </p>
          </div>

          <div className="grid gap-9 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-[#FF5A4E]">Get in touch</h3>
              {phones.map(([label, shown, tel]) => (
                <a key={tel} href={`tel:${tel}`} className="block text-sm text-white/75 hover:text-white">
                  <span className="block font-bold text-white">{label}</span>
                  {shown}
                </a>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-[#FF5A4E]">Visit our office</h3>
              <p className="flex gap-3 text-sm leading-relaxed text-white/75">
                <MapPin className="w-5 h-5 shrink-0 text-[#FF5A4E]" />
                95 Wigram Street, Harris Park, Sydney NSW 2150
              </p>
              <a href="tel:0412462344" className="inline-flex items-center gap-2 text-sm font-bold hover:text-[#FF5A4E]">
                <Phone className="w-4 h-4" />
                Speak with our team
              </a>
            </div>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center lg:justify-start gap-x-7 gap-y-4 border-y border-white/15 py-7 text-xs font-semibold text-white/70">
          {links.map(([label, go]) => (
            <button key={label} type="button" onClick={go} className="hover:text-white">
              {label}
            </button>
          ))}
        </nav>

        <div aria-hidden="true" className="py-10 text-center text-[clamp(64px,15vw,170px)] font-extrabold leading-none tracking-[-0.07em] text-white/[0.09] select-none whitespace-nowrap">
          AVMCS
        </div>

        <p className="border-t border-white/15 pt-5 text-center sm:text-left text-[11px] text-white/50">
          © {new Date().getFullYear()} Australian Visa &amp; Migration Consultancy Services. All rights reserved.
        </p>
      </div>
    </footer>
  );
};