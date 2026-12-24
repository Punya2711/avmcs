import React from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

interface InfoModalProps {
  title: string;
  lead: string;
  items?: { heading: string; body: string }[];
  highlights?: string[];
  subclasses?: string;
  onClose: () => void;
  onContact?: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  title,
  lead,
  items,
  highlights,
  subclasses,
  onClose,
  onContact,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0958]/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl border border-[#0B0958]/10 max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {subclasses && (
              <p className="text-xs font-bold uppercase tracking-wider text-[#E60000] mb-1.5">
                {subclasses}
              </p>
            )}
            <h2
              id="info-modal-title"
              className="text-2xl font-extrabold tracking-tight text-[#0B0958]"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="h-9 w-9 rounded-full bg-[#EEF2FF] text-[#0B0958] flex items-center justify-center hover:bg-[#0B0958] hover:text-white transition-colors shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-base leading-relaxed text-[#0B0958]/80">
          {lead}
        </p>

        {highlights && highlights.length > 0 && (
          <ul className="mt-6 space-y-3">
            {highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-3 rounded-2xl bg-[#EEF2FF]/70 px-4 py-3 text-sm font-medium text-[#0B0958]"
              >
                <CheckCircle2 className="h-5 w-5 text-[#E60000] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {items && items.length > 0 && (
          <div className="mt-6 space-y-4">
            {items.map((item) => (
              <div
                key={item.heading}
                className="rounded-2xl border border-[#0B0958]/10 bg-[#EEF2FF]/35 p-4"
              >
                <h3 className="text-sm font-bold text-[#0B0958]">
                  {item.heading}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#0B0958]/75">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#0B0958]/10">
          <a
            href="tel:78922 84158"
            className="text-sm font-bold text-[#0B0958] hover:text-[#E60000] transition-colors"
          >
            Call Sydney Desk: 78922 84158
          </a>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2.5 text-sm font-semibold pill-btn pill-btn-outline"
            >
              Close
            </button>
            {onContact && (
              <button
                type="button"
                onClick={onContact}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold pill-btn pill-btn-red"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
