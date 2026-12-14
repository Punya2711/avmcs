import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Compass,
  Globe2,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

import { DESTINATION_COUNTRIES } from "../data/avmcsData";

const ABOUT_WHY_ITEMS = [
  {
    id: "exp",
    title: "Highly Experienced",
    description:
      "AVMCS is among the most experienced migration and international study consultancies in Australia. Now in our 27th year, we have helped 1000’s of clients achieve their global education and immigration dreams.",
    accent: "navy" as const,
    spanClass: "md:col-span-2",
  },
  {
    id: "rate",
    title: "High success rate",
    description:
      "At AVMCS, we have a highly successful track record of visa applications due to our immigration expertise and attention to detail.",
    accent: "red" as const,
    spanClass: "md:col-span-1",
  },
  {
    id: "peace",
    title: "Peace of mind",
    description:
      "When you work with AVMCS, you have nearly 30 years of experience working for you. You can rest assured to receive professional and expert advice and guidance.",
    accent: "ice" as const,
    spanClass: "md:col-span-1",
  },
  {
    id: "registered",
    title: "Australian Registered Migration Advisors",
    description:
      "As Registered Migration Advisors our team at AVMCS is well versed in Australian and international immigration law, reputable and reliable.",
    accent: "blush" as const,
    spanClass: "md:col-span-1",
  },
  {
    id: "location",
    title: "Convenient Location",
    description:
      "AVMCS is located in Harris Park, just a few minutes walk from Parramatta Train station.",
    accent: "ice" as const,
    spanClass: "md:col-span-1",
  },
];

