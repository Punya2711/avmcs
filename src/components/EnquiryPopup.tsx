import React, { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { AVMCSLogo } from "./AVMCSLogo";
import { DESTINATION_COUNTRIES } from "../data/avmcsData";

const OFFICE_NUMBERS = [
  ["+91 78922 84158", "+917892284158"],
  ["+91 87489 80053", "+918748980053"],
];
const DONE_KEY = "avmcs-enquiry-done";

type Errors = Partial<Record<"name" | "email" | "phone" | "country", string>>;

const inputClass =
  "w-full rounded-xl border border-[#0B0958]/15 bg-[#EEF2FF]/50 px-4 py-3 text-sm font-medium text-[#0B0958] focus:border-[#0B0958] focus:bg-white focus:outline-none";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 mb-1.5";

const wasDone = () => {
  try {
    return sessionStorage.getItem(DONE_KEY) === "1";
  } catch {
    return false;
  }
};

export const EnquiryPopup: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [finished, setFinished] = useState(wasDone());
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const cardRef = useRef<HTMLDivElement>(null);

  // Opens once the visitor scrolls into the About Us section
  useEffect(() => {
    if (finished || open) return;
    const check = () => {
      const about = document.getElementById("about");
      if (about && about.getBoundingClientRect().top < window.innerHeight * 0.35) setOpen(true);
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [finished, open]);

  // Lock page scroll while open and keep keyboard focus inside the popup
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    cardRef.current?.querySelector<HTMLElement>("input")?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll<HTMLElement>("input,select,button,a[href]");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", trap);
    return () => {
      window.removeEventListener("keydown", trap);
      document.documentElement.style.overflow = "";
    };
  }, [open, sent]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!/^\p{L}[\p{L} .'-]{1,}$/u.test(name.trim())) next.name = "Enter your full name (letters only).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!/^\+?\d{7,15}$/.test(phone.replace(/[\s\-()]/g, ""))) next.phone = "Enter a valid phone number (7 to 15 digits).";
    if (!country) next.country = "Please choose a country.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      try { sessionStorage.setItem(DONE_KEY, "1"); } catch { /* ignore */ }
      setSent(true);
    }
  };

  const close = () => {
    setOpen(false);
    setFinished(true);
  };

  if (!open) return null;

  const err = (k: keyof Errors) =>
    errors[k] ? <p role="alert" className="mt-1 text-xs font-bold text-[#E60000]">{errors[k]}</p> : null;
  const code = DESTINATION_COUNTRIES.find((c) => c.name === country)?.code || "WORLD";

  return (
    <div className="fixed inset-0 z-[9500] flex items-center justify-center overflow-y-auto bg-[#0B0958]/55 p-4 backdrop-blur-sm">
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="my-auto w-full max-w-3xl overflow-hidden rounded-[24px] border border-white/60 bg-white/95 shadow-[0_32px_80px_rgba(11,9,88,0.35)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#0B0958] px-6 py-4 text-white">
          <span className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-wide">
            <span className="rounded-lg bg-white px-2 py-1"><AVMCSLogo className="h-7 w-auto" /></span>
            Enquiry Pass
          </span>
          <span className="text-xs font-bold uppercase tracking-wider">
            To: {country || "Choose country"}
          </span>
        </div>

        <div className="grid lg:grid-cols-12">
          {sent ? (
            <div role="status" className="p-8 sm:p-10 lg:col-span-8">
              <h2 id="enquiry-title" className="text-2xl font-extrabold text-[#0B0958]">Pass issued. Thank you, {name.trim()}!</h2>
              <p className="mt-3 text-sm text-[#0B0958]/80">
                Your enquiry about {country} is noted. This form is a demo preview, so for a quick answer please call{" "}
                {OFFICE_NUMBERS.map(([shown, tel], i) => (
                  <React.Fragment key={tel}>
                    {i > 0 && " or "}
                    <a href={`tel:${tel}`} className="font-bold underline">{shown}</a>
                  </React.Fragment>
                ))}
                .
              </p>
              <button type="button" onClick={close} className="mt-6 rounded-full px-8 py-3 text-sm font-bold pill-btn pill-btn-primary">
                Continue to website
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4 p-6 sm:p-8 lg:col-span-8">
              <div>
                <h2 id="enquiry-title" className="text-2xl font-extrabold text-[#0B0958]">Tell us about your journey</h2>
                <p className="mt-1 text-sm text-[#0B0958]/70">Please fill in your details to continue. All fields are required.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="eq-name" className={labelClass}>Full Name</label>
                  <input id="eq-name" required aria-invalid={!!errors.name} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className={inputClass} />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="eq-email" className={labelClass}>Email Address</label>
                  <input id="eq-email" required type="email" aria-invalid={!!errors.email} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
                  {err("email")}
                </div>
                <div>
                  <label htmlFor="eq-phone" className={labelClass}>Phone Number</label>
                  <input id="eq-phone" required type="tel" aria-invalid={!!errors.phone} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className={inputClass} />
                  {err("phone")}
                </div>
                <div>
                  <label htmlFor="eq-country" className={labelClass}>Country of Interest</label>
                  <select id="eq-country" required aria-invalid={!!errors.country} value={country} onChange={(e) => setCountry(e.target.value)} className={inputClass}>
                    <option value="" disabled>Select country...</option>
                    {DESTINATION_COUNTRIES.map((c) => (
                      <option key={c.code} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  {err("country")}
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button type="submit" className="rounded-full px-8 py-3 text-sm font-bold pill-btn pill-btn-red">Submit</button>
              </div>
            </form>
          )}

          <div className="flex flex-col justify-between gap-5 border-t-2 border-dashed border-[#0B0958]/20 bg-gradient-to-b from-[#EEF2FF] to-[#DCE8FF]/65 p-6 lg:col-span-4 lg:border-l-2 lg:border-t-0">
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">Route</p>
                <p className="mt-1 text-xl font-extrabold text-[#0B0958]">INTL → {code}</p>
              </div>
              <div className="border-t border-[#0B0958]/10 pt-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B0958]/55">AVMCS Office</p>
                {OFFICE_NUMBERS.map(([shown, tel]) => (
                  <a key={tel} href={`tel:${tel}`} className="mt-1 flex items-center gap-2 text-sm font-bold text-[#0B0958] hover:text-[#E60000]">
                    <Phone className="h-3.5 w-3.5 text-[#E60000]" />
                    {shown}
                  </a>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="h-9 w-full rounded bg-[repeating-linear-gradient(90deg,#0B0958_0px,#0B0958_3px,transparent_3px,transparent_6px,#0B0958_6px,#0B0958_7px,transparent_7px,transparent_11px)] opacity-85" />
          </div>
        </div>
      </div>
    </div>
  );
};