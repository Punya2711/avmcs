import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, NavItem } from "../data/avmcsData";
import { AVMCSLogo } from "./AVMCSLogo";

interface NavbarProps {
  customLogoUrl: string | null;
  currentPage: "home" | "about" | "ielts";
  onNavigate: (page: "home" | "about" | "ielts", sectionId?: string) => void;
  onOpenModal: (key: "living-in-oz" | "useful-links") => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  customLogoUrl,
  currentPage,
  onNavigate,
  onOpenModal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (item.modalKey) {
      onOpenModal(item.modalKey);
      return;
    }

    if (item.id === "about") {
      onNavigate("about");
      return;
    }

    if (item.id === "ielts") {
      onNavigate("ielts");
      return;
    }
    if (item.id === "media") {
  window.location.href = "/media";
  return;
}

    if (item.id === "home") {
      onNavigate("home");
      return;
    }

    if (currentPage === "about") {
      if (item.id === "reviews") {
        document
          .getElementById("about-reviews")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (item.id === "contact") {
        document
          .getElementById("about-contact")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    if (currentPage === "ielts") {
      if (item.id === "reviews") {
        document
          .getElementById("ielts-reviews")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (item.id === "contact") {
        document
          .getElementById("ielts-contact")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    const targetId = item.href.replace("#", "");
    onNavigate("home", targetId);
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="flex items-center justify-between gap-4 rounded-full bg-white/95 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-[0_12px_36px_rgba(11,9,88,0.1)] border border-[#0B0958]/10">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate("home");
            }}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0958] rounded-full"
            aria-label="AVMCS Home"
          >
            <AVMCSLogo customLogoUrl={customLogoUrl} compact />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.id === "about" && currentPage === "about") ||
                (item.id === "ielts" && currentPage === "ielts") ||
                (item.id === "home" && currentPage === "home");
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#E60000] after:transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0958] rounded ${
                    isActive
                      ? "text-[#E60000] after:w-full"
                      : "text-[#0B0958]/80 hover:text-[#E60000] after:w-0 hover:after:w-full"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:78922 84158"
              className="hidden sm:inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-bold pill-btn pill-btn-red whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60000]"
            >
              78922 84158
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full bg-[#EEF2FF] text-[#0B0958] hover:bg-[#0B0958] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0958]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mt-2 rounded-[24px] bg-white/98 backdrop-blur-md p-4 shadow-[0_20px_50px_rgba(11,9,88,0.16)] border border-[#0B0958]/10 lg:hidden">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  (item.id === "about" && currentPage === "about") ||
                  (item.id === "ielts" && currentPage === "ielts") ||
                  (item.id === "home" && currentPage === "home");
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`flex items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? "bg-[#FFF0F0] text-[#E60000]"
                        : "text-[#0B0958] hover:bg-[#EEF2FF] hover:text-[#E60000]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-3 pt-3 border-t border-[#0B0958]/10 flex items-center justify-between gap-3">
              <a
                href="tel:78922 84158"
                className="w-full text-center rounded-full px-4 py-2.5 text-sm font-bold pill-btn pill-btn-red"
              >
                Call 78922 84158
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
