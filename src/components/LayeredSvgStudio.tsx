import React, { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  Palette,
  RefreshCw,
  Type as TypeIcon,
  X,
} from "lucide-react";
import { SVG_TEMPLATE_PRESETS } from "../data/avmcsData";

interface LayeredSvgStudioProps {
  open: boolean;
  onClose: () => void;
}

interface ParsedLayer {
  index: number;
  id: string;
  label: string;
  visible: boolean;
  primaryColor: string;
  texts: { index: number; value: string }[];
}

function sanitizeSvgString(rawSvg: string): string {
  return DOMPurify.sanitize(rawSvg, {
    USE_PROFILES: { svg: true },
    ADD_ATTR: ["data-layer-name", "data-hidden", "text-anchor"],
  });
}

function parseSvgDocument(svgMarkup: string): {
  doc: Document | null;
  layers: ParsedLayer[];
} {
  const clean = sanitizeSvgString(svgMarkup);
  const parser = new DOMParser();
  const doc = parser.parseFromString(clean, "image/svg+xml");
  const svgEl = doc.querySelector("svg");
  if (!svgEl) {
    return { doc: null, layers: [] };
  }

  const topGroups = Array.from(svgEl.children).filter(
    (el) => el.tagName.toLowerCase() === "g"
  );

  const layers: ParsedLayer[] = topGroups.map((g, idx) => {
    const id = g.getAttribute("id") || `layer-${idx + 1}`;
    const label =
      g.getAttribute("data-layer-name") ||
      g.getAttribute("id")?.replace(/[-_]/g, " ") ||
      `Layer ${idx + 1}`;
    const styleDisplay = g.getAttribute("display");
    const visible = styleDisplay !== "none";

    // Detect dominant fill or stroke color in this group
    let primaryColor = "#0B0958";
    const coloredChild = g.querySelector("[fill]:not([fill='none']), [stroke]:not([stroke='none'])");
    if (coloredChild) {
      const fillVal = coloredChild.getAttribute("fill");
      const strokeVal = coloredChild.getAttribute("stroke");
      if (fillVal && fillVal !== "none" && fillVal.startsWith("#")) {
        primaryColor = fillVal;
      } else if (strokeVal && strokeVal !== "none" && strokeVal.startsWith("#")) {
        primaryColor = strokeVal;
      }
    }

    const textNodes = Array.from(g.querySelectorAll("text"));
    const texts = textNodes.map((t, tIdx) => ({
      index: tIdx,
      value: t.textContent ?? "",
    }));

    return {
      index: idx,
      id,
      label,
      visible,
      primaryColor,
      texts,
    };
  });

  return { doc, layers };
}

