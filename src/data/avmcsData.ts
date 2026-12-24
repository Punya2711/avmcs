export interface NavItem {
  id: string;
  label: string;
  href: string;
  modalKey?: "living-in-oz" | "useful-links";
}

export interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
  gradientClass: string;
}

export interface PathwaySlideItem {
  id: string;
  title: string;
  subtitle: string;
  cardTargetId: string;
}

export interface VisaCardItem {
  id: string;
  category: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  subclasses: string;
  contactInterest: string;
}

export interface BentoItem {
  id: string;
  title: string;
  description: string;
  accent: "navy" | "red" | "ice" | "blush";
  spanClass: string;
}

export interface InfoModalContent {
  key: "ielts" | "living-in-oz" | "useful-links";
  title: string;
  lead: string;
  items: { heading: string; body: string }[];
}

export interface SvgTemplatePreset {
  id: string;
  name: string;
  description: string;
  svg: string;
}

export const DESTINATION_COUNTRIES: { name: string; code: string }[] = [
  { name: "Australia", code: "AUS" },
  { name: "New Zealand", code: "NZL" },
  { name: "Canada", code: "CAN" },
  { name: "United Kingdom", code: "GBR" },
  { name: "United States", code: "USA" },
  { name: "Germany", code: "DEU" },
  { name: "Ireland", code: "IRL" },
  { name: "Singapore", code: "SGP" },
  { name: "Netherlands", code: "NLD" },
  { name: "France", code: "FRA" },
  { name: "Sweden", code: "SWE" },
  { name: "Switzerland", code: "CHE" },
  { name: "United Arab Emirates", code: "ARE" },
  { name: "Japan", code: "JPN" },
];

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "/about" },
  { id: "visa", label: "Visa", href: "#visa-pathways" },
  { id: "ielts", label: "IELTS", href: "/ielts" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "living", label: "Living in Oz", href: "#living-in-oz", modalKey: "living-in-oz" },
  { id: "links", label: "Useful Links", href: "#useful-links", modalKey: "useful-links" },
  { id: "media", label: "Media", href: "/media" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_PATHWAY_LABELS: { id: string; label: string; targetId: string }[] = [
  { id: "skilled", label: "Skilled", targetId: "card-gsm" },
  { id: "family", label: "Family", targetId: "card-family" },
  { id: "student", label: "Global Study", targetId: "card-student" },
  { id: "spouse", label: "Spouse", targetId: "stack-showcase" },
  { id: "employer", label: "Employer Sponsored", targetId: "stack-showcase" },
];

export const STAT_CARDS: StatItem[] = [
  {
    id: "years",
    target: 27,
    suffix: " Years",
    label: "Global Advisory Experience",
    detail: "Guiding onshore, offshore & international study journeys",
    gradientClass: "from-[#0B0958] via-[#172085] to-[#2430A8] text-white",
  },
  {
    id: "applications",
    target: 5000,
    suffix: "+",
    label: "Successful Applications",
    detail: "Global student visas, temporary & permanent residencies",
    gradientClass: "from-[#E60000] via-[#F22B22] to-[#FF5A4E] text-white",
  },
  {
    id: "locations",
    target: 3,
    suffix: " Locations",
    label: "Sydney, Parramatta & Delhi",
    detail: "Serving students and families bound for destinations worldwide",
    gradientClass: "from-[#DCE8FF] via-[#EEF2FF] to-[#FFFFFF] text-[#0B0958] border border-[#2430A8]/15",
  },
  {
    id: "success",
    target: 96,
    suffix: "%",
    label: "Success Rate",
    detail: "Thorough documentation and MARA-compliant review",
    gradientClass: "from-[#FFE4E4] via-[#FFF0F0] to-[#FFFFFF] text-[#0B0958] border border-[#E60000]/20",
  },
];

export const DRIFT_TAGS: { text: string; speed: number; tone: "navy" | "red" | "ice" | "blush" }[] = [
  { text: "Skilled Independent 189", speed: -45, tone: "ice" },
  { text: "UK & European Universities", speed: 55, tone: "navy" },
  { text: "Partner & Spouse 820/801", speed: -30, tone: "blush" },
  { text: "Contributory Parent 143", speed: 40, tone: "ice" },
  { text: "Global Student Visas", speed: -55, tone: "navy" },
  { text: "USA & Canada Study", speed: 35, tone: "red" },
  { text: "New Zealand Pathways", speed: -38, tone: "ice" },
  { text: "Employer Sponsored 482", speed: 48, tone: "blush" },
];

export const STACK_PATHWAYS: PathwaySlideItem[] = [
  {
    id: "gsm",
    title: "Global Study & Student Visas",
    subtitle: "Points-tested independent, state & family sponsored permanent residency",
    cardTargetId: "card-gsm",
  },
  {
    id: "spouse",
    title: "Spouse",
    subtitle: "Onshore and offshore partner visa lodgements with complete relationship evidence",
    cardTargetId: "contact",
  },
  {
    id: "family",
    title: "Family",
    subtitle: "Parent and family reunion streams planned around queue and cap timelines",
    cardTargetId: "card-family",
  },
  {
    id: "employer",
    title: "Employer Sponsored",
    subtitle: "Work sponsorship pathways connecting skilled professionals with international employers",
    cardTargetId: "contact",
  },
  {
    id: "student",
    title: "General Skilled Migration",
    subtitle: "University, college, and academic pathways across Australia, UK, Canada, USA, Europe & worldwide",
    cardTargetId: "card-student",
  },
];

export const VISA_CARDS: VisaCardItem[] = [
  {
    id: "card-family",
    category: "Family Visa",
    headline: "Settled abroad and planning to have your parents join you?",
    summary:
      "Parent visas let citizens and permanent residents sponsor parents. Places are capped and queued, with waits of up to 30 years for some types.",
    image: "/src/assets/images/visa_family_reunion_1797055573776.jpg",
    imageAlt: "Multi-generational family walking together along a sunny coastal boardwalk",
    subclasses: "Parent, Contributory Parent & Partner Streams",
    highlights: [
      "Balance of family test assessment before lodgement",
      "Comparison between standard queued and contributory options",
      "Sponsorship eligibility review for citizens & permanent residents",
    ],
    contactInterest: "Family & Parent Visa",
  },
  {
    id: "card-gsm",
    category: "General Skilled Migration",
    headline: "Want to move abroad as a skilled permanent resident?",
    summary:
      "Points-tested; independent, state/territory or family sponsored; no employer needed; occupation must be on the skilled list.",
    image: "/src/assets/images/visa_skilled_migration_1797055574820.jpg",
    imageAlt: "Skilled engineering and architecture professionals collaborating in a bright modern glass office",
    subclasses: "Subclasses 189, 190 & 491 · Global Skilled Streams",
    highlights: [
      "Full SkillSelect points optimisation and Expression of Interest",
      "Occupation list verification and skills assessing authority prep",
      "State, regional & international skilled nomination strategy",
    ],
    contactInterest: "General Skilled Migration",
  },
  {
    id: "card-business",
    category: "Business Skilled Migration",
    headline: "Planning to join or launch a business overseas?",
    summary:
      "Short-term, provisional and permanent options tailored for founders, executives, and established business owners.",
    image: "/src/assets/images/visa_business_migration_1797055574399.jpg",
    imageAlt: "Modern commercial waterfront precinct at Barangaroo in crisp daylight",
    subclasses: "Provisional & Permanent Business Pathways",
    highlights: [
      "Structured review of turnover, assets, and business intent",
      "State nomination and commercial viability documentation",
      "Clear transition roadmap from provisional stay to permanent residency",
    ],
    contactInterest: "Business Skilled Migration",
  },
  {
    id: "card-student",
    category: "Global Student Visas",
    headline: "Want to study abroad at a leading global university?",
    summary:
      "World-class universities, vocational colleges and language institutes across Australia, the UK, Canada, the USA, Europe, New Zealand and Singapore.",
    image: "/src/assets/images/visa_student_campus_1797055578087.jpg",
    imageAlt: "University students walking across a sunlit sandstone and glass university campus courtyard",
    subclasses: "Worldwide Admissions & Study Visas",
    highlights: [
      "Country & university shortlisting across Australia, UK, Canada, USA & Europe",
      "Statement of purpose, Genuine Student & financial documentation prep",
      "Post-study work rights and international graduate pathway planning",
    ],
    contactInterest: "Global Student Visa",
  },
  {
    id: "card-extension",
    category: "Visa Extension & Conversion",
    headline: "Need to extend or convert your current visa?",
    summary:
      "Not all visa holders can extend or convert onshore; it depends on passport, visa conditions and destination regulations.",
    image: "/src/assets/images/visa_extension_advisory_1797055576493.jpg",
    imageAlt: "Open passport and official migration application portfolio on an oak consultation desk",
    subclasses: "Onshore Condition Review & Bridging Strategy",
    highlights: [
      "Detailed check of visa conditions, no-further-stay rules & expiry dates",
      "Passport and lawful status eligibility assessment before expiry",
      "Coordinated onshore transition to avoid unlawful status gaps",
    ],
    contactInterest: "Visa Extension & Conversion",
  },
];

export const BENTO_ITEMS: BentoItem[] = [
  {
    id: "experienced",
    title: "Highly Experienced",
    description:
      "Now in our 27th year of practice, guiding students, families, and professionals across Australia, New Zealand, Canada, the UK, USA, and Europe.",
    accent: "navy",
    spanClass: "md:col-span-2",
  },
  {
    id: "success-rate",
    title: "High Success Rate",
    description:
      "A 96% success record built on thorough legal expertise, verified evidence checklists, and unwavering attention to detail.",
    accent: "red",
    spanClass: "md:col-span-1",
  },
  {
    id: "peace-of-mind",
    title: "Peace of Mind",
    description:
      "Clear communication from initial eligibility review to final visa grant, so you always know where your application stands.",
    accent: "ice",
    spanClass: "md:col-span-1",
  },
  {
    id: "registered",
    title: "Registered Migration Advisors",
    description:
      "Practising under MARA Registration Number 9683692 with strict professional accountability and ethical representation.",
    accent: "blush",
    spanClass: "md:col-span-1",
  },
  {
    id: "location",
    title: "Convenient Location",
    description:
      "Visit us at 1st Floor, Sri Ranga Arcade, Tanvi-Trisha Circle, Ring Rd, near Vishnu Udupi Hotel, Jaya Nagar, Hassan, Karnataka 573202 — just a few minutes' walk from Parramatta station, with offices supporting Sydney and Delhi.",
    accent: "ice",
    spanClass: "md:col-span-1",
  },
];

export const INFO_MODALS: Record<"ielts" | "living-in-oz" | "useful-links", InfoModalContent> = {
  ielts: {
    key: "ielts",
    title: "IELTS & Global English Readiness",
    lead: "English proficiency scores unlock university admissions worldwide and boost Skilled Migration points.",
    items: [
      {
        heading: "Points & University Admissions Advantage",
        body: "Strong IELTS or PTE scores qualify students for top universities across the UK, Canada, USA, Australia, New Zealand, and Europe, and add up to 20 points for skilled migration.",
      },
      {
        heading: "Accepted Tests & Score Validity",
        body: "AVMCS advises on timing your IELTS, PTE Academic, or TOEFL results so scores remain valid throughout admissions and visa lodgement.",
      },
      {
        heading: "Global Student & Partner Pathways",
        body: "Different countries and visa categories require distinct band scores or pathway programs. Speak with our Sydney, Parramatta, or Delhi advisors before booking.",
      },
    ],
  },
  "living-in-oz": {
    key: "living-in-oz",
    title: "Living in Australia & Studying Worldwide",
    lead: "Practical preparation for students and families relocating to Australia, New Zealand, Canada, the UK, USA, or Europe.",
    items: [
      {
        heading: "Arrival Essentials: Banking, Health & Tax IDs",
        body: "Upon landing or visa grant, set up your local tax number, student or resident bank account, and health insurance coverage within your first two weeks.",
      },
      {
        heading: "Global Student Cities & Regional Hubs",
        body: "Whether settling near Sydney and Parramatta or heading to London, Toronto, Auckland, Berlin, or Dublin, we brief you on housing, transport, and campus support.",
      },
      {
        heading: "Work Rights & Post-Study Transitions",
        body: "Understand part-time study work allowances, local qualification recognition, and post-graduation work visa timelines before departure.",
      },
    ],
  },
  "useful-links": {
    key: "useful-links",
    title: "Useful Migration & Study Links",
    lead: "Verify your migration advisor registration and explore official authorities across leading global destinations.",
    items: [
      {
        heading: "Office of the MARA (Verify RMA 9683692)",
        body: "Always confirm your consultant is a Registered Migration Advisor on the official OMARA register before lodging an Australian visa application.",
      },
      {
        heading: "Australia, New Zealand & Canada Authorities",
        body: "Review Department of Home Affairs, Immigration New Zealand, and IRCC Canada skilled occupation lists and student permit guides.",
      },
      {
        heading: "UK, USA & European Study Portals",
        body: "Explore UKVI student routes, US SEVP university guidelines, and European national study visa resources with guidance from our education consultants.",
      },
    ],
  },
};

export const SVG_TEMPLATE_PRESETS: SvgTemplatePreset[] = [
  {
    id: "flight-emblem",
    name: "Global Flight Route Emblem",
    description: "Multi-layer migration flight crest with editable origin, destination, and RMA text.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <g id="Backdrop-Sky" data-layer-name="Sky Gradient Backdrop">
    <rect x="0" y="0" width="800" height="450" rx="28" fill="#EEF2FF" />
    <circle cx="640" cy="110" r="140" fill="#DCE8FF" />
    <circle cx="150" cy="360" r="110" fill="#FFF0F0" />
  </g>
  <g id="Flight-Arc" data-layer-name="Curved Flight Path">
    <path d="M 110 315 Q 395 75 685 185" fill="none" stroke="#0B0958" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" />
    <circle cx="110" cy="315" r="9" fill="#E60000" />
    <circle cx="685" cy="185" r="9" fill="#0B0958" />
    <polygon points="435,144 468,154 446,169 449,156" fill="#E60000" />
  </g>
  <g id="Harbour-Silhouette" data-layer-name="Harbour Crest">
    <path d="M 480 340 Q 560 245 640 340 Z" fill="none" stroke="#2430A8" stroke-width="5" />
    <line x1="510" y1="318" x2="610" y2="318" stroke="#0B0958" stroke-width="4" />
    <path d="M 655 340 C 668 300, 692 290, 706 340 Z" fill="#0B0958" />
    <path d="M 692 340 C 704 292, 730 282, 744 340 Z" fill="#2430A8" />
  </g>
  <g id="Brand-Copy" data-layer-name="Headline & Route Copy">
    <text x="64" y="96" font-family="Plus Jakarta Sans, sans-serif" font-size="34" font-weight="800" fill="#0B0958">AVMCS Global Pathways</text>
    <text x="64" y="136" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="500" fill="#2430A8">Sydney · Parramatta · New Delhi</text>
    <text x="80" y="352" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#E60000">ORIGIN</text>
    <text x="625" y="218" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="#0B0958">WORLDWIDE</text>
    <text x="64" y="405" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0B0958">RMA 9683692 · 27 Years of Trusted Advisory</text>
  </g>
</svg>`,
  },
  {
    id: "visa-seal",
    name: "Visa Approval Seal",
    description: "Structured Navy & Red credential seal with editable visa subclass label.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <g id="Card-Base" data-layer-name="Card Background">
    <rect x="24" y="24" width="752" height="402" rx="24" fill="#0B0958" />
    <rect x="44" y="44" width="712" height="362" rx="18" fill="none" stroke="#2430A8" stroke-width="2" />
  </g>
  <g id="Accent-Bars" data-layer-name="Red & Ice Accent Ribbons">
    <rect x="64" y="74" width="120" height="8" rx="4" fill="#E60000" />
    <circle cx="655" cy="225" r="88" fill="#2430A8" />
    <circle cx="655" cy="225" r="68" fill="none" stroke="#EEF2FF" stroke-width="3" stroke-dasharray="8 6" />
  </g>
  <g id="Seal-Typography" data-layer-name="Credential Copy">
    <text x="64" y="132" font-family="Plus Jakarta Sans, sans-serif" font-size="36" font-weight="800" fill="#FFFFFF">Global Study &amp; Migration</text>
    <text x="64" y="176" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="500" fill="#EEF2FF">Skilled · Family · Partner · Student</text>
    <text x="64" y="290" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="700" fill="#FF5A4E">96% Client Success Record</text>
    <text x="64" y="330" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="500" fill="#EEF2FF">1st Floor, Sri Ranga Arcade, Tanvi-Trisha Circle, Ring Rd, near Vishnu Udupi Hotel, Jaya Nagar, Hassan, Karnataka 573202 NSW 2150</text>
    <text x="655" y="220" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">27</text>
    <text x="655" y="248" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="#EEF2FF">YEARS</text>
  </g>
</svg>`,
  },
];