const ABOUT_DESTINATIONS = [
  "Australia",
  "New Zealand",
  "Canada",
  "UK · USA · Europe",
  "Established 1996",
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  // Get in Touch form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".about-hero-media", {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
        });
        gsap.set(".about-timeline-path", { strokeDashoffset: 0 });
      });

      const setupAboutAnimations = (isMobile: boolean) => {
        // 1. Hero kinetic entrance
        gsap.from(".about-hero-stagger", {
          opacity: 0,
          y: isMobile ? 18 : 28,
          stagger: 0.08,
          duration: isMobile ? 0.6 : 0.75,
          ease: "power3.out",
          clearProps: "transform",
        });

        // 2. Capsule / Framed office image expands into full-width architectural banner on scroll
        gsap.fromTo(
          ".about-hero-media",
          {
            clipPath: isMobile
              ? "inset(0% 18% 0% 18% round 999px)"
              : "inset(0% 24% 0% 24% round 999px)",
            scale: isMobile ? 0.94 : 0.96,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-hero-stage",
              start: isMobile ? "top 78%" : "top 68%",
              end: isMobile ? "bottom 54%" : "bottom 48%",
              scrub: 0.65,
            },
          }
        );

        // 3. Curved 1996 -> Present flight/heritage path draws itself
        const timelinePath = document.querySelector<SVGPathElement>(
          ".about-timeline-path"
        );
        if (timelinePath) {
          const len = timelinePath.getTotalLength();
          gsap.set(timelinePath, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
          gsap.to(timelinePath, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-hero-stage",
              start: isMobile ? "top 78%" : "top 72%",
              end: isMobile ? "bottom 52%" : "bottom 42%",
              scrub: 0.7,
            },
          });
        }

        // 4. Floating destination tags converge cleanly into a horizontal row
        const chipOffsets = isMobile
          ? [
              { x: -54, y: -96 },
              { x: 54, y: -88 },
              { x: -60, y: -42 },
              { x: 60, y: -32 },
              { x: 0, y: -120 },
            ]
          : [
              { x: -210, y: -150 },
              { x: 220, y: -140 },
              { x: -240, y: -45 },
              { x: 230, y: -35 },
              { x: 0, y: -185 },
            ];
        gsap.utils
          .toArray<HTMLElement>(".about-dest-chip")
          .forEach((chip, idx) => {
            const offset = chipOffsets[idx % chipOffsets.length];
            gsap.fromTo(
              chip,
              { x: offset.x, y: offset.y, opacity: 0.9 },
              {
                x: 0,
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: ".about-hero-stage",
                  start: isMobile ? "top 76%" : "top 65%",
                  end: isMobile ? "bottom 54%" : "bottom 45%",
                  scrub: 0.6,
                },
              }
            );
          });

        // 5. Tilted back layers fan subtly behind Sanjay Deshwal leadership card on scroll
        gsap.fromTo(
          ".sanjay-layer-red",
          { rotate: 0, x: 0 },
          {
            rotate: isMobile ? -1.8 : -2.4,
            x: isMobile ? -3 : -6,
            ease: "none",
            scrollTrigger: {
              trigger: ".sanjay-card-wrap",
              start: "top 82%",
              end: "bottom 38%",
              scrub: 0.8,
            },
          }
        );
        gsap.fromTo(
          ".sanjay-layer-blue",
          { rotate: 0, x: 0 },
          {
            rotate: isMobile ? 1.6 : 2.2,
            x: isMobile ? 3 : 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".sanjay-card-wrap",
              start: "top 82%",
              end: "bottom 38%",
              scrub: 0.8,
            },
          }
        );

        // 6. Narrative chapter cards illuminate/stagger on scroll
        gsap.utils
          .toArray<HTMLElement>(".story-chapter")
          .forEach((chapter, idx) => {
            gsap.from(chapter, {
              opacity: 0,
              x: idx % 2 === 0 ? (isMobile ? 16 : 32) : isMobile ? -14 : -24,
              y: isMobile ? 18 : 22,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: chapter,
                start: "top 88%",
                once: true,
              },
            });
          });

        // 7. Drifting clouds on Testimonial section
        gsap.to(".about-cloud-slow", {
          x: isMobile ? 34 : 64,
          ease: "none",
          scrollTrigger: {
            trigger: "#about-reviews",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".about-cloud-fast", {
          x: isMobile ? -38 : -72,
          ease: "none",
          scrollTrigger: {
            trigger: "#about-reviews",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        // 8. Footer airplane fly-across (matches Home page)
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

        // 9. Fade-and-rise reveals + stat count-up
        gsap.utils.toArray<HTMLElement>(".about-rise").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: isMobile ? 20 : 26,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>(".about-count").forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || "";
          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration: 1.35,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.val)}${suffix}`;
            },
          });
        });
      };

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () =>
        setupAboutAnimations(false)
      );
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () =>
        setupAboutAnimations(true)
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleGetInTouchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!destinationCountry) {
      setFormError("Please choose a destination country from the list.");
      return;
    }
    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setFormError("Please fill in your name, phone, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setSubmittedRef(`AV-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div ref={pageRef} className="bg-white text-[#0B0958]">
      {/* 1. ABOUT US KINETIC HERO */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 bg-gradient-to-b from-[#DCE8FF] via-[#EEF2FF]/70 to-white overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="about-hero-stagger flex items-center justify-center mb-6">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#0B0958] shadow-sm border border-[#0B0958]/10 hover:text-[#E60000] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>
          </div>

          <div className="mx-auto max-w-4xl text-center">
            <p className="about-hero-stagger text-xs sm:text-sm font-bold tracking-wider uppercase text-[#E60000] mb-4">
              Established in 1996 · Sydney · Parramatta · Delhi
            </p>
            <h1 className="about-hero-stagger text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#0B0958] leading-[1.08]">
              About Australian Visa &amp; Migration Consultancy Services
            </h1>
            <p className="about-hero-stagger mt-6 mx-auto max-w-3xl text-base sm:text-xl font-medium text-[#0B0958]/80 leading-relaxed">
              Australian Visa &amp; Migration Consultancy Services specialises in temporary and permanent residency visa applications onshore and offshore for Australia, New Zealand and Canada.
            </p>

            <div className="about-hero-stagger mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="tel:0412462344"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold pill-btn pill-btn-red shadow-[0_12px_28px_rgba(230,0,0,0.2)] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                Call 0412 462 344
              </a>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("about-contact")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold pill-btn pill-btn-outline whitespace-nowrap"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Expanding Capsule Stage + Heritage Arc */}
          <div className="about-hero-stage relative mt-12 sm:mt-16">
            <svg
              viewBox="0 0 1200 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 sm:-top-8 left-1/2 -translate-x-1/2 w-[112%] max-w-none h-[240px] sm:h-[320px] z-0 opacity-80"
            >
              <path
                className="about-timeline-path"
                d="M 50 250 C 290 30, 560 270, 820 100 C 970 15, 1080 85, 1160 45"
                stroke="#2430A8"
                strokeOpacity="0.45"
                strokeWidth="3"
                strokeDasharray="10 10"
                strokeLinecap="round"
              />
              <circle cx="50" cy="250" r="6" fill="#E60000" />
              <circle cx="1160" cy="45" r="6" fill="#0B0958" />
            </svg>

            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="about-hero-media relative h-[300px] sm:h-[400px] lg:h-[460px] w-full overflow-hidden rounded-[24px] shadow-[0_28px_70px_rgba(11,9,88,0.18)] bg-gradient-to-br from-[#0B0958] to-[#2430A8]">
                {!imageFailed ? (
                  <img
                    src="/src/assets/images/visa_skilled_migration_1797055574820.jpg"
                    alt="AVMCS migration team collaborating inside a Sydney CBD office overlooking Sydney Harbour"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center text-white p-8 text-center">
                    <Globe2 className="h-12 w-12 mb-3 text-[#EEF2FF]" />
                    <p className="text-xl font-bold">
                      Established 1996 · Australia, NZ &amp; Canada
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0958]/70 via-[#0B0958]/15 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-white pointer-events-none">
                  <span className="text-xs sm:text-sm font-bold tracking-wide">
                    Established 1996 · 27th Year of Migration Practice
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white/90">
                    RMA Number: 9683692
                  </span>
                </div>
              </div>
            </div>

            {/* Converging Destination & Heritage Chips */}
            <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3">
              {ABOUT_DESTINATIONS.map((label) => (
                <span
                  key={label}
                  className="about-dest-chip inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B0958] shadow-[0_10px_28px_rgba(11,9,88,0.09)] border border-[#0B0958]/10 whitespace-nowrap"
                >
                  <span className="h-5 w-5 rounded-full bg-[#EEF2FF] text-[#E60000] inline-flex items-center justify-center">
                    <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                  </span>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. LEADERSHIP & STORY (SANJAY DESHWAL + STACKED LAYER MOTIF) */}
      <section className="py-16 sm:py-24 bg-white overflow-x-clip">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Stacked Leadership Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="sanjay-card-wrap relative">
                <div
                  aria-hidden="true"
                  className="sanjay-layer-red absolute inset-0 rounded-[24px] bg-gradient-to-br from-[#E60000] to-[#FF5A4E] opacity-95"
                />
                <div
                  aria-hidden="true"
                  className="sanjay-layer-blue absolute inset-0 rounded-[24px] bg-gradient-to-br from-[#2430A8] to-[#4A58E8] opacity-90"
                />

                <div className="relative rounded-[24px] bg-gradient-to-br from-[#0B0958] via-[#0F126E] to-[#2430A8] p-8 sm:p-10 text-white shadow-[0_28px_70px_rgba(11,9,88,0.28)]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A4E]">
                    Principal Leadership
                  </p>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
                    Sanjay Deshwal
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-white/80">
                    Registered Migration Advisor · RMA 9683692
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-white/15">
                    <div>
                      <div
                        className="about-count text-3xl font-extrabold tabular-nums"
                        data-target="1996"
                        data-suffix=""
                      >
                        1996
                      </div>
                      <p className="mt-1 text-xs text-white/75">
                        Year Established
                      </p>
                    </div>
                    <div>
                      <div
                        className="about-count text-3xl font-extrabold tabular-nums"
                        data-target="27"
                        data-suffix="th Yr"
                      >
                        27th Yr
                      </div>
                      <p className="mt-1 text-xs text-white/75">
                        Migration Practice
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 rounded-2xl bg-white/10 p-4 border border-white/10 text-sm font-semibold text-white/95 leading-relaxed">
                    “At Australian Visa &amp; Migration Consultancy Services, you are in safe hands all the way.”
                  </div>
                </div>
              </div>
            </div>

            {/* Right Narrative Chapters */}
            <div className="lg:col-span-7 space-y-6">
              <article className="story-chapter rounded-[24px] bg-[#EEF2FF]/60 border border-[#0B0958]/10 p-8 sm:p-10">
                <div className="flex items-center gap-3 text-[#E60000] mb-4">
                  <Globe2 className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    01. Established in 1996
                  </span>
                </div>
                <p className="text-lg sm:text-xl font-bold text-[#0B0958] leading-relaxed">
                  Established in 1996, Australian Visa &amp; Migration Consultancy Services has successfully assisted thousands of individuals and families to achieve their goal and obtain permanent Residency or temporary visas in Australia, NZ and Canada.
                </p>
              </article>

              <article className="story-chapter rounded-[24px] bg-white border border-[#0B0958]/10 shadow-[0_18px_45px_rgba(11,9,88,0.07)] p-8 sm:p-10">
                <div className="flex items-center gap-3 text-[#2430A8] mb-4">
                  <Users className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    02. Experienced Leadership &amp; Dedicated Team
                  </span>
                </div>
                <p className="text-base sm:text-lg font-medium text-[#0B0958]/85 leading-relaxed">
                  Australian Visa &amp; Migration Consultancy Services is headed by{" "}
                  <strong className="font-extrabold text-[#0B0958]">
                    Sanjay Deshwal
                  </strong>
                  , an experienced professional who is always up to speed with the ever-changing immigration laws in Australia. Sanjay has a dedicated team of young professionals working on applications, many of them ex students who have got their PR Visa through Australian Visa &amp; Migration Consultancy Services.
                </p>
              </article>

              <article className="story-chapter rounded-[24px] bg-[#FFF0F0]/75 border border-[#E60000]/15 p-8 sm:p-10">
                <div className="flex items-center gap-3 text-[#E60000] mb-4">
                  <Award className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    03. Built on Trust &amp; Referrals
                  </span>
                </div>
                <p className="text-base sm:text-lg font-medium text-[#0B0958]/85 leading-relaxed">
                  We believe word-of-mouth to be our best publicity and an overwhelming majority of our business comes through referrals.
                </p>
                <p className="mt-4 text-lg sm:text-xl font-extrabold text-[#0B0958]">
                  At Australian Visa &amp; Migration Consultancy Services, you are in safe hands all the way.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY US / WHY YOU SHOULD WORK WITH AVMCS */}
      <section className="py-16 sm:py-24 bg-[#EEF2FF]/45">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="about-rise flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-2">
                Why us
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0958]">
                Why You Should Work With AVMCS
              </h2>
            </div>

            <a
              href="tel:0412462344"
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold pill-btn pill-btn-red shadow-[0_12px_28px_rgba(230,0,0,0.2)] whitespace-nowrap self-start md:self-auto"
            >
              <Phone className="h-4 w-4" />
              For more information Call 0412 462 344
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ABOUT_WHY_ITEMS.map((item) => {
              const cardTheme =
                item.accent === "navy"
                  ? "bg-gradient-to-br from-[#0B0958] to-[#2430A8] text-white"
                  : item.accent === "red"
                  ? "bg-gradient-to-br from-[#E60000] to-[#FF5A4E] text-white"
                  : item.accent === "blush"
                  ? "bg-gradient-to-br from-[#FFF0F0] to-white text-[#0B0958] border border-[#E60000]/15"
                  : "bg-white text-[#0B0958] border border-[#0B0958]/10";

              return (
                <div
                  key={item.id}
                  className={`about-rise ${item.spanClass} rounded-[24px] p-8 shadow-[0_16px_40px_rgba(11,9,88,0.07)] flex flex-col justify-between min-h-[220px] transition-transform duration-300 hover:-translate-y-1 ${cardTheme}`}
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
                        95 Wigram Street, Harris Park
                      </span>
                      <a
                        href="tel:0412462344"
                        className="text-[#E60000] hover:underline"
                      >
                        0412 462 344
                      </a>
                    </div>
                  )}

                  {item.id === "registered" && (
                    <div className="mt-6 pt-4 border-t border-[#0B0958]/10 flex items-center gap-2 text-xs font-bold text-[#0B0958]">
                      <ShieldCheck className="h-4 w-4 text-[#E60000]" />
                      RMA Number: 9683692
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS ON SKY GRADIENT WITH DRIFTING CLOUDS */}
      <section
        id="about-reviews"
        className="relative py-20 sm:py-28 bg-gradient-to-b from-[#DCE8FF] via-[#EEF2FF] to-white overflow-hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 360 120"
          className="about-cloud-slow pointer-events-none absolute top-10 left-[4%] w-64 sm:w-80 text-white/80"
          fill="currentColor"
        >
          <path d="M84 95h192c24 0 44-18 44-41 0-21-16-38-37-40-9-20-30-34-54-34-28 0-52 19-59 45-6-3-13-5-21-5-24 0-43 19-43 43 0 2 0 4 .4 6C91 71 84 82 84 95z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 360 120"
          className="about-cloud-fast pointer-events-none absolute bottom-10 right-[5%] w-72 sm:w-96 text-white/75"
          fill="currentColor"
        >
          <path d="M60 98h220c22 0 40-17 40-38 0-19-14-35-33-37-10-18-30-29-53-29-26 0-49 16-57 39-6-2-13-4-20-4-23 0-41 17-41 39 0 1 0 3 .3 5C72 75 60 85 60 98z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="about-rise rounded-[24px] bg-white/80 backdrop-blur-md p-8 sm:p-14 shadow-[0_24px_60px_rgba(11,9,88,0.09)] border border-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-5">
              Testimonials
            </p>
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0B0958] leading-[1.45]">
              “Thank you very much!! We got the news we were waiting for the last 3 years. We know that you also underwent a lot of difficulties and we are sorry for that. Warm Regards to you and all your team members”
            </blockquote>
            <p className="mt-7 text-base font-extrabold text-[#E60000]">
              Seema Varghese
            </p>
          </div>
        </div>
      </section>

      {/* 5. GET IN TOUCH (BOARDING PASS STYLED FORM) */}
      <section id="about-contact" className="py-16 sm:py-24 bg-[#EEF2FF]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="about-rise mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-2">
              Sydney · Parramatta · Delhi
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0958]">
              Get in Touch
            </h2>
          </div>

          <div className="about-rise relative rounded-[24px] bg-white shadow-[0_28px_70px_rgba(11,9,88,0.14)] overflow-hidden border border-[#0B0958]/10">
            <div className="bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#0B0958] px-6 sm:px-10 py-5 text-white flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Plane className="h-5 w-5 text-[#FF5A4E]" />
                <span className="text-sm font-extrabold tracking-wide uppercase">
                  AVMCS Consultation Desk
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold tracking-wider uppercase">
                <Compass className="h-4 w-4 text-[#FF5A4E]" />
                <span>Australia · New Zealand · Canada</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <form
                onSubmit={handleGetInTouchSubmit}
                noValidate
                className="lg:col-span-8 p-6 sm:p-10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="about-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="about-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="about-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="about-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0412 XXX XXX"
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="about-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="about-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="about-country"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Destination Country *
                    </label>
                    <select
                      id="about-country"
                      required
                      value={destinationCountry}
                      onChange={(e) => setDestinationCountry(e.target.value)}
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select a destination country...
                      </option>
                      {DESTINATION_COUNTRIES.map((country) => (
                        <option key={country.code} value={country.name}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="about-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="about-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your global study, skilled migration, or visa goals..."
                    className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-bold text-[#E60000]">
                    {formError}
                  </p>
                )}

                {submittedRef && (
                  <div
                    role="status"
                    className="rounded-2xl bg-[#EEF2FF] border border-[#0B0958]/15 p-4 text-sm text-[#0B0958]"
                  >
                    <strong className="text-[#E60000]">
                      Enquiry Prepared ({submittedRef}):
                    </strong>{" "}
                    Thank you, {name} ({destinationCountry}). For immediate consultation with Sanjay Deshwal and our team, call{" "}
                    <a href="tel:0412462344" className="font-bold underline">
                      0412 462 344
                    </a>
                    .
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs font-medium text-[#0B0958]/60">
                    For more information call 0412 462 344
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

              <div className="lg:col-span-4 bg-[#EEF2FF]/65 border-t lg:border-t-0 lg:border-l-2 border-dashed border-[#0B0958]/20 p-6 sm:p-10 flex flex-col justify-between">
                <div className="space-y-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">
                      Principal Advisor
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#0B0958]">
                      Sanjay Deshwal
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#0B0958]/10">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">
                      Sydney &amp; Delhi
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#0B0958] tabular-nums">
                      0412 462 344 · +61 2 9893 9606
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#0B0958] tabular-nums">
                      Delhi: +91 97739 65873
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#0B0958]/10">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">
                      Harris Park Office
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#0B0958]/80 leading-relaxed">
                      95 Wigram Street Harris Park, Sydney NSW 2150
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#0B0958]/10">
                  <div
                    aria-hidden="true"
                    className="h-10 w-full rounded bg-[repeating-linear-gradient(90deg,#0B0958_0px,#0B0958_3px,transparent_3px,transparent_6px,#0B0958_6px,#0B0958_7px,transparent_7px,transparent_11px)] opacity-85"
                  />
                  <p className="mt-2 text-[11px] font-mono tabular-nums text-[#0B0958]/60 text-center">
                    RMA-9683692 · EST-1996
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