export const LayeredSvgStudio: React.FC<LayeredSvgStudioProps> = ({
  open,
  onClose,
}) => {
  const [svgMarkup, setSvgMarkup] = useState<string>(() =>
    sanitizeSvgString(SVG_TEMPLATE_PRESETS[0].svg)
  );
  const [prompt, setPrompt] = useState<string>(
    "Australian Skilled Migration pathway illustration with Sydney Harbour silhouette, flight trajectory arc, and editable milestone labels"
  );
  const [aspectRatio, setAspectRatio] = useState<string>("16:9");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState<number>(0);

  const parsed = useMemo(() => parseSvgDocument(svgMarkup), [svgMarkup]);

  useEffect(() => {
    if (selectedLayerIdx >= parsed.layers.length) {
      setSelectedLayerIdx(Math.max(0, parsed.layers.length - 1));
    }
  }, [parsed.layers.length, selectedLayerIdx]);

  if (!open) return null;

  const commitDocChanges = (doc: Document) => {
    const serializer = new XMLSerializer();
    const raw = serializer.serializeToString(doc.documentElement);
    setSvgMarkup(sanitizeSvgString(raw));
  };

  const handleToggleLayer = (layerIdx: number) => {
    if (!parsed.doc) return;
    const svgEl = parsed.doc.querySelector("svg");
    if (!svgEl) return;
    const groups = Array.from(svgEl.children).filter(
      (el) => el.tagName.toLowerCase() === "g"
    );
    const target = groups[layerIdx];
    if (!target) return;
    const currentlyHidden = target.getAttribute("display") === "none";
    if (currentlyHidden) {
      target.removeAttribute("display");
    } else {
      target.setAttribute("display", "none");
    }
    commitDocChanges(parsed.doc);
  };

  const handleMoveLayer = (layerIdx: number, direction: -1 | 1) => {
    if (!parsed.doc) return;
    const svgEl = parsed.doc.querySelector("svg");
    if (!svgEl) return;
    const groups = Array.from(svgEl.children).filter(
      (el) => el.tagName.toLowerCase() === "g"
    );
    const swapIdx = layerIdx + direction;
    if (swapIdx < 0 || swapIdx >= groups.length) return;

    const currentGroup = groups[layerIdx];
    const targetGroup = groups[swapIdx];

    if (direction === -1) {
      svgEl.insertBefore(currentGroup, targetGroup);
    } else {
      svgEl.insertBefore(targetGroup, currentGroup);
    }
    setSelectedLayerIdx(swapIdx);
    commitDocChanges(parsed.doc);
  };

  const handleUpdateText = (layerIdx: number, textIdx: number, newValue: string) => {
    if (!parsed.doc) return;
    const svgEl = parsed.doc.querySelector("svg");
    if (!svgEl) return;
    const groups = Array.from(svgEl.children).filter(
      (el) => el.tagName.toLowerCase() === "g"
    );
    const group = groups[layerIdx];
    if (!group) return;
    const textEls = Array.from(group.querySelectorAll("text"));
    if (!textEls[textIdx]) return;
    textEls[textIdx].textContent = newValue;
    commitDocChanges(parsed.doc);
  };

  const handleRecolorLayer = (layerIdx: number, newColor: string) => {
    if (!parsed.doc) return;
    const svgEl = parsed.doc.querySelector("svg");
    if (!svgEl) return;
    const groups = Array.from(svgEl.children).filter(
      (el) => el.tagName.toLowerCase() === "g"
    );
    const group = groups[layerIdx];
    if (!group) return;

    const elements = Array.from(group.querySelectorAll("*"));
    let updated = false;
    for (const el of elements) {
      const fill = el.getAttribute("fill");
      const stroke = el.getAttribute("stroke");
      if (fill && fill !== "none") {
        el.setAttribute("fill", newColor);
        updated = true;
      } else if (stroke && stroke !== "none") {
        el.setAttribute("stroke", newColor);
        updated = true;
      }
    }
    if (!updated) {
      group.setAttribute("fill", newColor);
    }
    commitDocChanges(parsed.doc);
  };

  const handleGenerateWithNanoBanana = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/layered-svg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, aspectRatio }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to generate layered SVG.");
        return;
      }
      if (data.svg) {
        setSvgMarkup(sanitizeSvgString(data.svg));
        setSelectedLayerIdx(0);
      }
    } catch {
      setErrorMsg("Network error while contacting the Nano Banana 3 graphics service.");
    } finally {
      setLoading(false);
    }
  };

  const handleExportSvg = () => {
    const clean = sanitizeSvgString(svgMarkup);
    const blob = new Blob([clean], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "avmcs-layered-graphic.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeLayer = parsed.layers[selectedLayerIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0958]/60 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="svg-studio-title"
    >
      <div className="w-full max-w-6xl max-h-[92vh] overflow-hidden rounded-[24px] bg-white shadow-2xl border border-[#0B0958]/10 flex flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#0B0958]/10 bg-[#EEF2FF]/60">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#0B0958] text-white flex items-center justify-center">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="svg-studio-title"
                className="text-lg font-bold text-[#0B0958]"
              >
                Layered Vector Graphics Studio
              </h2>
              <p className="text-xs text-[#0B0958]/70">
                Toggle &amp; reorder SVG groups, edit text live, restyle colors, or generate with Nano Banana 3
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportSvg}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold pill-btn pill-btn-primary whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Export .svg
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio"
              className="h-9 w-9 rounded-full bg-white border border-[#0B0958]/15 text-[#0B0958] flex items-center justify-center hover:bg-[#FFF0F0] hover:text-[#E60000] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Canvas & Generation Controls */}
          <div className="lg:col-span-7 p-6 bg-[#EEF2FF]/35 flex flex-col gap-5 border-b lg:border-b-0 lg:border-r border-[#0B0958]/10">
            <form onSubmit={handleGenerateWithNanoBanana} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="nano-prompt"
                  className="text-xs font-bold uppercase tracking-wider text-[#0B0958]/70"
                >
                  Generate New Layered SVG (Nano Banana 3)
                </label>
                <div className="flex items-center gap-2">
                  {SVG_TEMPLATE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setErrorMsg(null);
                        setSvgMarkup(sanitizeSvgString(preset.svg));
                        setSelectedLayerIdx(0);
                      }}
                      className="rounded-lg px-2.5 py-1 text-xs font-semibold bg-white border border-[#0B0958]/15 text-[#0B0958] hover:border-[#0B0958] transition-colors"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="nano-prompt"
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe a layered vector graphic for AVMCS..."
                  className="flex-1 rounded-xl border border-[#0B0958]/15 bg-white px-4 py-2.5 text-sm text-[#0B0958] focus:border-[#0B0958] focus:outline-none"
                />
                <select
                  aria-label="Aspect Ratio"
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="rounded-xl border border-[#0B0958]/15 bg-white px-3 py-2.5 text-sm font-medium text-[#0B0958]"
                >
                  <option value="16:9">16:9</option>
                  <option value="4:3">4:3</option>
                  <option value="1:1">1:1</option>
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold pill-btn pill-btn-red whitespace-nowrap disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="h-3.5 w-3.5" />
                      Generate SVG
                    </>
                  )}
                </button>
              </div>
            </form>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FFF0F0] border border-[#E60000]/25 px-4 py-3 text-xs font-medium text-[#0B0958]"
              >
                <strong className="text-[#E60000]">Notice: </strong>
                {errorMsg}
              </div>
            )}

            <div className="flex-1 min-h-[300px] rounded-[24px] bg-white border border-[#0B0958]/10 shadow-sm p-4 flex items-center justify-center overflow-hidden">
              <div
                className="w-full max-w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-h-[420px]"
                dangerouslySetInnerHTML={{ __html: svgMarkup }}
              />
            </div>
          </div>

          {/* Layer Stack & Live Property Editor */}
          <div className="lg:col-span-5 p-6 flex flex-col gap-5 bg-white">
            <div>
              <h3 className="text-sm font-bold text-[#0B0958] mb-3">
                SVG Layer Stack ({parsed.layers.length} groups)
              </h3>

              {parsed.layers.length === 0 ? (
                <p className="text-xs text-[#0B0958]/60 rounded-xl bg-[#EEF2FF]/60 p-4">
                  No top-level &lt;g&gt; layers detected in the current SVG.
                </p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {parsed.layers.map((layer, idx) => (
                    <div
                      key={`${layer.id}-${idx}`}
                      onClick={() => setSelectedLayerIdx(idx)}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 border cursor-pointer transition-colors ${
                        selectedLayerIdx === idx
                          ? "border-[#0B0958] bg-[#EEF2FF]/70"
                          : "border-[#0B0958]/10 hover:bg-[#EEF2FF]/30"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-3.5 w-3.5 rounded-full shrink-0 border border-black/10"
                          style={{ backgroundColor: layer.primaryColor }}
                        />
                        <span className="text-xs font-semibold text-[#0B0958] truncate">
                          {layer.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveLayer(idx, -1);
                          }}
                          disabled={idx === 0}
                          aria-label={`Move ${layer.label} down`}
                          className="p-1.5 rounded-lg hover:bg-white disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5 text-[#0B0958]" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveLayer(idx, 1);
                          }}
                          disabled={idx === parsed.layers.length - 1}
                          aria-label={`Move ${layer.label} up`}
                          className="p-1.5 rounded-lg hover:bg-white disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5 text-[#0B0958]" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleLayer(idx);
                          }}
                          aria-label={
                            layer.visible
                              ? `Hide ${layer.label}`
                              : `Show ${layer.label}`
                          }
                          className="p-1.5 rounded-lg hover:bg-white"
                        >
                          {layer.visible ? (
                            <Eye className="h-3.5 w-3.5 text-[#0B0958]" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5 text-[#E60000]" />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {activeLayer && (
              <div className="pt-4 border-t border-[#0B0958]/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 flex items-center gap-1.5">
                    <Palette className="h-3.5 w-3.5" />
                    Restyle: {activeLayer.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {["#0B0958", "#2430A8", "#E60000", "#FF5A4E", "#EEF2FF", "#FFFFFF"].map(
                      (swatch) => (
                        <button
                          key={swatch}
                          type="button"
                          onClick={() => handleRecolorLayer(selectedLayerIdx, swatch)}
                          aria-label={`Set color ${swatch}`}
                          className="h-6 w-6 rounded-full border border-[#0B0958]/20 transition-transform hover:scale-110"
                          style={{ backgroundColor: swatch }}
                        />
                      )
                    )}
                    <input
                      type="color"
                      aria-label="Custom layer color"
                      value={activeLayer.primaryColor}
                      onChange={(e) =>
                        handleRecolorLayer(selectedLayerIdx, e.target.value)
                      }
                      className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                  </div>
                </div>

                {activeLayer.texts.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0B0958]/70 flex items-center gap-1.5">
                      <TypeIcon className="h-3.5 w-3.5" />
                      Edit Layer Text Copy
                    </span>
                    {activeLayer.texts.map((t) => (
                      <input
                        key={`${activeLayer.id}-text-${t.index}`}
                        type="text"
                        value={t.value}
                        onChange={(e) =>
                          handleUpdateText(selectedLayerIdx, t.index, e.target.value)
                        }
                        className="w-full rounded-xl border border-[#0B0958]/15 px-3 py-2 text-xs font-medium text-[#0B0958] focus:border-[#0B0958] focus:outline-none"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
