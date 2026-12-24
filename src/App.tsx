
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";

import {
  BENTO_ITEMS,
  DESTINATION_COUNTRIES,
  DRIFT_TAGS,
  HERO_PATHWAY_LABELS,
  INFO_MODALS,
  STACK_PATHWAYS,
  STAT_CARDS,
  VISA_CARDS,
  VisaCardItem,
} from "./data/avmcsData";

import { Navbar } from "./components/Navbar";
import { InfoModal } from "./components/InfoModal";
import { AboutPage } from "./components/AboutPage";
import { IELTSPage } from "./components/IELTSPage";
import { MediaPage } from "./components/MediaPage";
import { SiteFooter } from "./components/SiteFooter";

gsap.registerPlugin(ScrollTrigger);

type Page = "home" | "about" | "ielts" | "media";

const PATHWAY_ICONS: Record<string, React.ReactNode> = {
  gsm: <Briefcase className="h-5 w-5" />,
  spouse: <HeartHandshake className="h-5 w-5" />,
  family: <Users className="h-5 w-5" />,
  employer: <Building2 className="h-5 w-5" />,
  student: <GraduationCap className="h-5 w-5" />,
};

const getPageFromPath = (): Page => {
  if (typeof window === "undefined") return "home";

  switch (window.location.pathname.replace(/\/+$/, "") || "/") {
    case "/about":
      return "about";
    case "/ielts":
      return "ielts";
    case "/media":
      return "media";
    default:
      return "home";
  }
};

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [currentPage, setCurrentPage] = useState<Page>(getPageFromPath);

  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);

  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);
  const [activeStackIndex, setActiveStackIndex] = useState<number>(0);
  const [stackPaused, setStackPaused] = useState<boolean>(false);

  const [activeInfoKey, setActiveInfoKey] = useState<
    "living-in-oz" | "useful-links" | null
  >(null);

  const [activeVisaDetail, setActiveVisaDetail] =
    useState<VisaCardItem | null>(null);

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromPath());
      setPendingSectionId(window.location.hash.replace("#", "") || null);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Navigation between pages and homepage sections
  const navigateTo = (page: Page, sectionId?: string) => {
    const targetPath =
      page === "about"
        ? "/about"
        : page === "ielts"
        ? "/ielts"
        : page === "media"
        ? "/media"
        : "/";

    const destination = sectionId
      ? `${targetPath}#${sectionId}`
      : targetPath;

    if (
      window.location.pathname !== targetPath ||
      window.location.hash !== (sectionId ? `#${sectionId}` : "")
    ) {
      window.history.pushState({}, "", destination);
    }

    if (page !== currentPage) {
      setCurrentPage(page);
      setPendingSectionId(sectionId ?? null);

      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      return;
    }

    if (sectionId) {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Scroll to a section after switching pages
  useEffect(() => {
    if (!pendingSectionId) return;

    const id = pendingSectionId;

    if (currentPage === "media") return;

    setPendingSectionId(null);

    window.requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [currentPage, pendingSectionId]);

  // Boarding pass form state
  const [originCountry, setOriginCountry] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [visaTopic, setVisaTopic] = useState("Global Student Visa");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const [submittedStub, setSubmittedStub] = useState<{
    refCode: string;
    from: string;
    to: string;
    name: string;
    topic: string;
  } | null>(null);

  // Auto-rotating vertical list
  useEffect(() => {
    if (stackPaused || currentPage !== "home") return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveStackIndex(
        (previous) => (previous + 1) % STACK_PATHWAYS.length
      );
    }, 2800);

    return () => window.clearInterval(timer);
  }, [stackPaused, currentPage]);

  // GSAP animations for homepage
  useEffect(() => {
    if (currentPage !== "home") return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-capsule-media", {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
        });

        gsap.set(".hero-flight-path", { strokeDashoffset: 0 });
        gsap.set(".stat-count-value", { opacity: 1 });
      });

      const setupHomeAnimations = (isMobile: boolean) => {
        const heroPath =
          document.querySelector<SVGPathElement>(".hero-flight-path");

        if (heroPath) {
          const length = heroPath.getTotalLength();

          gsap.set(heroPath, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(heroPath, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-stage",
              start: isMobile ? "top 78%" : "top 65%",
              end: isMobile ? "bottom 58%" : "bottom 50%",
              scrub: 0.65,
            },
          });
        }

        gsap.fromTo(
          ".hero-capsule-media",
          {
            clipPath: isMobile
              ? "inset(0% 18% 0% 18% round 999px)"
              : "inset(0% 31% 0% 31% round 999px)",
            scale: isMobile ? 0.94 : 0.96,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-stage",
              start: isMobile ? "top 92%" : "top 90%",
              end: isMobile ? "bottom 35%" : "bottom 30%",
              scrub: 0.6,
            },
          }
        );

        const floatPositions = isMobile
          ? [
              { x: -58, y: -115 },
              { x: 58, y: -102 },
              { x: -64, y: -52 },
              { x: 64, y: -40 },
              { x: 0, y: -145 },
            ]
          : [
              { x: -250, y: -195 },
              { x: 255, y: -175 },
              { x: -270, y: -65 },
              { x: 265, y: -45 },
              { x: 0, y: -235 },
            ];

        gsap
          .utils
          .toArray<HTMLElement>(".hero-pathway-chip")
          .forEach((chip, index) => {
            const offset = floatPositions[index % floatPositions.length];

            gsap.fromTo(
              chip,
              {
                x: offset.x,
                y: offset.y,
                opacity: 0.9,
              },
              {
                x: 0,
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: ".hero-stage",
                  start: isMobile ? "top 76%" : "top 60%",
                  end: isMobile ? "bottom 54%" : "bottom 46%",
                  scrub: 0.55,
                },
              }
            );
          });

        gsap.utils.toArray<HTMLElement>(".drift-tag").forEach((tag) => {
          const rawSpeed = Number(tag.dataset.speed || 40);
          const speed = isMobile ? rawSpeed * 0.42 : rawSpeed;

          gsap.fromTo(
            tag,
            { x: -speed },
            {
              x: speed,
              ease: "none",
              scrollTrigger: {
                trigger: "#visa-pathways",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.75,
              },
            }
          );
        });

        gsap.fromTo(
          ".stack-layer-red",
          { rotate: 0, scale: 0.99 },
          {
            rotate: isMobile ? -1.6 : -2.2,
            scale: 1.015,
            ease: "none",
            scrollTrigger: {
              trigger: "#stack-showcase",
              start: "top 85%",
              end: "bottom 40%",
              scrub: 0.75,
            },
          }
        );

        gsap.fromTo(
          ".stack-layer-blue",
          { rotate: 0, scale: 0.99 },
          {
            rotate: isMobile ? 1.5 : 1.9,
            scale: 1.008,
            ease: "none",
            scrollTrigger: {
              trigger: "#stack-showcase",
              start: "top 85%",
              end: "bottom 40%",
              scrub: 0.75,
            },
          }
        );

        const cards =
          gsap.utils.toArray<HTMLElement>(".stacking-visa-card");

        cards.forEach((card, index) => {
          if (index < cards.length - 1) {
            gsap.to(card, {
              scale: isMobile ? 0.96 : 0.95,
              opacity: 0.88,
              ease: "none",
              scrollTrigger: {
                trigger: cards[index + 1],
                start: "top 85%",
                end: "top 25%",
                scrub: true,
              },
            });
          }
        });

        gsap.to(".cloud-drift-slow", {
          x: isMobile ? 34 : 64,
          ease: "none",
          scrollTrigger: {
            trigger: "#reviews",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.to(".cloud-drift-fast", {
          x: isMobile ? -38 : -72,
          ease: "none",
          scrollTrigger: {
            trigger: "#reviews",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.fromTo(
          ".footer-plane",
          { xPercent: -25, y: 20, opacity: 0.4 },
          {
            xPercent: isMobile ? 95 : 115,
            y: isMobile ? -20 : -36,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "footer",
              start: "top 95%",
              end: "bottom 75%",
              scrub: 0.8,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>(".reveal-rise").forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: isMobile ? 20 : 26,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          });
        });

        gsap.utils
          .toArray<HTMLElement>(".stat-count-value")
          .forEach((element) => {
            const target = Number(element.dataset.target || 0);
            const suffix = element.dataset.suffix || "";
            const counter = { val: 0 };

            gsap.to(counter, {
              val: target,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: {
                trigger: element,
                start: "top 90%",
                once: true,
              },
              onUpdate: () => {
                element.textContent = `${Math.round(counter.val)}${suffix}`;
              },
            });
          });
      };

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => setupHomeAnimations(false)
      );

      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => setupHomeAnimations(true)
      );
    }, rootRef);

    return () => ctx.revert();
  }, [currentPage]);

  const scrollToContact = (interest?: string) => {
    if (interest) setVisaTopic(interest);

    setActiveVisaDetail(null);
    setActiveInfoKey(null);

    if (currentPage === "about") {
      document
        .getElementById("about-contact")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (currentPage === "ielts") {
      document
        .getElementById("ielts-contact")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (currentPage === "media") {
      navigateTo("home", "contact");
      return;
    }

    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToSection = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogoFile = (file: File) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomLogoUrl(reader.result);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleBoardingSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (!destinationCountry) {
      setFormError(
        "Please select your destination country from the dropdown list."
      );
      return;
    }

    if (
      !originCountry.trim() ||
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      setFormError(
        "Please complete all boarding pass passenger and enquiry fields."
      );
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!emailValid) {
      setFormError(
        "Please enter a valid email address so our advisors can reply."
      );
      return;
    }

    const refCode = `AV-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    setSubmittedStub({
      refCode,
      from: originCountry.trim(),
      to: destinationCountry,
      name: fullName.trim(),
      topic: visaTopic,
    });
  };

  // Media page has its own Navbar, footer and modals.
  // Do not render the shared homepage layout around it.
  if (currentPage === "media") {
    return <MediaPage />;
  }

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-white text-[#0B0958] overflow-x-clip"
    >
      <Navbar
        customLogoUrl={customLogoUrl}
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenModal={(key) => setActiveInfoKey(key)}
      />

      {currentPage === "about" ? (
        <AboutPage
          onNavigateHome={(sectionId) => navigateTo("home", sectionId)}
        />
      ) : currentPage === "ielts" ? (
        <IELTSPage
          onNavigateHome={(sectionId) => navigateTo("home", sectionId)}
        />
      ) : (
        <>
          {/* HERO SECTION */}
          <section
            id="home"
            className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,90,78,0.16),_transparent_45%),radial-gradient(ellipse_at_top_left,_rgba(36,48,168,0.16),_transparent_50%),linear-gradient(180deg,_#D5E3FF_0%,_#EEF2FF_52%,_#FFFFFF_100%)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[720px] rounded-full bg-gradient-to-r from-[#2430A8]/15 via-[#EEF2FF]/60 to-[#FF5A4E]/15 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-4xl text-center">
                <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#E60000] mb-4">
                  Registered Migration Advisors · RMA 9683692 · Sydney &amp;
                  Parramatta
                </p>

                <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#0B0958] bg-clip-text text-transparent">
                  Welcome to Australian Visa &amp; Migration Consultancy
                  Services
                </h1>

                <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-[#0B0958]/80 leading-relaxed">
                  Your most trusted partner for international education, study
                  abroad, and global visa pathways across Australia, New
                  Zealand, Canada, the UK, USA, Europe, and worldwide.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection("about")}
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold pill-btn pill-btn-primary shadow-[0_14px_32px_rgba(11,9,88,0.22)] whitespace-nowrap"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold pill-btn pill-btn-outline shadow-[0_10px_24px_rgba(11,9,88,0.08)] whitespace-nowrap"
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              {/* Hero Capsule */}
              <div className="hero-stage relative mt-12 sm:mt-16">
                <svg
                  viewBox="0 0 1200 320"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 sm:-top-10 left-1/2 -translate-x-1/2 w-[112%] max-w-none h-[260px] sm:h-[340px] z-0 opacity-85"
                >
                  <path
                    className="hero-flight-path"
                    d="M 40 270 C 260 35, 520 290, 740 120 C 900 -4, 1050 90, 1170 50"
                    stroke="#2430A8"
                    strokeOpacity="0.5"
                    strokeWidth="3"
                    strokeDasharray="10 10"
                    strokeLinecap="round"
                  />
                  <circle cx="40" cy="270" r="6" fill="#E60000" />
                  <circle cx="1170" cy="50" r="6" fill="#0B0958" />
                </svg>

                <div className="relative z-10 mx-auto w-full max-w-6xl">
                  <div className="hero-capsule-media relative h-[320px] sm:h-[420px] lg:h-[490px] w-full overflow-hidden rounded-[24px] shadow-[0_32px_80px_rgba(11,9,88,0.22)] ring-1 ring-white/60 bg-gradient-to-br from-[#0B0958] via-[#1C2790] to-[#2430A8]">
                    {!failedImages.hero ? (
                      <img
                        src="/src/assets/images/hero_sydney_harbour_1797055573590.jpg"
                        alt="Sydney Harbour Bridge and Sydney Opera House at golden hour"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((previous) => ({
                            ...previous,
                            hero: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex flex-col items-center justify-center text-white p-8 text-center">
                        <Plane className="h-10 w-10 mb-3 text-[#EEF2FF]" />
                        <p className="text-lg font-bold">
                          Global Study &amp; Migration Pathways
                        </p>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0958]/75 via-[#0B0958]/15 to-transparent pointer-events-none" />

                    <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-white pointer-events-none">
                      <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/95">
                        Sydney · Parramatta · New Delhi
                      </span>

                      <span className="text-xs sm:text-sm font-semibold text-white/95">
                        Australia · NZ · Canada · UK · USA · Europe
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  aria-label="Core Visa Pathways Checklist"
                  className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3"
                >
                  {HERO_PATHWAY_LABELS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.targetId)}
                      className="hero-pathway-chip inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B0958] shadow-[0_12px_30px_rgba(11,9,88,0.11)] border border-[#0B0958]/10 hover:border-[#E60000] hover:text-[#E60000] transition-colors whitespace-nowrap"
                    >
                      <span className="h-5 w-5 rounded-full bg-gradient-to-br from-[#EEF2FF] to-[#FFF0F0] text-[#E60000] inline-flex items-center justify-center">
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                      </span>
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* INTRO & STAT CARDS */}
          <section
            id="about"
            className="py-16 sm:py-24 bg-[radial-gradient(circle_at_bottom_left,_rgba(238,242,255,0.85),_transparent_50%),linear-gradient(180deg,_#FFFFFF_0%,_#F8FAFF_100%)]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="reveal-rise max-w-4xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-3">
                  About AVMCS
                </p>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0958] leading-[1.3]">
                  We are a professional migration and international education
                  advisory located in Sydney and Parramatta. Our team
                  specialises in study abroad programs, temporary visas, and
                  permanent residency applications onshore and offshore across
                  Australia, New Zealand, Canada, the UK, USA, Europe, and
                  global destinations.
                </h2>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => navigateTo("about")}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold pill-btn pill-btn-outline shadow-sm whitespace-nowrap"
                  >
                    Explore About Us
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {STAT_CARDS.map((stat) => (
                  <div
                    key={stat.id}
                    className={`reveal-rise relative overflow-hidden rounded-[24px] bg-gradient-to-br ${stat.gradientClass} p-7 shadow-[0_20px_48px_rgba(11,9,88,0.1)] flex flex-col justify-between min-h-[196px]`}
                  >
                    <div
                      className="stat-count-value text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums"
                      data-target={stat.target}
                      data-suffix={stat.suffix}
                    >
                      {stat.target}
                      {stat.suffix}
                    </div>

                    <div className="mt-5">
                      <p className="text-base font-bold">{stat.label}</p>
                      <p className="mt-1 text-xs opacity-85 leading-relaxed">
                        {stat.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* DRIFTING VISA TAGS */}
          <section
            id="visa-pathways"
            className="py-16 sm:py-24 bg-[radial-gradient(ellipse_at_center,_rgba(220,232,255,0.6),_transparent_70%),linear-gradient(180deg,_#EEF2FF_0%,_#FFFFFF_100%)] overflow-hidden"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="reveal-rise text-center max-w-3xl mx-auto">
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#E60000] bg-clip-text text-transparent">
                  Every visa pathway. One trusted team.
                </h2>
              </div>

              <div className="mt-12 space-y-4">
                {[DRIFT_TAGS.slice(0, 4), DRIFT_TAGS.slice(4)].map(
                  (tags, rowIndex) => (
                    <div
                      key={rowIndex}
                      className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
                    >
                      {tags.map((tag) => (
                        <span
                          key={tag.text}
                          data-speed={tag.speed}
                          className={`drift-tag inline-flex items-center rounded-2xl px-5 py-3 text-sm font-bold shadow-[0_12px_30px_rgba(11,9,88,0.08)] whitespace-nowrap ${
                            tag.tone === "navy"
                              ? "bg-gradient-to-r from-[#0B0958] to-[#2430A8] text-white"
                              : tag.tone === "red"
                              ? "bg-gradient-to-r from-[#E60000] to-[#FF5A4E] text-white"
                              : tag.tone === "blush"
                              ? "bg-gradient-to-r from-[#FFF0F0] to-white text-[#0B0958] border border-[#E60000]/15"
                              : "bg-gradient-to-r from-white to-[#EEF2FF] text-[#0B0958] border border-[#0B0958]/10"
                          }`}
                        >
                          {tag.text}
                        </span>
                      ))}
                    </div>
                  )
                )}
              </div>
            </div>
          </section>

          {/* STACKED PATHWAY SHOWCASE */}
          <section
            id="stack-showcase"
            className="py-16 sm:py-24 bg-white overflow-x-clip"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div
                className="reveal-rise relative mx-auto max-w-5xl"
                onMouseEnter={() => setStackPaused(true)}
                onMouseLeave={() => setStackPaused(false)}
              >
                <div
                  aria-hidden="true"
                  className="stack-layer-red absolute inset-0 rounded-[24px] bg-gradient-to-br from-[#E60000] via-[#F42A20] to-[#FF5A4E] -rotate-2 scale-[1.015] opacity-95 shadow-lg"
                />

                <div
                  aria-hidden="true"
                  className="stack-layer-blue absolute inset-0 rounded-[24px] bg-gradient-to-br from-[#2430A8] via-[#3A47CE] to-[#5865F2] rotate-[1.8deg] scale-[1.008] opacity-90 shadow-lg"
                />

                <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#080642] via-[#0B0958] to-[#2430A8] p-8 sm:p-12 lg:p-14 text-white shadow-[0_30px_80px_rgba(11,9,88,0.32)] ring-1 ring-white/15">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#FF5A4E]/20 blur-3xl"
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A4E]">
                        Onshore &amp; Offshore Representation
                      </p>

                      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.14]">
                        Call us for Global Study, Australian &amp; New Zealand
                        Visa Applications
                      </h2>

                      <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                        {STACK_PATHWAYS[activeStackIndex].subtitle}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href="tel:+917892284158"
                          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold pill-btn pill-btn-red whitespace-nowrap"
                        >
                          <Phone className="h-4 w-4" />
                          78922 84158
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            scrollToContact(
                              STACK_PATHWAYS[activeStackIndex].title
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold pill-btn pill-btn-light-outline whitespace-nowrap"
                        >
                          Book Consultation
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-2.5">
                      {STACK_PATHWAYS.map((pathway, index) => {
                        const isActive = index === activeStackIndex;

                        return (
                          <button
                            key={pathway.id}
                            type="button"
                            onClick={() => {
                              setActiveStackIndex(index);
                              scrollToSection(pathway.cardTargetId);
                            }}
                            className={`w-full flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left transition-all duration-200 ${
                              isActive
                                ? "bg-gradient-to-r from-white to-[#EEF2FF] text-[#0B0958] shadow-xl translate-x-1"
                                : "bg-white/10 text-white/85 hover:bg-white/18"
                            }`}
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <span
                                className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  isActive
                                    ? "bg-gradient-to-br from-[#E60000] to-[#FF5A4E] text-white"
                                    : "bg-white/12 text-white"
                                }`}
                              >
                                {PATHWAY_ICONS[pathway.id]}
                              </span>

                              <span className="text-sm sm:text-base font-bold truncate">
                                {pathway.title}
                              </span>
                            </div>

                            <ArrowRight
                              className={`h-4 w-4 shrink-0 transition-transform ${
                                isActive
                                  ? "text-[#E60000] translate-x-0.5"
                                  : "opacity-60"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* VISA CARDS */}
          <section className="py-16 sm:py-24 bg-gradient-to-b from-[#EEF2FF]/60 via-[#F5F7FF] to-[#FFF5F5]/45">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="space-y-8 lg:space-y-12">
                {VISA_CARDS.map((card, index) => {
                  const imageRight = index % 2 === 1;

                  return (
                    <article
                      key={card.id}
                      id={card.id}
                      style={{ zIndex: index + 1 }}
                      className="stacking-visa-card relative rounded-[24px] bg-gradient-to-br from-white via-white to-[#EEF2FF]/75 border border-[#0B0958]/10 shadow-[0_24px_60px_rgba(11,9,88,0.11)] overflow-hidden"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                        <div
                          className={`lg:col-span-6 p-5 sm:p-10 lg:p-12 flex flex-col justify-between ${
                            imageRight ? "lg:order-1" : "lg:order-2"
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#E60000]">
                              {card.category} · {card.subclasses}
                            </p>

                            <h3 className="mt-2 sm:mt-3 text-xl sm:text-3xl font-extrabold tracking-tight text-[#0B0958] leading-snug">
                              {card.headline}
                            </h3>

                            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#0B0958]/75 leading-relaxed">
                              {card.summary}
                            </p>
                          </div>

                          <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setActiveVisaDetail(card)}
                              className="inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-bold pill-btn pill-btn-primary whitespace-nowrap"
                            >
                              More
                              <ArrowRight className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                scrollToContact(card.contactInterest)
                              }
                              className="inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-bold pill-btn pill-btn-outline whitespace-nowrap"
                            >
                              Contact Us
                            </button>
                          </div>
                        </div>

                        <div
                          className={`lg:col-span-6 relative h-[185px] sm:h-[260px] lg:h-auto lg:min-h-[380px] bg-gradient-to-br from-[#EEF2FF] to-[#DCE8FF] ${
                            imageRight ? "lg:order-2" : "lg:order-1"
                          }`}
                        >
                          {!failedImages[card.id] ? (
                            <img
                              src={card.image}
                              alt={card.imageAlt}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((previous) => ({
                                  ...previous,
                                  [card.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover lg:absolute lg:inset-0"
                            />
                          ) : (
                            <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center text-[#0B0958]">
                              <ShieldCheck className="h-10 w-10 text-[#E60000] mb-3" />
                              <p className="text-lg font-bold">
                                {card.category}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* WHY WORK WITH AVMCS */}
          <section
            id="why-avmcs"
            className="py-16 sm:py-24 bg-[radial-gradient(circle_at_top_right,_rgba(255,240,240,0.65),_transparent_45%),linear-gradient(180deg,_#FFFFFF_0%,_#F7F9FF_100%)]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="reveal-rise flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-2">
                    Trusted Representation
                  </p>

                  <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0958]">
                    Why work with AVMCS
                  </h2>
                </div>

                <a
                  href="tel:+917892284158"
                  className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold pill-btn pill-btn-red shadow-[0_14px_32px_rgba(230,0,0,0.24)] whitespace-nowrap self-start md:self-auto"
                >
                  <Phone className="h-4 w-4" />
                  Call 78922 84158
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {BENTO_ITEMS.map((item) => {
                  const cardTheme =
                    item.accent === "navy"
                      ? "bg-gradient-to-br from-[#090744] via-[#0B0958] to-[#2430A8] text-white"
                      : item.accent === "red"
                      ? "bg-gradient-to-br from-[#E60000] via-[#F22B22] to-[#FF5A4E] text-white"
                      : item.accent === "blush"
                      ? "bg-gradient-to-br from-[#FFE8E8] via-[#FFF0F0] to-white text-[#0B0958] border border-[#E60000]/15"
                      : "bg-gradient-to-br from-[#DCE8FF] via-[#EEF2FF] to-white text-[#0B0958] border border-[#2430A8]/12";

                  return (
                    <div
                      key={item.id}
                      className={`reveal-rise ${item.spanClass} rounded-[24px] p-8 shadow-[0_18px_45px_rgba(11,9,88,0.09)] flex flex-col justify-between min-h-[210px] transition-transform duration-300 hover:-translate-y-1 ${cardTheme}`}
                    >
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                          {item.title}
                        </h3>

                        <p
                          className={`mt-3 text-sm sm:text-base leading-relaxed ${
                            item.accent === "navy" || item.accent === "red"
                              ? "text-white/85"
                              : "text-[#0B0958]/75"
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>

                      {item.id === "location" && (
                        <div className="mt-6 pt-4 border-t border-[#0B0958]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#0B0958]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4 text-[#E60000]" />
                            95 Wigram St, Harris Park NSW 2150
                          </span>

                          <a
                            href="tel:+917892284158"
                            className="text-[#E60000] hover:underline"
                          >
                            Call 78922 84158
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section
            id="reviews"
            className="relative py-20 sm:py-28 bg-gradient-to-b from-[#DCE8FF] via-[#EEF2FF] to-white overflow-hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 360 120"
              className="cloud-drift-slow pointer-events-none absolute top-10 left-[4%] w-64 sm:w-80 text-white/80"
              fill="currentColor"
            >
              <path d="M84 95h192c24 0 44-18 44-41 0-21-16-38-37-40-9-20-30-34-54-34-28 0-52 19-59 45-6-3-13-5-21-5-24 0-43 19-43 43 0 2 0 4 .4 6C91 71 84 82 84 95z" />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 360 120"
              className="cloud-drift-fast pointer-events-none absolute bottom-10 right-[5%] w-72 sm:w-96 text-white/75"
              fill="currentColor"
            >
              <path d="M60 98h220c22 0 40-17 40-38 0-19-14-35-33-37-10-18-30-29-53-29-26 0-49 16-57 39-6-2-13-4-20-4-23 0-41 17-41 39 0 1 0 3 .3 5C72 75 60 85 60 98z" />
            </svg>

            <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
              <div className="reveal-rise rounded-[24px] bg-white/80 backdrop-blur-md p-8 sm:p-14 shadow-[0_24px_60px_rgba(11,9,88,0.09)] border border-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-5">
                  Client Words
                </p>

                <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0B0958] leading-[1.45]">
                  “Thank you very much!! We got the news we were waiting for
                  the last 3 years. We know that you also underwent a lot of
                  difficulties and we are sorry for that. Warm regards to you
                  and all your team members.”
                </blockquote>

                <p className="mt-7 text-base font-extrabold text-[#E60000]">
                  Seema Varghese
                </p>
              </div>
            </div>
          </section>

          {/* CONTACT FORM */}
          <section
            id="contact"
            className="py-16 sm:py-24 bg-gradient-to-b from-white via-[#EEF2FF] to-[#DCE8FF]/85"
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="reveal-rise mb-10 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-2">
                  Start Your Global Journey
                </p>

                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0958]">
                  Book a Migration &amp; Study Consultation
                </h2>
              </div>

              <div className="reveal-rise relative rounded-[24px] bg-white shadow-[0_32px_80px_rgba(11,9,88,0.16)] overflow-hidden border border-[#2430A8]/12">
                <div className="bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#0B0958] px-6 sm:px-10 py-5 text-white flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Plane className="h-5 w-5 text-[#FF5A4E]" />
                    <span className="text-sm font-extrabold tracking-wide uppercase">
                      AVMCS Global Boarding Pass
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-bold tracking-wider uppercase">
                    <span>From: {originCountry.trim() || "Your country"}</span>
                    <span aria-hidden="true" className="text-[#FF5A4E]">
                      →
                    </span>
                    <span>To: {destinationCountry || "Choose country"}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <form
                    onSubmit={handleBoardingSubmit}
                    noValidate
                    className="lg:col-span-8 p-6 sm:p-10 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="bp-country"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                        >
                          From (Your Country)
                        </label>

                        <input
                          id="bp-country"
                          type="text"
                          required
                          value={originCountry}
                          onChange={(event) =>
                            setOriginCountry(event.target.value)
                          }
                          placeholder="e.g. India, UK, Philippines"
                          className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bp-to"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                        >
                          To (Destination Country) *
                        </label>

                        <select
                          id="bp-to"
                          required
                          value={destinationCountry}
                          onChange={(event) =>
                            setDestinationCountry(event.target.value)
                          }
                          className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-semibold text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                        >
                          <option value="" disabled>
                            Select destination country...
                          </option>

                          {DESTINATION_COUNTRIES.map((country) => (
                            <option key={country.code} value={country.name}>
                              {country.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="bp-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                        >
                          Name
                        </label>

                        <input
                          id="bp-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(event) =>
                            setFullName(event.target.value)
                          }
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bp-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                        >
                          Phone
                        </label>

                        <input
                          id="bp-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          placeholder="+61 4XX XXX XXX"
                          className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="bp-email"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                        >
                          Email
                        </label>

                        <input
                          id="bp-email"
                          type="email"
                          required
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bp-pathway"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                        >
                          Visa Pathway
                        </label>

                        <select
                          id="bp-pathway"
                          value={visaTopic}
                          onChange={(event) =>
                            setVisaTopic(event.target.value)
                          }
                          className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                        >
                          <option>Global Student Visa</option>
                          <option>General Skilled Migration</option>
                          <option>Family &amp; Parent Visa</option>
                          <option>Spouse / Partner Visa</option>
                          <option>Business Skilled Migration</option>
                          <option>Employer Sponsored</option>
                          <option>Visa Extension &amp; Conversion</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="bp-message"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                      >
                        Message
                      </label>

                      <textarea
                        id="bp-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Share your study plans, occupation, current visa status, or questions..."
                        className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-bold text-[#E60000]">
                        {formError}
                      </p>
                    )}

                    {submittedStub && (
                      <div
                        role="status"
                        className="rounded-2xl bg-[#EEF2FF] border border-[#0B0958]/15 p-4 text-sm text-[#0B0958]"
                      >
                        <strong className="text-[#E60000]">
                          Demo Pass Issued ({submittedStub.refCode}):
                        </strong>{" "}
                        Thank you, {submittedStub.name}. Enquiry prepared for{" "}
                        <strong>{submittedStub.topic}</strong> (
                        {submittedStub.from} → {submittedStub.to}). This form is
                        a demo preview; call{" "}
                        <a
                          href="tel:+917892284158"
                          className="font-bold underline"
                        >
                          78922 84158
                        </a>{" "}
                        to speak with our team.
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-xs font-medium text-[#0B0958]/60">
                        Demo enquiry form · Direct phone line: 78922 84158
                      </span>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold pill-btn pill-btn-red shadow-[0_12px_28px_rgba(230,0,0,0.22)] whitespace-nowrap"
                      >
                        Submit
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>

                  {/* Boarding Pass Stub */}
                  <div className="lg:col-span-4 bg-gradient-to-b from-[#EEF2FF] to-[#DCE8FF]/65 border-t lg:border-t-0 lg:border-l-2 border-dashed border-[#0B0958]/20 p-6 sm:p-10 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">
                          Route
                        </p>

                        <p className="mt-1 text-xl font-extrabold text-[#0B0958]">
                          {originCountry.trim()
                            ? originCountry.trim().slice(0, 12)
                            : "INTL"}{" "}
                          →{" "}
                          {DESTINATION_COUNTRIES.find(
                            (country) => country.name === destinationCountry
                          )?.code || "WORLD"}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#0B0958]/10">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">
                            Pathway
                          </p>

                          <p className="mt-1 text-xs font-bold text-[#0B0958]">
                            {visaTopic}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">
                            RMA Reg
                          </p>

                          <p className="mt-1 text-xs font-bold text-[#E60000] tabular-nums">
                            9683692
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#0B0958]/10">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">
                          Hassan Office
                        </p>

                        <p className="mt-1 text-xs font-semibold text-[#0B0958]/80 leading-relaxed">
                          1st Floor, Sri Ranga Arcade, Tanvi-Trisha Circle, Ring
                          Rd, near Vishnu Udupi Hotel, Jaya Nagar, Hassan,
                          Karnataka 573202
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-[#0B0958]/10">
                      <div
                        aria-hidden="true"
                        className="h-10 w-full rounded bg-[repeating-linear-gradient(90deg,#0B0958_0px,#0B0958_3px,transparent_3px,transparent_6px,#0B0958_6px,#0B0958_7px,transparent_7px,transparent_11px)] opacity-85"
                      />

                      <p className="mt-2 text-[11px] font-mono tabular-nums text-[#0B0958]/60 text-center">
                        AVMCS-HASSAN-INDIA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <SiteFooter
        onNavigate={navigateTo}
        onOpenModal={(key) => setActiveInfoKey(key)}
      />

      {activeInfoKey && (
        <InfoModal
          title={INFO_MODALS[activeInfoKey].title}
          lead={INFO_MODALS[activeInfoKey].lead}
          items={INFO_MODALS[activeInfoKey].items}
          onClose={() => setActiveInfoKey(null)}
          onContact={() => scrollToContact()}
        />
      )}

      {activeVisaDetail && (
        <InfoModal
          title={activeVisaDetail.category}
          subclasses={activeVisaDetail.subclasses}
          lead={`${activeVisaDetail.headline} ${activeVisaDetail.summary}`}
          highlights={activeVisaDetail.highlights}
          onClose={() => setActiveVisaDetail(null)}
          onContact={() => scrollToContact(activeVisaDetail.contactInterest)}
        />
      )}
    </div>
  );
}
