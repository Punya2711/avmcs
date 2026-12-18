import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props<T> {
  items: T[];
  render: (item: T, active: boolean, index: number) => React.ReactNode;
  /** Invisible spacer that sets the carousel height and card width */
  sizerClass: string;
  label: string;
  intervalMs?: number;
  /** Stops the automatic rotation (e.g. while a video plays) */
  autoPause?: boolean;
  /** Called when the visitor changes slide with the buttons, dots or a side card */
  onUserChange?: () => void;
}

export function RotatingCarousel<T>({
  items, render, sizerClass, label, intervalMs = 5000, autoPause = false, onUserChange,
}: Props<T>) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || hover || autoPause || n < 2) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % n), intervalMs);
    return () => window.clearTimeout(timer);
  }, [active, hover, autoPause, n, intervalMs]);

  const go = (i: number) => {
    onUserChange?.();
    setActive(((i % n) + n) % n);
  };
  const half = Math.floor(n / 2);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="relative" style={{ perspective: 1400 }}>
        <div aria-hidden="true" className={`mx-auto invisible ${sizerClass}`} />
        {items.map((item, i) => {
          const pos = ((i - active + n + half) % n) - half; // -1 left, 0 centre, 1 right
          const isActive = pos === 0;
          return (
            <div
              key={i}
              aria-hidden={!isActive}
              onClick={() => !isActive && go(i)}
              className={`absolute left-1/2 top-0 h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${sizerClass.split(" ").filter((c) => /w-/.test(c) && !/min-w|max-w/.test(c)).join(" ")} ${isActive ? "" : "cursor-pointer"}`}
              style={{
                transform: `translateX(calc(-50% + ${pos * 58}%)) rotateY(${-pos * 32}deg) scale(${isActive ? 1 : 0.8})`,
                opacity: Math.abs(pos) > 1 ? 0 : isActive ? 1 : 0.45,
                zIndex: 10 - Math.abs(pos),
                filter: isActive ? "none" : "blur(1px)",
                pointerEvents: Math.abs(pos) > 1 ? "none" : "auto",
              }}
            >
              <div className={isActive ? "h-full" : "h-full pointer-events-none"}>{render(item, isActive, i)}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button type="button" aria-label="Previous slide" onClick={() => go(active - 1)} className="rounded-full bg-white p-2.5 text-[#0B0958] shadow-md hover:bg-[#E60000] hover:text-white transition-colors">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === active} onClick={() => go(i)} className={`h-2.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-[#E60000]" : "w-2.5 bg-[#0B0958]/25"}`} />
          ))}
        </div>
        <button type="button" aria-label="Next slide" onClick={() => go(active + 1)} className="rounded-full bg-white p-2.5 text-[#0B0958] shadow-md hover:bg-[#E60000] hover:text-white transition-colors">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}