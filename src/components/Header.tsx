import { Sparkles, Megaphone } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white/85 py-4 px-6 sticky top-0 z-30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-100">
            <Megaphone className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-zinc-900 tracking-tight flex items-center gap-2">
              LocalBiz Poster Copywriter
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                <Sparkles className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
                AI Assistant
              </span>
            </h1>
            <p className="text-xs text-zinc-500 font-sans">
              Analyze raw pricing & services into optimized, high-converting copy layouts and valid JSON schemas
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-600 font-mono">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Gemini 3.5 Flash Active</span>
          </div>
        </div>
      </div>
    </header>
  );
}
