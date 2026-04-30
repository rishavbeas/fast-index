"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, Check, Play, Loader2 } from "lucide-react";

export default function ApiConsole() {
  const [method, setMethod] = useState("POST");
  const [url, setUrl] = useState("/v1/index");
  const [body, setBody] = useState(`{\n  "urls": ["https://example.com/page-1"],\n  "priority": "high"\n}`);
  const [response, setResponse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleExecute = () => {
    setIsLoading(true);
    setResponse(null);

    // Simulate API delay
    setTimeout(() => {
      setResponse({
        status: 202,
        success: true,
        request_id: "fi_req_" + Math.random().toString(36).substring(2, 10),
        message: "URLs queued for indexing sequence.",
        estimated_crawl: " < 2 hours",
        nodes: ["US-EAST-01", "EU-WEST-14"]
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-black shadow-2xl overflow-hidden mt-12">
      {/* Header */}
      <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-4">
          <Terminal size={18} className="text-primary" />
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/70">Interactive_API_Console</span>
        </div>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500/30" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/30" />
          <div className="w-2 h-2 rounded-full bg-green-500/30" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">
        {/* Request Side */}
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="bg-white/5 border border-white/10 rounded px-2 py-1 text-[10px] font-bold text-success focus:outline-none"
            >
              <option>POST</option>
              <option>GET</option>
            </select>
            <div className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-1 text-xs font-mono text-white/40">
              https://api.fastindex.com{url}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest font-mono">Payload_Body (JSON)</div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full h-48 bg-white/5 border border-white/10 rounded-lg p-4 font-mono text-xs text-primary focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />
          </div>

          <button
            onClick={handleExecute}
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 glow-purple disabled:opacity-50"
          >
            {isLoading ? (
              <>Executing... <Loader2 className="animate-spin" size={14} /></>
            ) : (
              <>Transmit_Request <Play size={14} className="fill-current" /></>
            )}
          </button>
        </div>

        {/* Response Side */}
        <div className="p-6 bg-white/[0.01] relative min-h-[300px]">
          <div className="scanline pointer-events-none" />
          <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest font-mono mb-4">Server_Response</div>

          <AnimatePresence mode="wait">
            {!response && !isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center opacity-20"
              >
                <Terminal size={48} className="mb-4" />
                <p className="text-xs font-mono">Awaiting transmission...</p>
              </motion.div>
            )}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-2 font-mono text-[10px]"
              >
                <div className="text-white/40">&gt; Connecting to cluster...</div>
                <div className="text-white/40">&gt; Authenticating fi_trial_***</div>
                <div className="text-white/40">&gt; Analyzing payload integrity...</div>
                <motion.div
                  animate={{ opacity: [0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.5 }}
                  className="w-1 h-3 bg-primary"
                />
              </motion.div>
            )}

            {response && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 rounded bg-success/20 text-success text-[10px] font-bold">202 ACCEPTED</div>
                  <div className="text-[10px] text-white/20 font-mono">142ms</div>
                </div>
                <pre className="text-xs font-mono text-white/70 overflow-x-auto">
                  {JSON.stringify(response, null, 2)}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
