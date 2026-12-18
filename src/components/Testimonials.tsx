import React from "react";
import { createPortal } from "react-dom";
import { Quote } from "lucide-react";
import { RotatingCarousel } from "./RotatingCarousel";
import { useMountPoint } from "./useMountPoint";

/* Replace the two placeholders with genuine client testimonials. */
const TESTIMONIALS = [
  {
    quote:
      "Thank you very much!! We got the news we were waiting for the last 3 years. We know that you also underwent a lot of difficulties and we are sorry for that. Warm regards to you and all your team members.",
    name: "Seema Varghese",
  },
  {
    quote: "Loved that I could go study abroad with AVMCS. They helped me with everything from the visa process to finding accommodation.",
    name: "Sudhanva S",
  },
  {
    quote: "AVMCS is a great consultancy service for anyone looking to migrate to Australia. They are very professional and knowledgeable about the process.",
    name: "Parinith G",
  },
];

export const Testimonials: React.FC = () => {
  const host = useMountPoint(() => {
    const parent = document.querySelector("#reviews > div.z-10, #about-reviews > div.z-10");
    return parent ? { parent, before: null } : null;
  }, "relative");

  if (!host) return null;

  return createPortal(
    <div>
      <p className="mb-8 text-center text-xs font-bold uppercase tracking-wider text-[#E60000]">Client Words</p>
      <RotatingCarousel
        label="Client testimonials"
        items={TESTIMONIALS}
        sizerClass="w-[82%] sm:w-[70%] h-[420px] sm:h-[330px]"
        render={(t) => (
          <figure className="flex h-full flex-col items-center justify-center rounded-[24px] border border-white bg-white/85 p-7 sm:p-10 text-center shadow-[0_24px_60px_rgba(11,9,88,0.12)] backdrop-blur-md">
            <Quote className="mb-4 h-8 w-8 text-[#E60000]" />
            <blockquote className="text-base sm:text-lg lg:text-xl font-bold leading-relaxed text-[#0B0958]">“{t.quote}”</blockquote>
            <figcaption className="mt-5 text-base font-extrabold text-[#E60000]">{t.name}</figcaption>
          </figure>
        )}
      />
    </div>,
    host
  );
};