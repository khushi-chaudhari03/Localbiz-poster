import { useState } from "react";
import { Check, Copy, Code } from "lucide-react";

interface JsonViewerProps {
  data: any;
}

export default function JsonViewer({ data }: JsonViewerProps) {
  const [copied, setCopied] = useState(false);
  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative border border-zinc-200 rounded-xl bg-zinc-950 overflow-hidden shadow-lg">
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs font-semibold">
          <Code className="h-4 w-4 text-indigo-400" />
          <span>SCHEMA_POSTER_COPY.json</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
          title="Copy JSON payload"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy JSON</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 overflow-auto max-h-[500px] font-mono text-xs leading-relaxed text-zinc-300">
        <pre className="whitespace-pre-wrap word-break-all">
          {jsonString.split("\n").map((line, idx) => {
            // Very simple syntax coloring for key-value styling
            let formattedLine = <span>{line}</span>;
            
            if (line.includes('":')) {
              const parts = line.split('":');
              const key = parts[0];
              const value = parts.slice(1).join('":');
              
              formattedLine = (
                <span>
                  <span className="text-indigo-400">{key}"</span>
                  <span className="text-zinc-500">:</span>
                  <span className="text-emerald-300">{value}</span>
                </span>
              );
            }
            
            return (
              <div key={idx} className="hover:bg-zinc-900/40 px-2 rounded -mx-2">
                <span className="inline-block w-6 text-zinc-600 text-right mr-4 select-none">{idx + 1}</span>
                {formattedLine}
              </div>
            );
          })}
        </pre>
      </div>
      <div className="bg-zinc-900 px-4 py-2 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
        <span>Encoding: UTF-8</span>
        <span>Valid JSON Response Schema</span>
      </div>
    </div>
  );
}
