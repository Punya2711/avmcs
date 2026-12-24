import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Globe2,
  GraduationCap,
  Headphones,
  MessageSquare,
  PenTool,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { DESTINATION_COUNTRIES } from "../data/avmcsData";

gsap.registerPlugin(ScrollTrigger);

interface IELTSPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const BAND_SCORE_INSIGHTS: Record<
  string,
  {
    cefr: string;
    label: string;
    ausPoints: string;
    canadaClb: string;
    summary: string;
  }
> = {
  "5.5": {
    cefr: "B2 Lower",
    label: "Foundation / ELICOS",
    ausPoints: "0 PR pts (Vocational / Packaged Study)",
    canadaClb: "CLB 6",
    summary:
      "Qualifies for English pathway packages, select vocational diplomas, and UK Skilled Worker routes.",
  },
  "6.0": {
    cefr: "B2 Competent",
    label: "Competent English",
    ausPoints: "0 PR pts (Competent Baseline)",
    canadaClb: "CLB 7",
    summary:
      "Meets standard undergraduate entry worldwide and satisfies minimum Competent English for Australian skilled visas.",
  },
  "6.5": {
    cefr: "B2+ High",
    label: "University & 485 Standard",
    ausPoints: "0 PR pts (Meets Subclass 485)",
    canadaClb: "CLB 8",
    summary:
      "Accepted by most Master’s, MBA, and Bachelor’s programs across Australia, the UK, Canada, Ireland, and Europe.",
  },
  "7.0": {
    cefr: "C1 Proficient",
    label: "Proficient English",
    ausPoints: "+10 Migration Points",
    canadaClb: "CLB 9 (with 8.0 L)",
    summary:
      "Unlocks +10 Australian SkillSelect points and meets clinical/nursing, engineering, and postgraduate entry thresholds.",
  },
  "7.5": {
    cefr: "C1+ Strong",
    label: "Competitive Graduate",
    ausPoints: "+10 Migration Points",
    canadaClb: "CLB 9",
    summary:
      "Strong margin above university minimums for competitive health sciences, law, and top global business schools.",
  },
  "8.0": {
    cefr: "C1/C2 Superior",
    label: "Superior English",
    ausPoints: "+20 Maximum PR Points",
    canadaClb: "CLB 9–10",
    summary:
      "Achieving 8.0 in every band awards the maximum +20 English points for Australian Subclasses 189, 190 & 491.",
  },
  "8.5": {
    cefr: "C2 Very Good",
    label: "Top Percentile",
    ausPoints: "+20 Maximum PR Points",
    canadaClb: "CLB 10+ Max CRS",
    summary:
      "Maximises Express Entry CRS language points and satisfies even the strictest academic and teaching registrations.",
  },
  "9.0": {
    cefr: "C2 Expert",
    label: "Expert User",
    ausPoints: "+20 Maximum PR Points",
    canadaClb: "CLB 10+ Max CRS",
    summary:
      "Full command of English with complete fluency, precision, and comprehension across every academic or workplace context.",
  },
};

const IELTS_STATS = [
  {
    id: "band-scale",
    target: 9,
    decimals: 1,
    suffix: "",
    label: "Maximum Band Scale",
    detail: "Scored in precise 0.5 increments across all 4 modules",
    gradientClass: "from-[#0B0958] via-[#172085] to-[#2430A8] text-white",
  },
  {
    id: "validity",
    target: 2,
    decimals: 0,
    suffix: " Years",
    label: "Official Test Validity",
    detail: "Coordinated across university offers & visa lodgements",
    gradientClass: "from-[#E60000] via-[#F22B22] to-[#FF5A4E] text-white",
  },
  {
    id: "points",
    target: 20,
    decimals: 0,
    suffix: " Pts",
    label: "Skilled Migration Bonus",
    detail: "Band 8.0 in each component unlocks maximum PR points",
    gradientClass:
      "from-[#DCE8FF] via-[#EEF2FF] to-white text-[#0B0958] border border-[#2430A8]/15",
  },
  {
    id: "countries",
    target: 140,
    decimals: 0,
    suffix: "+",
    label: "Countries Worldwide",
    detail: "Recognised by 12,000+ universities, employers & authorities",
    gradientClass:
      "from-[#FFE4E4] via-[#FFF0F0] to-white text-[#0B0958] border border-[#E60000]/20",
  },
];

const WHY_NEEDED_CARDS = [
  {
    id: "admissions",
    num: "01",
    title: "Global University & College Admissions",
    description:
      "Universities across Australia, the UK, Canada, the USA, New Zealand, Ireland, Singapore, and Europe rely on IELTS Academic to confirm you can follow lectures, write essays, and thrive in English coursework.",
    badge: "Study Abroad",
    accent: "navy" as const,
  },
  {
    id: "pr-points",
    num: "02",
    title: "Boost Skilled Migration & PR Points",
    description:
      "For points-tested migration (such as Australia Subclasses 189, 190, 491 or Canada Express Entry), improving from Band 6.0 to Band 7.0 or 8.0 in each section adds 10 to 20 decisive points.",
    badge: "Skilled PR",
    accent: "red" as const,
  },
  {
    id: "work-licensing",
    num: "03",
    title: "Work Visas & Professional Licensing",
    description:
      "Regulated professions—including nursing, medicine, engineering, teaching, and accounting—often mandate specific IELTS band floors before granting registration or employer-sponsored visas.",
    badge: "Career Mobility",
    accent: "ice" as const,
  },
  {
    id: "visa-confidence",
    num: "04",
    title: "Stronger Visa & Genuine Student Proof",
    description:
      "Presenting a valid, competitive IELTS score strengthens Genuine Student (GS) narratives and demonstrates clear communication readiness to visa case officers.",
    badge: "Visa Readiness",
    accent: "blush" as const,
  },
];

