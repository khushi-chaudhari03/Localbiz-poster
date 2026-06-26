import { useState, useEffect, FormEvent } from "react";
import { PosterRequest, PosterResponse } from "./types";
import { PRESET_EXAMPLES } from "./presets";
import Header from "./components/Header";
import PosterRenderer from "./components/PosterRenderer";
import JsonViewer from "./components/JsonViewer";
import { 
  Sparkles, 
  HelpCircle, 
  Store, 
  Languages, 
  Compass, 
  FileText, 
  AlertTriangle, 
  Check, 
  Eye, 
  Code, 
  Lightbulb,
  FileCode,
  ArrowRight,
  Info
} from "lucide-react";

// Pre-loaded fully complete poster mockup so the workspace is immediately alive on startup!
const DEFAULT_POSTER: PosterResponse = {
  headline: "Reclaim Your Radiant Summer Glow",
  subheadline: "Premium Summer Spa Treatments at Nouveau Glow Beauty Lounge",
  servicesCard: [
    {
      category: "Facial Care",
      name: "Express Glow Facial (30m)",
      price: "$55",
      description: "A rapid, intensive fruit-acid cell-renewal therapy designed to restore skin dewiness and brightness in just 30 minutes."
    },
    {
      category: "Nail Care",
      name: "Organic Gel Manicure",
      price: "$45",
      description: "Long-lasting botanical-infused cuticle conditioning, exfoliation, and a premium damage-free gel polish."
    },
    {
      category: "Spa Pedicure",
      name: "Signature Herbal Pedicure",
      price: "$60",
      description: "Organic green tea salt scrub, moisture-locking clay mask, and a deeply therapeutic hot-stone calf massage."
    },
    {
      category: "Advanced Therapy",
      name: "Deluxe Deep Hydrafacial",
      price: "$120",
      description: "Intense vortex suction cleaning, mild chemical peel, and high-concentration hyaluronic acid infusion for glowing skin."
    }
  ],
  cta: "Reserve Your Summer Pampering - Book Today",
  contactInfoPlaceholder: "📞 Call 555-0192 | 📍 120 Grand Avenue, Suite B | 💻 www.nouveauglow.com",
  marketingNotes: "• Benefit-Driven Headline: Focuses on the emotional outcome ('Reclaim Your Glow') rather than just naming the treatments.\n• Simplified Pricing Grid: Trims clutter to highlight 4 premium services, avoiding cognitive overload.\n• Luxury Vibe Integration: Utilizes Playfair Display (serif typography) paired with soft gold/amber tones to communicate high-end self-pampering.",
  visualDesignProfile: {
    vibeName: "luxury",
    primaryColor: "amber",
    backgroundColor: "bg-stone-900",
    textColor: "text-stone-100",
    accentColor: "amber",
    fontFamily: "serif",
    layoutPattern: "centered"
  }
};

const LOADING_MESSAGES = [
  "Extracting services and normalizing raw currency values...",
  "Analyzing local target market and customer pain points...",
  "Writing scroll-stopping benefit-focused headlines...",
  "Re-crafting feature lists into premium benefit descriptions...",
  "Formulating a clear, high-conversion Call to Action (CTA)...",
  "Styling color profiles and typography layouts to match the vibe...",
  "Validating strictly formatted JSON output structure..."
];

