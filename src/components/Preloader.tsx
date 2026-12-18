import React, { useEffect, useState } from "react";
import { AVMCSLogo } from "./AVMCSLogo";

export const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const start = Date.now();
    let value = 0;

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const loaded =
        document.readyState === "complete" &&
        Array.from(document.images).every((img) => img.complete);
      // Hold at 90 until the page is ready (never longer than 6 seconds)
      const limit = loaded || elapsed > 6000 ? 100 : 90;
      value = Math.min(limit, value + 2);
      setProgress(value);
      if (value === 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          document.documentElement.style.overflow = "";
          setDone(true);
        }, 300);
      }
    }, 30);

    return () => {
      window.clearInterval(timer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 bg-white px-6 transition-all duration-700 ${
        done ? "invisible -translate-y-full" : "visible translate-y-0"
      }`}
    >
      <div className="[&_button]:hidden">
        <AVMCSLogo className="h-24 w-auto" />
      </div>
      <p className="text-3xl font-extrabold tracking-tight text-[#0B0958]">AVMCS</p>
      <div
        role="progressbar"
        aria-label="Loading website"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-[#EEF2FF]"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0B0958] via-[#2430A8] to-[#E60000]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm font-bold tabular-nums text-[#0B0958]">{progress}%</p>
    </div>
  );
};