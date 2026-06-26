import { useState, useEffect } from "react";
import { PosterResponse, ServiceItem } from "../types";
import { Edit2, Layout, Type, Palette, Printer, Info, Check, Copy } from "lucide-react";

interface PosterRendererProps {
  initialData: PosterResponse;
  onDataChanged?: (updatedData: PosterResponse) => void;
}

export default function PosterRenderer({ initialData, onDataChanged }: PosterRendererProps) {
  const [data, setData] = useState<PosterResponse>(initialData);
  const [activeVibe, setActiveVibe] = useState<string>(initialData.visualDesignProfile.vibeName);
  const [activeFont, setActiveFont] = useState<"sans" | "serif" | "mono">(initialData.visualDesignProfile.fontFamily);
  const [activeLayout, setActiveLayout] = useState<"centered" | "split" | "bento">(initialData.visualDesignProfile.layoutPattern);
  const [isEditing, setIsEditing] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  // Sync state if initialData changes
  useEffect(() => {
    setData(initialData);
    setActiveVibe(initialData.visualDesignProfile.vibeName);
    setActiveFont(initialData.visualDesignProfile.fontFamily);
    setActiveLayout(initialData.visualDesignProfile.layoutPattern);
  }, [initialData]);

  // Report changes back to parent
  const updateData = (updatedFields: Partial<PosterResponse>) => {
    const updated = { ...data, ...updatedFields };
    setData(updated);
    if (onDataChanged) {
      onDataChanged(updated);
    }
  };

  const handleTextChange = (field: keyof PosterResponse, value: string) => {
    updateData({ [field]: value });
  };

  const handleServiceChange = (index: number, field: keyof ServiceItem, value: string) => {
    const updatedServices = [...data.servicesCard];
    updatedServices[index] = { ...updatedServices[index], [field]: value };
    updateData({ servicesCard: updatedServices });
  };

  const copyPosterText = () => {
    const textMenu = data.servicesCard
      .map(item => `${item.name} - ${item.price}\n  ${item.description}`)
      .join("\n\n");
    const fullText = `=== ${data.headline.toUpperCase()} ===\n${data.subheadline}\n\nSERVICES MENU:\n${textMenu}\n\nCTA: ${data.cta}\n${data.contactInfoPlaceholder}`;
    navigator.clipboard.writeText(fullText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const triggerPrint = () => {
    window.print();
  };

  // Vibe configuration profiles for premium styling
  const getStyleConfigs = (vibe: string) => {
    switch (vibe.toLowerCase()) {
      case "minimalist":
        return {
          wrapper: "bg-zinc-50 border border-zinc-200 text-zinc-900 shadow-xl",
          accentText: "text-indigo-600",
          accentBg: "bg-indigo-600",
          badge: "bg-zinc-100 text-zinc-800 border border-zinc-200",
          cardBorder: "border border-zinc-100 bg-white/80",
          accentBorder: "border-indigo-500",
          accentColorName: "indigo",
          footerBg: "bg-zinc-100 text-zinc-600 border-t border-zinc-200"
        };
      case "cozy":
        return {
          wrapper: "bg-stone-50 border border-stone-200 text-amber-950 shadow-xl",
          accentText: "text-amber-800",
          accentBg: "bg-amber-800",
          badge: "bg-amber-100/70 text-amber-900 border border-amber-200/50",
          cardBorder: "border border-stone-200/60 bg-white/70 shadow-sm",
          accentBorder: "border-amber-700",
          accentColorName: "amber",
          footerBg: "bg-stone-100/80 text-amber-900/75 border-t border-stone-200/60"
        };
      case "neon":
        return {
          wrapper: "bg-zinc-950 border border-zinc-800 text-zinc-100 shadow-2xl poster-neon-glow",
          accentText: "text-fuchsia-400",
          accentBg: "bg-fuchsia-500 shadow-lg shadow-fuchsia-500/25",
          badge: "bg-zinc-900 text-fuchsia-400 border border-fuchsia-500/30",
          cardBorder: "border border-zinc-800 bg-zinc-900/60",
          accentBorder: "border-fuchsia-500",
          accentColorName: "fuchsia",
          footerBg: "bg-zinc-900/90 text-zinc-400 border-t border-zinc-800/80"
        };
      case "luxury":
        return {
          wrapper: "bg-stone-900 border border-stone-800 text-stone-100 shadow-2xl",
          accentText: "text-amber-400",
          accentBg: "bg-amber-500",
          badge: "bg-stone-800 text-amber-400 border border-amber-500/20",
          cardBorder: "border border-stone-800 bg-stone-950/45",
          accentBorder: "border-amber-500/40",
          accentColorName: "amber",
          footerBg: "bg-stone-950/80 text-stone-400 border-t border-stone-800/85"
        };
      case "retro":
        return {
          wrapper: "bg-orange-50 border-4 border-stone-900 text-stone-900 shadow-[8px_8px_0px_0px_rgba(28,25,23,1)]",
          accentText: "text-rose-600 font-bold",
          accentBg: "bg-rose-500 text-white border-2 border-stone-900 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)]",
          badge: "bg-yellow-200 text-stone-900 border-2 border-stone-900 font-bold uppercase tracking-wider text-[10px]",
          cardBorder: "border-2 border-stone-900 bg-white shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]",
          accentBorder: "border-stone-900",
          accentColorName: "rose",
          footerBg: "bg-amber-100 text-stone-900 border-t-2 border-stone-900"
        };
      default:
        return {
          wrapper: "bg-white text-zinc-950 shadow-xl",
          accentText: "text-zinc-900",
          accentBg: "bg-zinc-900",
          badge: "bg-zinc-100 text-zinc-900",
          cardBorder: "border border-zinc-200 bg-zinc-50",
          accentBorder: "border-zinc-900",
          accentColorName: "zinc",
          footerBg: "bg-zinc-100 text-zinc-700"
        };
    }
  };

  const styles = getStyleConfigs(activeVibe);

  // Font family loader
  const getFontFamilyClass = (font: "sans" | "serif" | "mono") => {
    switch (font) {
      case "sans":
        return "font-sans";
      case "serif":
        return "font-serif";
      case "mono":
        return "font-mono";
      default:
        return "font-sans";
    }
  };

  const fontClass = getFontFamilyClass(activeFont);

  return (
    <div className="flex flex-col gap-5">
      {/* Interactive Poster Customizer controls */}
      <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="flex flex-wrap gap-4 items-center">
          {/* Vibe Selection */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <Palette className="h-3 w-3" /> Visual Style Vibe
            </label>
            <div className="flex bg-zinc-100 p-0.5 rounded-lg border border-zinc-200">
              {["minimalist", "cozy", "neon", "luxury", "retro"].map((vibe) => (
                <button
                  key={vibe}
                  onClick={() => setActiveVibe(vibe)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-md transition-all capitalize ${
                    activeVibe.toLowerCase() === vibe
                      ? "bg-white text-indigo-600 shadow-sm font-semibold"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {vibe}
                </button>
              ))}
            </div>
          </div>

          {/* Font Toggle */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <Type className="h-3 w-3" /> Typography
            </label>
            <div className="flex bg-zinc-100 p-0.5 rounded-lg border border-zinc-200">
              {(["sans", "serif", "mono"] as const).map((font) => (
                <button
                  key={font}
                  onClick={() => setActiveFont(font)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-md transition-all uppercase ${
                    activeFont === font
                      ? "bg-white text-indigo-600 shadow-sm font-semibold"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>

          {/* Layout arrangement */}
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <Layout className="h-3 w-3" /> Layout Design
            </label>
            <div className="flex bg-zinc-100 p-0.5 rounded-lg border border-zinc-200">
              {(["centered", "split", "bento"] as const).map((lay) => (
                <button
                  key={lay}
                  onClick={() => setActiveLayout(lay)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-md transition-all capitalize ${
                    activeLayout === lay
                      ? "bg-white text-indigo-600 shadow-sm font-semibold"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {lay}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex gap-2 self-stretch md:self-auto justify-end w-full md:w-auto">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
              isEditing
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-white text-zinc-700 border-zinc-300 hover:bg-zinc-50"
            }`}
          >
            <Edit2 className="h-3.5 w-3.5" />
            <span>{isEditing ? "Finish Editing" : "In-Line Edit"}</span>
          </button>
          <button
            onClick={copyPosterText}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white text-zinc-700 border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
          >
            {copiedText ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedText ? "Copied!" : "Copy Text"}</span>
          </button>
          <button
            onClick={triggerPrint}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="flex items-center gap-2 p-3 bg-indigo-50 border border-indigo-100 text-indigo-900 text-xs rounded-xl">
          <Info className="h-4 w-4 text-indigo-500 shrink-0" />
          <span><strong>Inline Editing Mode:</strong> You can click directly on any text on the poster below to refine the wording.</span>
        </div>
      )}

      {/* Main Print Container */}
      <div id="print-poster-container" className="print-nopadding">
        {/* The visual rendered Poster Card */}
        <div
          className={`w-full max-w-[700px] mx-auto rounded-2xl overflow-hidden transition-all duration-300 poster-shadow p-8 md:p-12 relative ${styles.wrapper} ${fontClass}`}
        >
          {/* Top Vintage Border Detail for retro style */}
          {activeVibe === "retro" && (
            <div className="absolute top-0 left-0 right-0 h-3 bg-rose-500 border-b-2 border-stone-900"></div>
          )}

          {/* Header Section */}
          <div className="text-center mb-8 md:mb-12">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 ${styles.badge}`}>
              Special Offer
            </span>

            {isEditing ? (
              <textarea
                value={data.headline}
                onChange={(e) => handleTextChange("headline", e.target.value)}
                rows={2}
                className="w-full text-center font-display font-extrabold text-2xl md:text-4xl leading-tight border border-dashed border-indigo-400 bg-indigo-50/20 rounded p-1 text-inherit outline-none focus:border-indigo-600"
              />
            ) : (
              <h2 className="font-display font-extrabold text-2xl md:text-4xl leading-tight tracking-tight">
                {data.headline}
              </h2>
            )}

            <div className="mt-3 md:mt-4 max-w-lg mx-auto">
              {isEditing ? (
                <input
                  type="text"
                  value={data.subheadline}
                  onChange={(e) => handleTextChange("subheadline", e.target.value)}
                  className="w-full text-center text-xs md:text-sm border border-dashed border-indigo-400 bg-indigo-50/20 rounded p-1 text-inherit outline-none focus:border-indigo-600"
                />
              ) : (
                <p className="text-sm md:text-base opacity-90 italic">
                  {data.subheadline}
                </p>
              )}
            </div>
          </div>

          {/* Service items pricing menu card */}
          <div className="mb-8 md:mb-12">
            {/* Centered layout styling */}
            {activeLayout === "centered" && (
              <div className="space-y-6 max-w-xl mx-auto">
                {data.servicesCard.map((item, idx) => (
                  <div key={idx} className={`p-5 rounded-xl ${styles.cardBorder} transition-all duration-200`}>
                    <div className="flex justify-between items-baseline gap-4 border-b border-dashed border-zinc-300 pb-1.5 mb-2">
                      {isEditing ? (
                        <div className="flex gap-2 w-full">
                          <input
                            type="text"
                            value={item.category || ""}
                            placeholder="Category"
                            onChange={(e) => handleServiceChange(idx, "category", e.target.value)}
                            className="text-[10px] w-24 border border-indigo-400 rounded px-1 text-zinc-600 outline-none"
                          />
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => handleServiceChange(idx, "name", e.target.value)}
                            className="font-bold text-sm w-full border border-indigo-400 rounded px-1 text-inherit outline-none"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          {item.category && (
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${styles.badge}`}>
                              {item.category}
                            </span>
                          )}
                          <span className="font-bold text-sm md:text-base">{item.name}</span>
                        </div>
                      )}

                      {isEditing ? (
                        <input
                          type="text"
                          value={item.price}
                          onChange={(e) => handleServiceChange(idx, "price", e.target.value)}
                          className="font-extrabold text-sm w-16 border border-indigo-400 rounded px-1 text-right text-inherit outline-none"
                        />
                      ) : (
                        <span className={`font-extrabold text-sm md:text-lg ${styles.accentText}`}>{item.price}</span>
                      )}
                    </div>
                    {isEditing ? (
                      <textarea
                        value={item.description}
                        onChange={(e) => handleServiceChange(idx, "description", e.target.value)}
                        rows={2}
                        className="w-full text-xs border border-dashed border-indigo-400 bg-indigo-50/20 rounded p-1 text-inherit outline-none"
                      />
                    ) : (
                      <p className="text-xs opacity-80 leading-relaxed">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Split layout styling (2-column layout) */}
            {activeLayout === "split" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.servicesCard.map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-xl ${styles.cardBorder} flex flex-col justify-between`}>
                    <div>
                      <div className="flex justify-between items-baseline gap-2 mb-2">
                        {isEditing ? (
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => handleServiceChange(idx, "name", e.target.value)}
                            className="font-bold text-xs w-full border border-indigo-400 rounded px-1 text-inherit outline-none"
                          />
                        ) : (
                          <span className="font-bold text-sm leading-snug">{item.name}</span>
                        )}
                        {isEditing ? (
                          <input
                            type="text"
                            value={item.price}
                            onChange={(e) => handleServiceChange(idx, "price", e.target.value)}
                            className="font-extrabold text-xs w-12 border border-indigo-400 rounded px-1 text-right text-inherit outline-none"
                          />
                        ) : (
                          <span className={`font-extrabold text-sm shrink-0 ${styles.accentText}`}>{item.price}</span>
                        )}
                      </div>
                      {isEditing ? (
                        <textarea
                          value={item.description}
                          onChange={(e) => handleServiceChange(idx, "description", e.target.value)}
                          rows={2}
                          className="w-full text-[11px] border border-dashed border-indigo-400 bg-indigo-50/20 rounded p-1 text-inherit outline-none"
                        />
                      ) : (
                        <p className="text-xs opacity-80 leading-normal line-clamp-3">{item.description}</p>
                      )}
                    </div>
                    {item.category && !isEditing && (
                      <div className="mt-3">
                        <span className="inline-block text-[9px] uppercase tracking-wider font-semibold opacity-65">
                          • {item.category}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Bento Grid styling */}
            {activeLayout === "bento" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {data.servicesCard.map((item, idx) => {
                  // Span 2 columns for the first 2 items to give the Bento effect on desktop
                  const gridSpan = idx === 0 || idx === 3 ? "md:col-span-2" : "md:col-span-1";
                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-xl ${styles.cardBorder} flex flex-col justify-between ${gridSpan}`}
                    >
                      <div>
                        {item.category && (
                          <div className="mb-2">
                            <span className="text-[9px] uppercase tracking-wider font-semibold opacity-65">
                              {item.category}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-baseline gap-2 mb-2">
                          {isEditing ? (
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) => handleServiceChange(idx, "name", e.target.value)}
                              className="font-bold text-xs w-full border border-indigo-400 rounded px-1 text-inherit outline-none"
                            />
                          ) : (
                            <span className="font-bold text-sm leading-snug">{item.name}</span>
                          )}
                          {isEditing ? (
                            <input
                              type="text"
                              value={item.price}
                              onChange={(e) => handleServiceChange(idx, "price", e.target.value)}
                              className="font-extrabold text-xs w-12 border border-indigo-400 rounded px-1 text-right text-inherit outline-none"
                            />
                          ) : (
                            <span className={`font-extrabold text-sm shrink-0 ${styles.accentText}`}>{item.price}</span>
                          )}
                        </div>
                        {isEditing ? (
                          <textarea
                            value={item.description}
                            onChange={(e) => handleServiceChange(idx, "description", e.target.value)}
                            rows={2}
                            className="w-full text-[11px] border border-dashed border-indigo-400 bg-indigo-50/20 rounded p-1 text-inherit outline-none"
                          />
                        ) : (
                          <p className="text-xs opacity-80 leading-relaxed">{item.description}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* CTA Banner Section */}
          <div className="text-center mt-6 p-6 rounded-xl border border-dashed border-current bg-current/5">
            {isEditing ? (
              <input
                type="text"
                value={data.cta}
                onChange={(e) => handleTextChange("cta", e.target.value)}
                className="w-full text-center font-display font-extrabold text-sm md:text-lg uppercase tracking-wider border border-dashed border-indigo-400 bg-indigo-50/20 rounded p-1.5 text-inherit outline-none focus:border-indigo-600"
              />
            ) : (
              <h3 className="font-display font-extrabold text-sm md:text-lg uppercase tracking-wider">
                📢 {data.cta}
              </h3>
            )}
          </div>

          {/* Contact Footer Area */}
          <div className="text-center mt-8 pt-6 border-t border-current/15 text-[11px] uppercase tracking-wider opacity-75">
            {isEditing ? (
              <input
                type="text"
                value={data.contactInfoPlaceholder}
                onChange={(e) => handleTextChange("contactInfoPlaceholder", e.target.value)}
                className="w-full text-center text-[10px] border border-dashed border-indigo-400 bg-indigo-50/20 rounded p-1 text-inherit outline-none focus:border-indigo-600"
              />
            ) : (
              <p>{data.contactInfoPlaceholder}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