export default function App() {
  // Input states (initialized with the first preset's details to correspond to DEFAULT_POSTER)
  const [businessName, setBusinessName] = useState("Nouveau Glow Beauty Lounge");
  const [businessType, setBusinessType] = useState("salon");
  const [rawServices, setRawServices] = useState(
    `Gel Manicure with nourishing cuticle treatment - $45\nExpress Glow Facial (30m) - normal price is 65 but let's do 55 for summer\nBalayage / Hair Painting starts at 180 (includes toner + blowdry)\nSignature Pedicure - $60 (includes organic scrub and massage)\nHydrafacial deluxe - $120 (normally 145, intensive hydration)`
  );
  const [language, setLanguage] = useState("English");
  const [themeVibe, setThemeVibe] = useState("luxury");
  const [customObjective, setCustomObjective] = useState("Promote our summer glow-up specials, giving customers a sense of luxury, self-pampering, and premium relaxation.");

  // Application states
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [posterData, setPosterData] = useState<PosterResponse | null>(DEFAULT_POSTER);
  const [activeTab, setActiveTab] = useState<"visual" | "insights" | "json">("visual");
  const [selectedPresetId, setSelectedPresetId] = useState<string>("salon-1");

  // Cycle loading messages when loading
  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    } else {
      setLoadingMsgIdx(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  // Load a preset
  const handleLoadPreset = (presetId: string) => {
    const preset = PRESET_EXAMPLES.find((p) => p.id === presetId);
    if (!preset) return;

    setBusinessName(preset.businessName);
    setBusinessType(preset.businessType);
    setRawServices(preset.rawServices);
    setLanguage(preset.language);
    setThemeVibe(preset.themeVibe);
    setCustomObjective(preset.customObjective);
    setSelectedPresetId(presetId);
    setError(null);
  };

  // Generate marketing poster copy and layout
  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !rawServices.trim()) {
      setError("Please provide both your business name and raw service/price list.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setPosterData(null);

    try {
      const response = await fetch("/api/copywriter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          businessName,
          businessType,
          rawServices,
          language,
          themeVibe,
          customObjective
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to generate poster layout.");
      }

      setPosterData(result);
      setActiveTab("visual");
    } catch (err: any) {
      console.error(err);
      setError(
        err.message || 
        "An unexpected error occurred. Please make sure process.env.GEMINI_API_KEY is configured."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to append formatting quick-snippets to raw menu input box
  const handleInsertPlaceholder = (snippet: string) => {
    setRawServices((prev) => (prev ? `${prev.trim()}\n${snippet}` : snippet));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Brand Header */}
      <Header />

      {/* Main Workspace Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Business Parameters Form Column */}
          <section className="lg:col-span-5 flex flex-col gap-6">
            
            {/* 1. Presets Selector */}
            <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3.5">
                <Store className="h-4.5 w-4.5 text-indigo-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-700">Quick-Load Presets</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {PRESET_EXAMPLES.map((example) => (
                  <button
                    key={example.id}
                    onClick={() => handleLoadPreset(example.id)}
                    className={`text-left p-2.5 rounded-xl border transition-all text-xs flex flex-col justify-between h-20 ${
                      selectedPresetId === example.id
                        ? "border-indigo-600 bg-indigo-50/45 text-indigo-950 shadow-sm"
                        : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700"
                    }`}
                  >
                    <span className="font-bold block truncate">{example.name}</span>
                    <span className="text-[10px] text-zinc-500 leading-tight line-clamp-2 mt-1">
                      {example.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Parameters Input Form */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-2 mb-5 pb-3 border-b border-zinc-100">
                <Compass className="h-4.5 w-4.5 text-indigo-600" />
                <h3 className="text-sm font-bold text-zinc-900">Poster Copy Specifications</h3>
              </div>

              <form onSubmit={handleGenerate} className="space-y-5">
                {/* Row 1: Business Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                    Business Name
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      setSelectedPresetId("");
                    }}
                    placeholder="e.g. Bella Italia, Studio Cuts, Sparkle Cleaning"
                    className="w-full text-xs rounded-xl border border-zinc-300 px-3.5 py-2.5 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none text-zinc-900 placeholder:text-zinc-400 bg-zinc-50/30 transition-all"
                  />
                </div>

                {/* Row 2: Business Type & Vibe Selector */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      Business Category
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) => {
                        setBusinessType(e.target.value);
                        setSelectedPresetId("");
                      }}
                      className="w-full text-xs rounded-xl border border-zinc-300 px-3 py-2.5 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none text-zinc-900 bg-white"
                    >
                      <option value="salon">Salon & Spa 💅</option>
                      <option value="food">Cafe & Food Service 🍕</option>
                      <option value="retail">Boutique & Retail 🛍️</option>
                      <option value="fitness">Gym & Fitness 💪</option>
                      <option value="service">Professional Services 🚗</option>
                      <option value="other">Other Business Category 🏢</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      Visual Aesthetic Vibe
                    </label>
                    <select
                      value={themeVibe}
                      onChange={(e) => {
                        setThemeVibe(e.target.value);
                        setSelectedPresetId("");
                      }}
                      className="w-full text-xs rounded-xl border border-zinc-300 px-3 py-2.5 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none text-zinc-900 bg-white"
                    >
                      <option value="luxury">Luxury Elegant ✨</option>
                      <option value="cozy">Cozy Warm Rustic ☕</option>
                      <option value="minimalist">Minimalist Modern 🌿</option>
                      <option value="neon">Neon Retro Tech ⚡</option>
                      <option value="retro">Vintage Streetwear 🛹</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Target Language & Campaign Goal */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1">
                      <Languages className="h-3 w-3" /> Copy Language
                    </label>
                    <input
                      type="text"
                      required
                      value={language}
                      onChange={(e) => {
                        setLanguage(e.target.value);
                        setSelectedPresetId("");
                      }}
                      placeholder="English, Spanish, Bilingual..."
                      className="w-full text-xs rounded-xl border border-zinc-300 px-3.5 py-2.5 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none text-zinc-900"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      Promotional Discount Details
                    </label>
                    <input
                      type="text"
                      value={customObjective}
                      onChange={(e) => {
                        setCustomObjective(e.target.value);
                        setSelectedPresetId("");
                      }}
                      placeholder="e.g. 10% off for locals, Summer specials..."
                      className="w-full text-xs rounded-xl border border-zinc-300 px-3.5 py-2.5 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none text-zinc-900 placeholder:text-zinc-400"
                    />
                  </div>
                </div>

                {/* Row 4: Raw pricing & services menu lists */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      Raw Pricing / Treatments Menu List
                    </label>
                    <span className="text-[10px] text-zinc-400">
                      Pasted directly, any format
                    </span>
                  </div>
                  
                  {/* Quick Snippet helper tags */}
                  <div className="flex flex-wrap gap-1 mb-1">
                    <button
                      type="button"
                      onClick={() => handleInsertPlaceholder("Classic Espresso - $4.50 (double shot organic)")}
                      className="text-[9px] bg-zinc-100 hover:bg-zinc-200 text-zinc-600 px-2 py-0.5 rounded-full font-mono transition-all"
                    >
                      + Cafe Item
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertPlaceholder("Lash Lift Tint: standard rate $90 but $75 for members")}
                      className="text-[9px] bg-zinc-100 hover:bg-zinc-200 text-zinc-600 px-2 py-0.5 rounded-full font-mono transition-all"
                    >
                      + Salon Item
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertPlaceholder("Classic Cut / Washed: $40 onwards")}
                      className="text-[9px] bg-zinc-100 hover:bg-zinc-200 text-zinc-600 px-2 py-0.5 rounded-full font-mono transition-all"
                    >
                      + Cut Item
                    </button>
                  </div>

                  <textarea
                    required
                    value={rawServices}
                    onChange={(e) => {
                      setRawServices(e.target.value);
                      setSelectedPresetId("");
                    }}
                    rows={6}
                    placeholder="Paste your unformatted menu or price list here. E.g.:&#10;Express Facial - $45&#10;Full Manicure with massage normally 65 but on sale for 55&#10;Balayage starts from 180"
                    className="w-full text-xs rounded-xl border border-zinc-300 p-3.5 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none text-zinc-900 placeholder:text-zinc-400 font-mono leading-relaxed bg-zinc-50/30 transition-all"
                  />
                </div>

                {/* Generate Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Generate Copy & Poster Layout</span>
                </button>
              </form>
            </div>

            {/* Copywriter Help / Guide Widget */}
            <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200 text-zinc-600 text-xs">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p className="font-semibold text-zinc-800">Copywriter Intelligence Insights</p>
                  <ul className="list-disc pl-4 space-y-1 text-zinc-500 leading-normal">
                    <li>The engine isolates high-margin products automatically.</li>
                    <li>Benefit phrasing changes passive item names into active customer desires.</li>
                    <li>Output format matches direct printing configurations & valid JSON APIs.</li>
                  </ul>
                </div>
              </div>
            </div>

          </section>

          {/* RIGHT: Visual Workspace Tabs and Preview Column */}
          <section className="lg:col-span-7 flex flex-col gap-5">
            
            {/* Workspaces Tabs navigation */}
            <div className="bg-white p-1.5 rounded-xl border border-zinc-200 flex items-center justify-between shadow-sm">
              <div className="flex gap-1.5">
                <button
                  onClick={() => setActiveTab("visual")}
                  disabled={!posterData}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === "visual"
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Poster Canvas Flyer</span>
                </button>
                <button
                  onClick={() => setActiveTab("insights")}
                  disabled={!posterData}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === "insights"
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  }`}
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>Marketing Psychology Insights</span>
                </button>
                <button
                  onClick={() => setActiveTab("json")}
                  disabled={!posterData}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === "json"
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  }`}
                >
                  <FileCode className="h-3.5 w-3.5" />
                  <span>Copywriter Schema JSON</span>
                </button>
              </div>

              {posterData && (
                <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-zinc-400 pr-2">
                  <Check className="h-3 w-3 text-emerald-500" />
                  <span>Valid JSON Copy Loaded</span>
                </div>
              )}
            </div>

            {/* Preview Panel Body */}
            <div className="min-h-[500px] flex flex-col">
              
              {/* Error block */}
              {error && (
                <div className="bg-rose-50 border border-rose-150 p-5 rounded-2xl flex items-start gap-3.5 mb-5 shadow-sm">
                  <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-rose-900">Copywriting Request Failed</h4>
                    <p className="text-xs text-rose-700 leading-normal">{error}</p>
                    <p className="text-[11px] text-rose-600/80 mt-2">
                      Please check that your Gemini API key is active. Go to the <strong>Settings (top-right) &gt; Secrets</strong> panel to verify your setup.
                    </p>
                  </div>
                </div>
              )}

              {/* Loading Canvas */}
              {isLoading && (
                <div className="flex-1 bg-white border border-zinc-200 rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-sm min-h-[480px]">
                  <div className="relative mb-6">
                    <div className="h-16 w-16 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" />
                    </div>
                  </div>
                  
                  <h3 className="font-display font-bold text-base text-zinc-900 mb-2">
                    Professional Copywriting in Progress
                  </h3>
                  
                  {/* Cycling interactive copywriter checklist items */}
                  <div className="max-w-md mx-auto h-12 flex items-center justify-center">
                    <p className="text-xs text-zinc-500 font-mono leading-relaxed transition-all duration-300">
                      {LOADING_MESSAGES[loadingMsgIdx]}
                    </p>
                  </div>

                  <div className="w-48 bg-zinc-100 h-1.5 rounded-full overflow-hidden mt-6">
                    <div className="bg-indigo-600 h-full rounded-full animate-pulse" style={{ width: "75%" }}></div>
                  </div>
                </div>
              )}

              {/* Render loaded data */}
              {!isLoading && posterData && (
                <>
                  {/* Tab 1: Visual Poster Layout */}
                  {activeTab === "visual" && (
                    <div className="animate-fade-in">
                      <PosterRenderer 
                        initialData={posterData} 
                        onDataChanged={(updated) => setPosterData(updated)}
                      />
                    </div>
                  )}

                  {/* Tab 2: Marketing Insights / Copywriting Explainer */}
                  {activeTab === "insights" && (
                    <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm space-y-6">
                      <div className="flex items-center gap-2 pb-3 border-b border-zinc-100">
                        <Lightbulb className="h-5 w-5 text-indigo-500" />
                        <h3 className="font-display font-bold text-sm text-zinc-950">Marketing Psychology Strategy</h3>
                      </div>
                      
                      <div className="bg-indigo-50/50 border border-indigo-100/60 rounded-xl p-5 space-y-3">
                        <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">Copywriter's Reasoning</h4>
                        <div className="text-xs leading-relaxed text-indigo-900 space-y-2.5 whitespace-pre-wrap">
                          {posterData.marketingNotes}
                        </div>
                      </div>

                      <div className="space-y-4 pt-2">
                        <h4 className="text-xs font-bold text-zinc-700 uppercase tracking-wide">Optimization Metrics Done</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="p-3 border border-zinc-150 rounded-xl bg-zinc-50 text-xs">
                            <span className="font-bold text-zinc-800 block mb-1">Benefit Transformation</span>
                            <span className="text-zinc-500 leading-normal">Translates cold treatment names to emotional comfort desires for premium positioning.</span>
                          </div>
                          <div className="p-3 border border-zinc-150 rounded-xl bg-zinc-50 text-xs">
                            <span className="font-bold text-zinc-800 block mb-1">Visual Alignment Profile</span>
                            <span className="text-zinc-500 leading-normal">Matches text and structural spacing to the requested visual branding target audience.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tab 3: Raw JSON Schema Output view */}
                  {activeTab === "json" && (
                    <div className="space-y-4">
                      <div className="bg-zinc-100 p-4 border border-zinc-200 text-zinc-700 text-xs rounded-xl flex items-start gap-3">
                        <Info className="h-4.5 w-4.5 text-indigo-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">JSON Poster Layout Schema</p>
                          <p className="text-zinc-500 text-[11px] leading-relaxed mt-1">
                            This is the raw, structured copywriter JSON layout output generated by the Gemini model API. This payload matches the required copywriter schema and is perfect for software integrations or direct data parsing.
                          </p>
                        </div>
                      </div>
                      <JsonViewer data={posterData} />
                    </div>
                  )}
                </>
              )}

              {/* Blank state / Prompt helper */}
              {!isLoading && !posterData && (
                <div className="flex-1 bg-white border border-zinc-200 rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-sm min-h-[480px]">
                  <div className="h-12 w-12 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-400 mb-4">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-zinc-900 text-sm mb-2">No Poster Copy Generated</h3>
                  <p className="text-xs text-zinc-500 max-w-sm leading-relaxed mb-6">
                    Enter your business details on the left, paste your unformatted treatment lists or menus, and click generate to build a promotional copywriter layout!
                  </p>
                  <button
                    onClick={() => handleLoadPreset("salon-1")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <span>Load Default Template</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

            </div>

          </section>

        </div>
      </main>
      
      {/* Footer copyright */}
      <footer className="bg-white border-t border-zinc-200 mt-16 py-6 text-center text-[10px] text-zinc-500 font-mono">
        <p>© 2026 LocalBiz Poster Copywriter | Powered by Gemini 3.5 Flash | Standard JSON Copy Protocol</p>
      </footer>
    </div>
  );
}