const EXAM_MODULES = [
  {
    id: "listening",
    title: "Listening",
    duration: "30 mins",
    angle: 0,
    questions: "40 Questions · 4 Recordings",
    summary:
      "Covers social dialogues, campus discussions, and academic lectures across Australian, British, North American, and New Zealand accents.",
    tip: "Use the 30-second preview pauses to underline keywords and watch carefully for singular vs plural word limits.",
  },
  {
    id: "reading",
    title: "Reading",
    duration: "60 mins",
    angle: 90,
    questions: "40 Questions · 3 Passages",
    summary:
      "Academic uses analytical university texts; General Training focuses on workplace handbooks, notices, and everyday articles.",
    tip: "Cap Passages 1 and 2 at 18 minutes each so you protect 24 full minutes for the densest Passage 3.",
  },
  {
    id: "writing",
    title: "Writing",
    duration: "60 mins",
    angle: 180,
    questions: "Task 1 (150w) & Task 2 (250w)",
    summary:
      "Evaluates Task Achievement, Coherence, Vocabulary, and Grammar. Academic Task 1 explains charts/maps; General Task 1 writes a letter.",
    tip: "Spend 4 minutes outlining Task 2 first—it carries twice the marks of Task 1—and reserve 3 minutes to proofread.",
  },
  {
    id: "speaking",
    title: "Speaking",
    duration: "11–14 mins",
    angle: 270,
    questions: "3 Interactive Parts",
    summary:
      "Part 1 covers familiar daily questions, Part 2 is a 2-minute cue-card talk, and Part 3 explores deeper two-way abstract discussion.",
    tip: "Answer naturally in complete ideas with real examples rather than memorised sentences.",
  },
];

type BandGoalKey = "study" | "aus-pr" | "canada" | "work";

const BAND_GOAL_TABS: {
  key: BandGoalKey;
  label: string;
  headline: string;
  moduleRecommended: string;
  rows: {
    pathway: string;
    overall: string;
    minEach: string;
    fillRatio: number;
    note: string;
  }[];
}[] = [
  {
    key: "study",
    label: "Global Study Abroad",
    headline: "University & College Admission Targets Worldwide",
    moduleRecommended: "IELTS Academic",
    rows: [
      {
        pathway: "Diploma, Foundation & Vocational Colleges",
        overall: "5.5 – 6.0",
        minEach: "5.0 – 5.5",
        fillRatio: 0.65,
        note: "Direct entry or packaged ELICOS English options available",
      },
      {
        pathway: "Bachelor’s Degrees (Aus, UK, Canada, NZ, Europe)",
        overall: "6.0 – 6.5",
        minEach: "5.5 – 6.0",
        fillRatio: 0.72,
        note: "Standard entry across most international undergraduate faculties",
      },
      {
        pathway: "Master’s, MBA & Research Programs",
        overall: "6.5 – 7.0",
        minEach: "6.0 – 6.5",
        fillRatio: 0.8,
        note: "Top Group of Eight, Russell Group, and US/Canadian graduate schools",
      },
      {
        pathway: "Nursing, Medicine, Law & Teaching Degrees",
        overall: "7.0 – 7.5",
        minEach: "7.0",
        fillRatio: 0.88,
        note: "Higher clinical and registration communication thresholds",
      },
    ],
  },
  {
    key: "aus-pr",
    label: "Australia Skilled PR",
    headline: "Department of Home Affairs English Point Tiers",
    moduleRecommended: "IELTS General Training or Academic",
    rows: [
      {
        pathway: "Competent English (Baseline Eligibility)",
        overall: "6.0",
        minEach: "6.0 in all 4",
        fillRatio: 0.67,
        note: "0 migration points · Minimum baseline for Subclasses 189 / 190 / 491",
      },
      {
        pathway: "Proficient English (+10 Migration Points)",
        overall: "7.0+",
        minEach: "7.0 in all 4",
        fillRatio: 0.78,
        note: "+10 SkillSelect points · Significantly strengthens invitation odds",
      },
      {
        pathway: "Superior English (+20 Migration Points)",
        overall: "8.0+",
        minEach: "8.0 in all 4",
        fillRatio: 0.9,
        note: "+20 maximum SkillSelect points · Highly competitive for 189/190",
      },
      {
        pathway: "Temporary Graduate (Subclass 485)",
        overall: "6.5",
        minEach: "5.5 in all 4",
        fillRatio: 0.72,
        note: "Shorter 1-year validity rule applies for Subclass 485 applications",
      },
    ],
  },
  {
    key: "canada",
    label: "Canada & Express Entry",
    headline: "Canadian Language Benchmark (CLB) Conversion Targets",
    moduleRecommended: "General Training (PR) / Academic (Study)",
    rows: [
      {
        pathway: "Canadian Study Permit / University Direct",
        overall: "6.0 – 6.5",
        minEach: "6.0 in all 4",
        fillRatio: 0.72,
        note: "Preferred threshold for Canadian colleges & designated universities",
      },
      {
        pathway: "Federal Skilled Worker Minimum (CLB 7)",
        overall: "6.0+",
        minEach: "6.0 in all 4",
        fillRatio: 0.7,
        note: "Mandatory entry floor for Express Entry FSW profile eligibility",
      },
      {
        pathway: "Competitive CRS Boost (CLB 9)",
        overall: "7.5 – 8.0",
        minEach: "L: 8.0 · R/W/S: 7.0",
        fillRatio: 0.86,
        note: "Unlocks major Express Entry skill-transferability CRS bonuses",
      },
      {
        pathway: "Top Language Bracket (CLB 10+)",
        overall: "8.5+",
        minEach: "L: 8.5 · R: 8.0 · W/S: 7.5",
        fillRatio: 0.95,
        note: "Maximum English CRS score contribution",
      },
    ],
  },
  {
    key: "work",
    label: "Work & Employer Visas",
    headline: "Skilled Sponsorship & Global Professional Thresholds",
    moduleRecommended: "IELTS General Training / Academic (per licensing body)",
    rows: [
      {
        pathway: "UK Skilled Worker & Health Visa (CEFR B1–B2)",
        overall: "4.5 – 5.5+",
        minEach: "4.0 – 5.5",
        fillRatio: 0.62,
        note: "Requires IELTS for UKVI from an approved Secure English Test centre",
      },
      {
        pathway: "Australia Skills in Demand (Subclass 482)",
        overall: "5.0",
        minEach: "5.0 in all 4",
        fillRatio: 0.6,
        note: "Check occupation exemptions & labour agreement concessions",
      },
      {
        pathway: "Engineering & ICT Skills Assessment",
        overall: "6.0",
        minEach: "6.0 in all 4",
        fillRatio: 0.68,
        note: "Required by assessing bodies such as Engineers Australia",
      },
      {
        pathway: "Registered Nursing & Healthcare Licensing",
        overall: "7.0",
        minEach: "7.0 (6.5 W option)",
        fillRatio: 0.84,
        note: "Check AHPRA / NMC / regulatory sitting combination rules",
      },
    ],
  },
];

