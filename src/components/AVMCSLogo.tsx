import React from "react";

interface AVMCSLogoProps {
  customLogoUrl?: string | null;
  compact?: boolean;
  className?: string;
}

/**
 * Renders either the user's unaltered attached logo image (if uploaded)
 * or the crisp vector AVMCS emblem & wordmark.
 */
export const AVMCSLogo: React.FC<AVMCSLogoProps> = ({
  customLogoUrl,
  compact = false,
  className = "",
}) => {
  if (customLogoUrl) {
    return (
      <img
        src={customLogoUrl}
        alt="AVMCS — Australian Visa & Migration Consultancy Services"
        referrerPolicy="no-referrer"
        className={`object-contain select-none ${compact ? "h-8 w-auto max-w-[140px]" : "h-14 w-auto max-w-[240px]"} ${className}`}
      />
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 34 : 46}
        height={compact ? 34 : 46}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#0B0958" />
        <path
          d="M13 42C22 25 36 17 52 19"
          stroke="#EEF2FF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <path
          d="M17 45L29 19H35L47 45H40.5L37.8 39H26.2L23.5 45H17ZM28.4 33.8H35.6L32 25.4L28.4 33.8Z"
          fill="#FFFFFF"
        />
        <circle cx="49" cy="19" r="5" fill="#E60000" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight text-[#0B0958] ${
            compact ? "text-lg" : "text-2xl"
          }`}
        >
          AVMCS
        </span>
        {!compact && (
          <span className="mt-1 text-[11px] font-semibold tracking-wide text-[#2430A8]">
            Australian Visa &amp; Migration
          </span>
        )}
      </div>
    </div>
  );
};