const PREP_ROADMAP = [
  {
    step: "01",
    title: "Select Academic vs General Training",
    body: "Book IELTS Academic for international university offers or professional licensing, or IELTS General Training for PR points and skilled work permits.",
  },
  {
    step: "02",
    title: "Verify Per-Section Minimums Early",
    body: "Always confirm individual module floors (such as 7.0 in every section, not just 7.0 overall) so a single 6.5 doesn't block an invitation.",
  },
  {
    step: "03",
    title: "Use Computer Delivery & One Skill Retake",
    body: "Computer-delivered IELTS publishes scores in 1–5 days and allows One Skill Retake in eligible centres if just one module needs a boost.",
  },
  {
    step: "04",
    title: "Sync Score Validity With Visa Lodgement",
    body: "Authorities check score validity at invitation or lodgement (2 years for most visas, 1 year for Australia 485). AVMCS maps your test dates around intake deadlines.",
  },
];

const MODULE_ICONS: Record<string, React.ReactNode> = {
  listening: <Headphones className="h-5 w-5" />,
  reading: <BookOpen className="h-5 w-5" />,
  writing: <PenTool className="h-5 w-5" />,
  speaking: <MessageSquare className="h-5 w-5" />,
};

const SLIDER_BANDS = ["5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5", "9.0"];

export const IELTSPage: React.FC<IELTSPageProps> = ({ onNavigateHome }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const [testType, setTestType] = useState<"academic" | "general">("academic");
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [modulePaused, setModulePaused] = useState(false);
  const [activeBandGoal, setActiveBandGoal] = useState<BandGoalKey>("study");
  const [selectedBandIdx, setSelectedBandIdx] = useState<number>(3); // Default Band 7.0

  // Consultation form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("");
  const [targetTest, setTargetTest] = useState("IELTS Academic (Study Abroad)");
  const [targetBand, setTargetBand] = useState("Band 7.0+ (University / PR Points)");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeBandValue = SLIDER_BANDS[selectedBandIdx];
  const activeBandDetail = BAND_SCORE_INSIGHTS[activeBandValue];

  // Auto-rotate 4 exam modules unless paused
  useEffect(() => {
    if (modulePaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveModuleIndex((prev) => (prev + 1) % EXAM_MODULES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [modulePaused]);

  // Animate orbital dial needle smoothly when activeModuleIndex changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targetAngle = EXAM_MODULES[activeModuleIndex].angle;
    gsap.to(".ielts-dial-needle", {
      rotation: targetAngle,
      duration: 0.7,
      ease: "back.out(1.4)",
      transformOrigin: "50% 50%",
    });
  }, [activeModuleIndex]);

  // Animate band meter bars smoothly whenever goal tab changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ielts-band-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [activeBandGoal]);

  // Original IELTS Kinetic Animations (Distinct from Home Page, runs on both Desktop & Phone)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".ielts-tilt-card", {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
        });
        gsap.set(".ielts-gauge-arc", { strokeDashoffset: 36 });
        gsap.set(".ielts-spine-progress", { scaleY: 1 });
      });

      const setupIeltsAnimations = (isMobile: boolean) => {
        // 1. Kinetic Headline Curtain Mask Reveal
        gsap.from(".ielts-mask-reveal", {
          clipPath: "inset(0% 0% 100% 0%)",
          y: isMobile ? 20 : 32,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power4.out",
          clearProps: "clipPath,transform",
        });

        // 2. Live Audio Listening Equalizer Wave Bars gentle continuous pulse
        gsap.utils.toArray<HTMLElement>(".ielts-wave-bar").forEach((bar, i) => {
          gsap.to(bar, {
            scaleY: 0.35 + ((i * 19) % 65) / 100,
            duration: 0.55 + (i % 4) * 0.14,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.06,
            transformOrigin: "50% 100%",
          });
        });

        // 3. Band 9.0 Gauge Ring Sweep Animation on Load
        const gauge = document.querySelector<SVGCircleElement>(".ielts-gauge-arc");
        if (gauge) {
          const circum = 2 * Math.PI * 52;
          gsap.set(gauge, {
            strokeDasharray: circum,
            strokeDashoffset: circum,
          });
          gsap.to(gauge, {
            strokeDashoffset: circum * 0.11, // ~8.0 / 9.0 sweep
            duration: 1.5,
            ease: "power3.out",
            delay: 0.25,
          });
        }

        // 4. Hero 3D Perspective Tilt-to-Flat Scroll Choreography (Replaces Hero Capsule)
        gsap.fromTo(
          ".ielts-tilt-card",
          {
            transformPerspective: 1200,
            rotateX: isMobile ? 10 : 14,
            rotateY: isMobile ? -4 : -7,
            scale: isMobile ? 0.93 : 0.91,
            y: isMobile ? 18 : 28,
          },
          {
            transformPerspective: 1200,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".ielts-hero-stage",
              start: isMobile ? "top 82%" : "top 72%",
              end: isMobile ? "bottom 55%" : "bottom 48%",
              scrub: 0.65,
            },
          }
        );

        // 5. Floating Score Orbit Badges subtle depth parallax
        gsap.utils.toArray<HTMLElement>(".ielts-score-badge").forEach((badge, idx) => {
          const dir = idx % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            badge,
            { y: dir * (isMobile ? 14 : 26), rotate: dir * -3 },
            {
              y: dir * (isMobile ? -14 : -26),
              rotate: dir * 2,
              ease: "none",
              scrollTrigger: {
                trigger: ".ielts-hero-stage",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        });

        // 6. 3D Flip-Up Stat Cards + Count-Up Numbers
        gsap.utils.toArray<HTMLElement>(".ielts-stat-flip").forEach((card, idx) => {
          gsap.from(card, {
            transformPerspective: 900,
            rotateX: isMobile ? 18 : 26,
            y: 28,
            opacity: 0,
            duration: 0.7,
            delay: isMobile ? 0 : idx * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>(".ielts-count").forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const decimals = Number(el.dataset.decimals || 0);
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
              const formatted =
                decimals > 0
                  ? counter.val.toFixed(decimals)
                  : `${Math.round(counter.val)}`;
              el.textContent = `${formatted}${suffix}`;
            },
          });
        });

        // 7. Why-Needed Cards Unfold Entrance + Vertical Rail Fill
        gsap.fromTo(
          ".ielts-why-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: {
              trigger: ".ielts-why-grid",
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>(".ielts-why-card").forEach((card, idx) => {
          gsap.from(card, {
            opacity: 0,
            scale: 0.92,
            skewY: idx % 2 === 0 ? 1.5 : -1.5,
            y: isMobile ? 22 : 30,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 8. Orbital Clock Showcase Slow Ambient Ring Rotation on Scroll
        gsap.to(".ielts-clock-outer", {
          rotation: 120,
          ease: "none",
          transformOrigin: "50% 50%",
          scrollTrigger: {
            trigger: "#ielts-format",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        // 9. Prep Roadmap Vertical Spine Draw + Step Node Pop
        gsap.fromTo(
          ".ielts-spine-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: {
              trigger: ".ielts-roadmap-wrap",
              start: "top 78%",
              end: "bottom 68%",
              scrub: 0.65,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>(".ielts-roadmap-card").forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            y: isMobile ? 22 : 28,
            scale: 0.96,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 10. Acoustic Pulse Rings behind Testimonial (Replaces Drifting Clouds)
        gsap.to(".ielts-acoustic-ring", {
          scale: 1.18,
          opacity: 0.15,
          duration: 2.2,
          stagger: 0.55,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // 11. General crisp scroll reveals
        gsap.utils.toArray<HTMLElement>(".ielts-rise").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: isMobile ? 18 : 24,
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

        // 12. Shared footer airplane glide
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
      };

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () =>
        setupIeltsAnimations(false)
      );
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () =>
        setupIeltsAnimations(true)
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleIeltsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!destinationCountry) {
      setFormError("Please select your destination country from the list.");
      return;
    }

    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setFormError("Please complete all enquiry fields so our team can assist you.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setSubmittedRef(`AV-IELTS-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div ref={pageRef} className="bg-white text-[#0B0958]">
      {/* 1. ARCHITECTURAL BAND-GAUGE & 3D TILT HERO (UNIQUE TO IELTS) */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 bg-[radial-gradient(circle_at_15%_18%,_rgba(36,48,168,0.14),_transparent_45%),radial-gradient(circle_at_88%_22%,_rgba(230,0,0,0.12),_transparent_42%),linear-gradient(180deg,_#E6EDFF_0%,_#F5F7FF_55%,_#FFFFFF_100%)] overflow-x-clip">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="ielts-mask-reveal flex items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0B0958] shadow-sm border border-[#0B0958]/10 hover:text-[#E60000] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>

            {/* Live Equalizer Listening Strip */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 border border-[#0B0958]/10 shadow-sm"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2430A8]">
                IELTS Audio &amp; Band Track
              </span>
              <div className="flex items-end gap-1 h-4">
                {[0.6, 1, 0.45, 0.85, 0.55, 0.95, 0.5].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${Math.round(h * 16)}px` }}
                    className="ielts-wave-bar w-1 rounded-full bg-gradient-to-t from-[#0B0958] to-[#E60000]"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy + Action */}
            <div className="lg:col-span-7 space-y-5">
              <p className="ielts-mask-reveal text-xs sm:text-sm font-bold tracking-wider uppercase text-[#E60000]">
                Global English Proficiency · Study Abroad &amp; Skilled Migration
              </p>
              <h1 className="ielts-mask-reveal text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#E60000] bg-clip-text text-transparent">
                Master Your IELTS Band Score for Global Pathways
              </h1>
              <p className="ielts-mask-reveal text-base sm:text-lg text-[#0B0958]/80 leading-relaxed max-w-2xl">
                The International English Language Testing System (IELTS) is accepted by over 12,000 universities, immigration authorities, and employers worldwide. Discover why it is needed, compare Academic vs General Training, and calculate the band score required for your destination.
              </p>

              <div className="ielts-mask-reveal flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("ielts-bands")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold pill-btn pill-btn-primary shadow-[0_14px_32px_rgba(11,9,88,0.22)] whitespace-nowrap"
                >
                  Interactive Band Calculator
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("ielts-contact")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold pill-btn pill-btn-outline whitespace-nowrap"
                >
                  Book IELTS Advice
                </button>
              </div>
            </div>

            {/* Right Animated Band 9.0 Gauge Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-[28px] bg-gradient-to-br from-[#0B0958] via-[#151D7A] to-[#2430A8] p-7 sm:p-8 text-white shadow-[0_28px_70px_rgba(11,9,88,0.26)] ring-1 ring-white/15 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none -top-16 -right-16 absolute h-48 w-48 rounded-full bg-[#FF5A4E]/25 blur-2xl"
                />
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A4E]">
                      PR &amp; Admissions Benchmark
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold">
                      9-Band Target Gauge
                    </h2>
                  </div>
                  <div className="relative h-28 w-28 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="10"
                      />
                      <circle
                        className="ielts-gauge-arc"
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="url(#bandGrad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="bandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#FF5A4E" />
                          <stop offset="100%" stopColor="#FFFFFF" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-extrabold tabular-nums">8.0</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                        Superior
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-6 grid grid-cols-4 gap-2 text-center">
                  {[
                    { k: "L", name: "Listen", val: "8.5" },
                    { k: "R", name: "Read", val: "8.0" },
                    { k: "W", name: "Write", val: "7.5" },
                    { k: "S", name: "Speak", val: "8.0" },
                  ].map((s) => (
                    <div
                      key={s.k}
                      className="rounded-xl bg-white/10 border border-white/10 py-2.5 px-1"
                    >
                      <span className="block text-[10px] font-bold uppercase text-white/70">
                        {s.name}
                      </span>
                      <span className="mt-0.5 block text-base font-extrabold text-white tabular-nums">
                        {s.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3D Perspective Tilt Showcase Image + Orbiting Score Badges */}
          <div className="ielts-hero-stage relative mt-14 sm:mt-16">
            {/* Orbiting Parallax Score Badges */}
            <div
              aria-hidden="true"
              className="ielts-score-badge absolute -top-4 left-2 sm:left-8 z-20 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-[0_14px_34px_rgba(11,9,88,0.14)] border border-[#0B0958]/10 flex items-center gap-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#E60000]" />
              <span className="text-xs font-extrabold text-[#0B0958]">
                IELTS Academic · Study Worldwide
              </span>
            </div>
            <div
              aria-hidden="true"
              className="ielts-score-badge absolute -bottom-4 right-2 sm:right-8 z-20 rounded-2xl bg-gradient-to-r from-[#0B0958] to-[#2430A8] px-4 py-2.5 shadow-[0_14px_34px_rgba(11,9,88,0.24)] text-white flex items-center gap-2.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A4E]" />
              <span className="text-xs font-extrabold">
                +20 Skilled Migration Points Ready
              </span>
            </div>

            <div className="ielts-tilt-card relative z-10 h-[270px] sm:h-[380px] lg:h-[440px] w-full overflow-hidden rounded-[24px] shadow-[0_32px_80px_rgba(11,9,88,0.2)] ring-1 ring-[#0B0958]/10 bg-gradient-to-br from-[#0B0958] to-[#2430A8]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/visa_student_campus_1797055578087.jpg"
                  alt="International university students preparing for IELTS and study abroad"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center text-white p-8 text-center">
                  <GraduationCap className="h-12 w-12 mb-3 text-[#EEF2FF]" />
                  <p className="text-xl font-bold">
                    IELTS Academic &amp; General Training
                  </p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0958]/75 via-[#0B0958]/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-white pointer-events-none">
                <span className="text-xs sm:text-sm font-bold tracking-wide">
                  Australia · Canada · UK · USA · New Zealand · Europe
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white/95">
                  One Skill Retake &amp; Computer-Delivered Results in 1–5 Days
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3D FLIP-IN STATS + VERTICAL PROGRESS RAIL "WHY IELTS IS NEEDED" */}
      <section
        id="ielts-why"
        className="py-16 sm:py-24 bg-[radial-gradient(circle_at_bottom_right,_rgba(238,242,255,0.85),_transparent_50%),linear-gradient(180deg,_#FFFFFF_0%,_#F7F9FF_100%)]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* 4 3D Flip-Up Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IELTS_STATS.map((stat) => (
              <div
                key={stat.id}
                className={`ielts-stat-flip relative overflow-hidden rounded-[24px] bg-gradient-to-br ${stat.gradientClass} p-7 shadow-[0_20px_48px_rgba(11,9,88,0.1)] flex flex-col justify-between min-h-[190px]`}
              >
                <div
                  className="ielts-count text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums"
                  data-target={stat.target}
                  data-decimals={stat.decimals}
                  data-suffix={stat.suffix}
                >
                  {stat.decimals > 0
                    ? stat.target.toFixed(stat.decimals)
                    : stat.target}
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

          {/* Why IELTS Is Needed with Scroll-Filling Progress Rail */}
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#E60000]">
                Why IELTS Matters
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0958] leading-[1.15]">
                Why do universities and visa authorities require IELTS?
              </h2>
              <p className="text-base text-[#0B0958]/75 leading-relaxed">
                Whether you are applying for a Bachelor’s degree in London, skilled PR in Sydney, Express Entry in Toronto, or healthcare registration overseas, IELTS translates your real-world English fluency into an internationally verified band score.
              </p>

              {/* Vertical Progress Rail */}
              <div className="flex items-stretch gap-4 pt-2">
                <div className="relative w-1.5 rounded-full bg-[#0B0958]/10 overflow-hidden shrink-0">
                  <div className="ielts-why-rail-fill absolute inset-0 rounded-full bg-gradient-to-b from-[#E60000] via-[#2430A8] to-[#0B0958]" />
                </div>
                <div className="space-y-2 py-1 text-xs font-bold text-[#0B0958]/75">
                  <p>01 · Global University Offers &amp; Scholarships</p>
                  <p>02 · +10 to +20 Skilled Migration Points</p>
                  <p>03 · Employer &amp; Healthcare Registration</p>
                  <p>04 · Genuine Student (GS) Readiness</p>
                </div>
              </div>
            </div>

            <div className="ielts-why-grid lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_NEEDED_CARDS.map((card) => {
                const theme =
                  card.accent === "navy"
                    ? "bg-gradient-to-br from-[#090744] via-[#0B0958] to-[#2430A8] text-white"
                    : card.accent === "red"
                    ? "bg-gradient-to-br from-[#E60000] via-[#F22B22] to-[#FF5A4E] text-white"
                    : card.accent === "blush"
                    ? "bg-gradient-to-br from-[#FFE8E8] via-[#FFF0F0] to-white text-[#0B0958] border border-[#E60000]/15"
                    : "bg-gradient-to-br from-[#DCE8FF] via-[#EEF2FF] to-white text-[#0B0958] border border-[#2430A8]/12";

                return (
                  <div
                    key={card.id}
                    className={`ielts-why-card rounded-[24px] p-7 shadow-[0_18px_45px_rgba(11,9,88,0.08)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${theme}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            card.accent === "navy" || card.accent === "red"
                              ? "text-white/80"
                              : "text-[#E60000]"
                          }`}
                        >
                          {card.badge}
                        </span>
                        <span className="text-xs font-extrabold opacity-55 tabular-nums">
                          {card.num}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
                        {card.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          card.accent === "navy" || card.accent === "red"
                            ? "text-white/85"
                            : "text-[#0B0958]/75"
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ORBITAL EXAM DIAL & 4-SKILL QUADRANT BREAKDOWN (REPLACES STACKED LAYERS) */}
      <section
        id="ielts-format"
        className="py-16 sm:py-24 bg-gradient-to-br from-[#080642] via-[#0B0958] to-[#1D2892] text-white relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#2430A8]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#E60000]/20 blur-3xl"
        />

        <div
          className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
          onMouseEnter={() => setModulePaused(true)}
          onMouseLeave={() => setModulePaused(false)}
        >
          <div className="ielts-rise flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A4E] mb-2">
                2 Hours 45 Minutes · 4 Exam Components
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
                Interactive Exam Clock &amp; Module Breakdown
              </h2>
            </div>

            {/* Academic vs General Training Switcher */}
            <div className="inline-flex rounded-full bg-white/10 p-1.5 border border-white/15 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setTestType("academic")}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all ${
                  testType === "academic"
                    ? "bg-white text-[#0B0958] shadow-md"
                    : "text-white/80 hover:text-white"
                }`}
              >
                IELTS Academic
              </button>
              <button
                type="button"
                onClick={() => setTestType("general")}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all ${
                  testType === "general"
                    ? "bg-[#E60000] text-white shadow-md"
                    : "text-white/80 hover:text-white"
                }`}
              >
                IELTS General Training
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Orbital Clock Dial */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative h-64 w-64 sm:h-72 sm:w-72 flex items-center justify-center">
                {/* Rotating dashed outer ring on scroll */}
                <svg
                  viewBox="0 0 260 260"
                  className="ielts-clock-outer absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="118"
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="2"
                    strokeDasharray="6 10"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="94"
                    fill="none"
                    stroke="rgba(255,90,78,0.4)"
                    strokeWidth="2"
                  />
                </svg>

                {/* Dynamic Pointer Needle */}
                <svg
                  viewBox="0 0 260 260"
                  className="ielts-dial-needle absolute inset-0 h-full w-full pointer-events-none"
                >
                  <line
                    x1="130"
                    y1="130"
                    x2="130"
                    y2="24"
                    stroke="#FF5A4E"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="130" cy="24" r="6" fill="#FFFFFF" />
                  <circle cx="130" cy="130" r="8" fill="#FF5A4E" />
                </svg>

                {/* Center Readout */}
                <div className="relative z-10 h-36 w-36 rounded-full bg-[#07053B]/90 border border-white/20 backdrop-blur-md flex flex-col items-center justify-center text-center p-4 shadow-2xl">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A4E]">
                    Module 0{activeModuleIndex + 1}
                  </span>
                  <span className="mt-1 text-xl font-extrabold text-white">
                    {EXAM_MODULES[activeModuleIndex].title}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-white/80">
                    <Clock className="h-3 w-3" />
                    {EXAM_MODULES[activeModuleIndex].duration}
                  </span>
                </div>
              </div>

              <div className="mt-6 w-full rounded-2xl bg-white/10 border border-white/15 p-5 text-sm text-white/90 leading-relaxed">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A4E] mb-1.5">
                  {testType === "academic"
                    ? "Academic Module Focus"
                    : "General Training Module Focus"}
                </p>
                {testType === "academic"
                  ? "Designed for undergraduate, postgraduate, and research admissions worldwide plus healthcare & engineering licensing. Uses analytical reading passages and Task 1 data charts."
                  : "Focused on everyday social and workplace English—widely accepted for Australian PR pathways, Canada Express Entry, and skilled work visas."}
              </div>
            </div>

            {/* Right Interactive 4-Quadrant Grid + Active Tip */}
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXAM_MODULES.map((mod, idx) => {
                  const isActive = idx === activeModuleIndex;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setModulePaused(true);
                        setActiveModuleIndex(idx);
                      }}
                      className={`rounded-2xl p-5 text-left transition-all duration-300 border ${
                        isActive
                          ? "bg-white text-[#0B0958] border-white shadow-[0_20px_48px_rgba(0,0,0,0.28)] scale-[1.01]"
                          : "bg-white/10 text-white border-white/15 hover:bg-white/18"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span
                          className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                            isActive
                              ? "bg-gradient-to-br from-[#E60000] to-[#FF5A4E] text-white"
                              : "bg-white/15 text-white"
                          }`}
                        >
                          {MODULE_ICONS[mod.id]}
                        </span>
                        <span
                          className={`text-xs font-bold tabular-nums ${
                            isActive ? "text-[#E60000]" : "text-white/75"
                          }`}
                        >
                          {mod.duration}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold">{mod.title}</h3>
                      <p
                        className={`mt-1 text-xs font-semibold ${
                          isActive ? "text-[#2430A8]" : "text-white/70"
                        }`}
                      >
                        {mod.questions}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-6 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A4E]">
                  {EXAM_MODULES[activeModuleIndex].title} Strategy &amp; Format
                </p>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {EXAM_MODULES[activeModuleIndex].summary}
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#EEF2FF] pt-1">
                  Advisor Tip: {EXAM_MODULES[activeModuleIndex].tip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BAND SIMULATOR SLIDER + COUNTRY REQUIREMENT METERS */}
      <section
        id="ielts-bands"
        className="py-16 sm:py-24 bg-gradient-to-b from-[#EEF2FF]/75 via-[#F7F9FF] to-white"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="ielts-rise text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-2">
              Interactive Band Simulator &amp; Country Guide
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0958]">
              Explore What Your Band Score Unlocks
            </h2>
          </div>

          {/* Interactive Band Score Slider Card */}
          <div className="ielts-rise mt-10 rounded-[24px] bg-white p-6 sm:p-10 shadow-[0_24px_60px_rgba(11,9,88,0.1)] border border-[#0B0958]/10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#0B0958]/10">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2430A8]">
                  <SlidersHorizontal className="h-4 w-4 text-[#E60000]" />
                  Slide or Tap a Target Band Score
                </div>
                <input
                  type="range"
                  min={0}
                  max={SLIDER_BANDS.length - 1}
                  step={1}
                  value={selectedBandIdx}
                  onChange={(e) => setSelectedBandIdx(Number(e.target.value))}
                  aria-label="Target IELTS Band Score Slider"
                  className="w-full accent-[#E60000] cursor-pointer h-2.5 rounded-lg bg-[#EEF2FF]"
                />
                <div className="flex justify-between text-xs font-bold text-[#0B0958]/60 tabular-nums">
                  {SLIDER_BANDS.map((band, i) => (
                    <button
                      key={band}
                      type="button"
                      onClick={() => setSelectedBandIdx(i)}
                      className={`px-1.5 py-0.5 rounded transition-colors ${
                        i === selectedBandIdx
                          ? "bg-[#E60000] text-white"
                          : "hover:text-[#0B0958]"
                      }`}
                    >
                      {band}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#0B0958] to-[#2430A8] text-white p-6 min-w-[240px] shrink-0">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-4xl font-extrabold tabular-nums">
                    Band {activeBandValue}
                  </span>
                  <span className="rounded-full bg-[#FF5A4E] px-2.5 py-1 text-[11px] font-bold">
                    {activeBandDetail.cefr}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#EEF2FF]">
                  {activeBandDetail.label}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-[#EEF2FF]/75 p-5 border border-[#2430A8]/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2430A8]">
                  Australia PR Points
                </p>
                <p className="mt-1.5 text-base font-extrabold text-[#0B0958]">
                  {activeBandDetail.ausPoints}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FFF0F0]/80 p-5 border border-[#E60000]/15">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E60000]">
                  Canada Express Entry
                </p>
                <p className="mt-1.5 text-base font-extrabold text-[#0B0958]">
                  {activeBandDetail.canadaClb}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFF] p-5 border border-[#0B0958]/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/60">
                  What It Unlocks
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#0B0958]/80 leading-relaxed">
                  {activeBandDetail.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Pathway Goal Tabs & Animated Band Meter Bars */}
          <div className="ielts-rise mt-12 flex flex-wrap items-center justify-center gap-2.5">
            {BAND_GOAL_TABS.map((tab) => {
              const active = tab.key === activeBandGoal;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveBandGoal(tab.key)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    active
                      ? "bg-gradient-to-r from-[#0B0958] to-[#2430A8] text-white shadow-[0_10px_24px_rgba(11,9,88,0.2)]"
                      : "bg-white text-[#0B0958] border border-[#0B0958]/15 hover:border-[#E60000] hover:text-[#E60000]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-[24px] bg-white p-6 sm:p-10 shadow-[0_24px_60px_rgba(11,9,88,0.09)] border border-[#0B0958]/10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#0B0958]/10">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B0958]">
                  {
                    (
                      BAND_GOAL_TABS.find((t) => t.key === activeBandGoal) ||
                      BAND_GOAL_TABS[0]
                    ).headline
                  }
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#2430A8]">
                  Recommended Module:{" "}
                  {
                    (
                      BAND_GOAL_TABS.find((t) => t.key === activeBandGoal) ||
                      BAND_GOAL_TABS[0]
                    ).moduleRecommended
                  }
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("ielts-contact")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold pill-btn pill-btn-red whitespace-nowrap"
              >
                Verify My Country Requirement
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              {(
                BAND_GOAL_TABS.find((t) => t.key === activeBandGoal) ||
                BAND_GOAL_TABS[0]
              ).rows.map((row) => (
                <div
                  key={row.pathway}
                  className="rounded-2xl bg-gradient-to-br from-[#F8FAFF] to-[#EEF2FF]/70 p-5 border border-[#0B0958]/10"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-base font-extrabold text-[#0B0958]">
                      {row.pathway}
                    </h4>
                    <span className="shrink-0 rounded-full bg-gradient-to-r from-[#E60000] to-[#FF5A4E] px-3 py-1 text-xs font-extrabold text-white tabular-nums">
                      Band {row.overall}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-[#2430A8]">
                    Minimum per component: {row.minEach}
                  </p>

                  <div className="mt-3 h-2.5 w-full rounded-full bg-[#0B0958]/10 overflow-hidden">
                    <div
                      className="ielts-band-fill h-full rounded-full bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#E60000] origin-left"
                      style={{ width: `${Math.round(row.fillRatio * 100)}%` }}
                    />
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-[#0B0958]/75 leading-relaxed">
                    {row.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELF-DRAWING VERTICAL SPINE ROADMAP (REPLACES DRIFTING TAG ROWS) */}
      <section
        id="ielts-prep"
        className="py-16 sm:py-24 bg-white"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="ielts-rise text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-2">
              Preparation &amp; Timing Blueprint
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0958]">
              4 Steps From Exam Booking to Visa Grant
            </h2>
          </div>

          <div className="ielts-roadmap-wrap relative pl-8 sm:pl-12 space-y-6">
            {/* Static Spine Track + Animated Drawing Spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 sm:left-4 w-1 rounded-full bg-[#0B0958]/10"
            />
            <div
              aria-hidden="true"
              className="ielts-spine-progress absolute top-2 bottom-2 left-3 sm:left-4 w-1 rounded-full bg-gradient-to-b from-[#E60000] via-[#2430A8] to-[#0B0958]"
            />

            {PREP_ROADMAP.map((item) => (
              <article
                key={item.step}
                className="ielts-roadmap-card relative rounded-[24px] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF2FF]/65 p-6 sm:p-8 shadow-[0_18px_45px_rgba(11,9,88,0.08)] border border-[#0B0958]/10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[41px] top-8 h-5 w-5 rounded-full bg-[#E60000] ring-4 ring-white shadow"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E60000]">
                    <CheckCircle2 className="h-4 w-4" />
                    Step {item.step}
                  </span>
                  <ShieldCheck className="h-5 w-5 text-[#2430A8]/45" />
                </div>
                <h3 className="text-xl font-extrabold text-[#0B0958]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#0B0958]/75 leading-relaxed">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ACOUSTIC PULSE-RING TESTIMONIAL STAGE (REPLACES SKY CLOUDS) */}
      <section
        id="ielts-reviews"
        className="relative py-20 sm:py-28 bg-gradient-to-b from-[#EEF2FF] via-[#DCE8FF]/65 to-[#EEF2FF] overflow-hidden"
      >
        {/* Concentric Animated Acoustic Listening Rings */}
        <div
          aria-hidden="true"
          className="ielts-acoustic-ring pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] sm:h-[460px] sm:w-[460px] rounded-full border-2 border-[#2430A8]/20"
        />
        <div
          aria-hidden="true"
          className="ielts-acoustic-ring pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[640px] sm:w-[640px] rounded-full border border-[#E60000]/15"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="ielts-rise rounded-[24px] bg-white/90 backdrop-blur-md p-8 sm:p-14 shadow-[0_24px_60px_rgba(11,9,88,0.1)] border border-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-5">
              Client Words
            </p>
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0B0958] leading-[1.45]">
              “Thank you very much!! We got the news we were waiting for the last 3 years. We know that you also underwent a lot of difficulties and we are sorry for that. Warm regards to you and all your team members.”
            </blockquote>
            <p className="mt-7 text-base font-extrabold text-[#E60000]">
              Seema Varghese
            </p>
          </div>
        </div>
      </section>

      {/* 7. IELTS SCORE & ADMISSIONS DOSSIER FORM */}
      <section
        id="ielts-contact"
        className="py-16 sm:py-24 bg-gradient-to-b from-[#EEF2FF] via-[#E3EBFF] to-[#DCE8FF]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="ielts-rise mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-2">
              Sydney · Parramatta · Delhi
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0958]">
              Book an IELTS &amp; Study Abroad Consultation
            </h2>
          </div>

          <div className="ielts-rise relative rounded-[24px] bg-white shadow-[0_32px_80px_rgba(11,9,88,0.16)] overflow-hidden border border-[#2430A8]/12">
            <div className="bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#0B0958] px-6 sm:px-10 py-5 text-white flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-[#FF5A4E]" />
                <span className="text-sm font-extrabold tracking-wide uppercase">
                  AVMCS English &amp; Admissions Assessment
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold tracking-wider uppercase">
                <Compass className="h-4 w-4 text-[#FF5A4E]" />
                <span>{destinationCountry || "Choose Destination"}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <form
                onSubmit={handleIeltsSubmit}
                noValidate
                className="lg:col-span-8 p-6 sm:p-10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ielts-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="ielts-name"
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
                      htmlFor="ielts-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="ielts-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+61 4XX XXX XXX"
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ielts-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="ielts-email"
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
                      htmlFor="ielts-country"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Destination Country *
                    </label>
                    <select
                      id="ielts-country"
                      required
                      value={destinationCountry}
                      onChange={(e) => setDestinationCountry(e.target.value)}
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-semibold text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ielts-module"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Test Module
                    </label>
                    <select
                      id="ielts-module"
                      value={targetTest}
                      onChange={(e) => setTargetTest(e.target.value)}
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                    >
                      <option>IELTS Academic (Study Abroad)</option>
                      <option>IELTS General Training (Skilled PR)</option>
                      <option>IELTS for UKVI</option>
                      <option>PTE Academic / TOEFL Advice</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="ielts-band"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                    >
                      Target Band Score
                    </label>
                    <select
                      id="ielts-band"
                      value={targetBand}
                      onChange={(e) => setTargetBand(e.target.value)}
                      className="w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/35 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none"
                    >
                      <option>Band 6.0 (Diploma / Foundation / CLB 7)</option>
                      <option>Band 6.5 (University Entry / 485 Visa)</option>
                      <option>Band 7.0+ (University / +10 PR Points)</option>
                      <option>Band 8.0+ (+20 Superior PR Points)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ielts-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="ielts-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your target intake, current English score, or migration questions..."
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
                    Thank you, {name} ({destinationCountry} · {targetTest}). Call{" "}
                    <a href="tel:78922 84158" className="font-bold underline">
                      78922 84158
                    </a>{" "}
                    to discuss your target IELTS score and university/visa timeline with our advisors.
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs font-medium text-[#0B0958]/60">
                    Direct consultation line: 78922 84158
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

              <div className="lg:col-span-4 bg-gradient-to-b from-[#0B0958] to-[#2430A8] text-white p-6 sm:p-10 flex flex-col justify-between">
                <div className="space-y-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A4E]">
                      Selected Target
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-white">
                      {targetBand.split("(")[0].trim()}
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/80">
                      {targetTest}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/15 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A4E]">
                      Direct Contact
                    </p>
                    <p className="text-sm font-extrabold text-white tabular-nums">
                      Sydney: 78922 84158
                    </p>
                    <p className="text-xs font-semibold text-white/85 tabular-nums">
                      Office: +61 2 9893 9606
                    </p>
                    <p className="text-xs font-semibold text-white/85 tabular-nums">
                      Delhi: +91 97739 65873
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/15">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A4E]">
                      Harris Park Office
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/85 leading-relaxed">
                      1st Floor, Sri Ranga Arcade, Tanvi-Trisha Circle, Ring Rd, near Vishnu Udupi Hotel, Jaya Nagar, Hassan, Karnataka 573202
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/15 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                    <Phone className="h-4 w-4 text-[#FF5A4E]" />
                    RMA Number: 9683692
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-white/80">
                    <Globe2 className="h-4 w-4 text-[#EEF2FF]" />
                    Worldwide Admissions &amp; Visas
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
